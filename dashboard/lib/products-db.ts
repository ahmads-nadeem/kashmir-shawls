import { Pool, type PoolClient, type QueryResultRow } from 'pg';
import { timingSafeEqual } from 'node:crypto';

const PRODUCT_CATEGORIES = new Set(['Shawl', 'Ladies Suits', 'Shirts', 'Kurta']);
const PRODUCT_FABRICS = new Set(['', 'Pashmina', 'Velvet', 'Wool', 'Moon Light Silk']);

export type DbProduct = QueryResultRow & {
  product_id: string | number;
  product_title: string;
  product_description: string | null;
  product_detail_description: string | null;
  product_quantity: number;
  product_price: number;
  product_previous_price: number | null;
  product_category: string;
  is_in_stock: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  color_varients: unknown;
  fabric: string | null;
};

const globalForPg = globalThis as typeof globalThis & { productsPool?: Pool };

function getPool() {
  if (globalForPg.productsPool) return globalForPg.productsPool;
  const rawConnectionString = process.env.DATABASE_URL;
  const configuredSsl = process.env.DATABASE_SSL?.toLowerCase();
  let sslMode = configuredSsl && configuredSsl !== 'false' && configuredSsl !== 'true' ? configuredSsl : undefined;
  let connectionString = rawConnectionString;
  if (rawConnectionString) {
    const parsed = new URL(rawConnectionString);
    sslMode ||= parsed.searchParams.get('sslmode')?.toLowerCase();
    if (sslMode) {
      parsed.searchParams.delete('sslmode');
      connectionString = parsed.toString();
    }
  }
  const ssl = configuredSsl === 'true' || ['allow', 'prefer', 'require'].includes(sslMode ?? '')
    ? { rejectUnauthorized: false }
    : configuredSsl === 'false' || sslMode === 'disable'
      ? undefined
      : sslMode === 'verify-ca' || sslMode === 'verify-full'
        ? { rejectUnauthorized: true }
        : undefined;
  const pool = connectionString
    ? new Pool({ connectionString, ssl })
    : new Pool({
        host: process.env.PGHOST,
        port: Number(process.env.PGPORT || 5432),
        database: process.env.PGDATABASE,
        user: process.env.PGUSER,
        password: process.env.PGPASSWORD,
        ssl,
      });
  globalForPg.productsPool = pool;
  return pool;
}

export function assertDatabaseConfigured() {
  const hasUrl = Boolean(process.env.DATABASE_URL);
  const hasParts = Boolean(process.env.PGHOST && process.env.PGDATABASE && process.env.PGUSER && process.env.PGPASSWORD);
  if (!hasUrl && !hasParts) throw new Error('PostgreSQL is not configured. Set DATABASE_URL or PGHOST, PGDATABASE, PGUSER, and PGPASSWORD.');
}

export async function queryProducts<T extends QueryResultRow = DbProduct>(sql: string, values: (string | number | boolean | null)[] = []) {
  assertDatabaseConfigured();
  return getPool().query<T>(sql, values);
}

export function parseVariants(value: unknown, totalStock = 0) {
  if (typeof value !== 'string' || !value.trim()) return [] as Array<{ name: string; hex: string; stock: number; images: string[] }>;
  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed)) {
      const variants = parsed.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object').map((item) => ({
        name: String(item.name ?? item.color ?? item.variant ?? '').trim(),
        hex: typeof item.hex === 'string' && /^#[0-9a-f]{6}$/i.test(item.hex) ? item.hex : '#8b6a5f',
        stock: Number.isInteger(item.stock ?? item.quantity) && Number(item.stock ?? item.quantity) >= 0 ? Number(item.stock ?? item.quantity) : 0,
        images: Array.isArray(item.images) ? item.images.filter((url): url is string => typeof url === 'string') : typeof item.image === 'string' ? [item.image] : [],
      })).filter((variant) => variant.name);
      if (variants.length && parsed.every((item) => !item || typeof item !== 'object' || !('stock' in item) && !('quantity' in item))) variants[0].stock = totalStock;
      return variants;
    }
  } catch {
    // Legacy records can contain comma-separated color names.
  }
  return value.split(',').map((name, index) => ({ name: name.trim(), hex: '#8b6a5f', stock: index === 0 ? totalStock : 0, images: [] })).filter((variant) => variant.name);
}

export function toStorefrontProduct(row: DbProduct) {
  const variants = parseVariants(row.color_varients, Number(row.product_quantity));
  const colors = variants.map((variant) => ({ name: variant.name, hex: variant.hex, stock: row.is_in_stock ? variant.stock : 0, ...(variant.images[0] ? { imageUrl: variant.images[0] } : {}) }));
  return {
    id: row.product_id,
    title: row.product_title,
    description: row.product_description ?? '',
    details: row.product_detail_description ?? '',
    category: row.product_category,
    fabric: row.fabric ?? '',
    imageUrl: variants.flatMap((variant) => variant.images)[0] ?? '',
    price: Number(row.product_price),
    salePrice: row.product_previous_price == null ? null : Number(row.product_previous_price),
    stock: row.is_in_stock ? Number(row.product_quantity) : 0,
    colors,
  };
}

export function hasInventoryApiSecret(provided: string | null) {
  const expected = process.env.INVENTORY_API_SECRET;
  if (!expected || !provided) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(provided);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function parseOrderItems(value: unknown) {
  if (!Array.isArray(value) || value.length < 1 || value.length > 50) return null;
  const items: Array<{ product_id: string; variant_name: string | null; quantity: number }> = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') return null;
    const row = item as Record<string, unknown>;
    const productId = String(row.productId ?? '').trim();
    const variantName = typeof row.variantName === 'string' && row.variantName.trim() ? row.variantName.trim() : null;
    const quantity = Number(row.quantity);
    if (!productId || productId.length > 80 || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) return null;
    const existing = items.find((entry) => entry.product_id === productId && entry.variant_name === variantName);
    if (existing) existing.quantity += quantity;
    else items.push({ product_id: productId, variant_name: variantName, quantity });
  }
  return items;
}

export async function applyPaidStorefrontOrder(input: { orderId: string; eventId: string; tracker: string; amountPaisa: number; currency: string }) {
  assertDatabaseConfigured();
  const client: PoolClient = await getPool().connect();
  try {
    await client.query('BEGIN');
    const orderResult = await client.query<{
      order_id: string; payment_status: string; amount_paisa: string | number; currency: string; items: Array<{ product_id: string; variant_name: string | null; quantity: number }>;
    }>('SELECT order_id, payment_status, amount_paisa, currency, items FROM public.storefront_orders WHERE order_id = $1 FOR UPDATE', [input.orderId]);
    const order = orderResult.rows[0];
    if (!order) throw new Error('Storefront order not found.');
    if (order.payment_status === 'paid' || order.payment_status === 'stock_conflict') {
      await client.query('COMMIT');
      return order.payment_status;
    }
    if (Number(order.amount_paisa) !== input.amountPaisa || order.currency !== input.currency) throw new Error('Safepay payment amount or currency did not match the order.');

    const updates: Array<{ productId: string; quantity: number; nextVariants: string | null; nextStock: number }> = [];
    const productIds = [...new Set(order.items.map((item) => item.product_id))];
    for (const productId of productIds) {
      const productResult = await client.query<DbProduct>('SELECT * FROM public.products WHERE product_id::text = $1 FOR UPDATE', [productId]);
      const product = productResult.rows[0];
      if (!product) throw new Error('An ordered product no longer exists.');
      const productItems = order.items.filter((item) => item.product_id === productId);
      const variants = parseVariants(product.color_varients, Number(product.product_quantity));
      if (variants.length) {
        if (productItems.some((item) => !item.variant_name)) {
          await client.query("UPDATE public.storefront_orders SET payment_status = 'stock_conflict', safepay_tracker = $1, safepay_event_id = $2, paid_at = NOW() WHERE order_id = $3", [input.tracker, input.eventId, input.orderId]);
          await client.query('COMMIT');
          return 'stock_conflict';
        }
        for (const item of productItems) {
          const variant = variants.find((entry) => entry.name.toLowerCase() === item.variant_name?.toLowerCase());
          if (!variant || variant.stock < item.quantity) {
            await client.query("UPDATE public.storefront_orders SET payment_status = 'stock_conflict', safepay_tracker = $1, safepay_event_id = $2, paid_at = NOW() WHERE order_id = $3", [input.tracker, input.eventId, input.orderId]);
            await client.query('COMMIT');
            return 'stock_conflict';
          }
          variant.stock -= item.quantity;
        }
        const nextStock = variants.reduce((total, entry) => total + entry.stock, 0);
        updates.push({ productId, quantity: nextStock, nextVariants: JSON.stringify(variants), nextStock });
      } else {
        const quantity = productItems.reduce((total, item) => total + item.quantity, 0);
        if (productItems.some((item) => item.variant_name) || Number(product.product_quantity) < quantity) {
          await client.query("UPDATE public.storefront_orders SET payment_status = 'stock_conflict', safepay_tracker = $1, safepay_event_id = $2, paid_at = NOW() WHERE order_id = $3", [input.tracker, input.eventId, input.orderId]);
          await client.query('COMMIT');
          return 'stock_conflict';
        }
        updates.push({ productId, quantity: Number(product.product_quantity) - quantity, nextVariants: null, nextStock: Number(product.product_quantity) - quantity });
      }
    }

    for (const update of updates) {
      await client.query(
        update.nextVariants === null
          ? 'UPDATE public.products SET product_quantity = $1, is_in_stock = $2, updated_at = NOW() WHERE product_id::text = $3'
          : 'UPDATE public.products SET product_quantity = $1, is_in_stock = $2, color_varients = $3, updated_at = NOW() WHERE product_id::text = $4',
        update.nextVariants === null
          ? [update.quantity, update.nextStock > 0, update.productId]
          : [update.quantity, update.nextStock > 0, update.nextVariants, update.productId],
      );
    }
    await client.query("UPDATE public.storefront_orders SET payment_status = 'paid', safepay_tracker = $1, safepay_event_id = $2, paid_at = NOW() WHERE order_id = $3", [input.tracker, input.eventId, input.orderId]);
    await client.query('COMMIT');
    return 'paid';
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export function toAdminProduct(row: DbProduct) {
  const quantity = Number(row.product_quantity);
  const name = row.product_title || '';
  return {
    ...row,
    product_quantity: quantity,
    product_price: Number(row.product_price),
    product_previous_price: row.product_previous_price == null ? null : Number(row.product_previous_price),
    id: String(row.product_id),
    name,
    category: row.product_category,
    price: Number(row.product_price),
    stock: quantity,
    status: !row.is_in_stock || quantity === 0 ? 'Out of stock' : quantity < 8 ? 'Low stock' : 'In stock',
    tone: 'bg-[#e8ddd0] text-[#795e4d]',
    initials: name.trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(),
  };
}

export function validateProduct(body: Record<string, unknown>) {
  const title = typeof body.product_title === 'string' ? body.product_title.trim() : '';
  const category = typeof body.product_category === 'string' ? body.product_category.trim() : '';
  const fabric = typeof body.fabric === 'string' ? body.fabric.trim() : '';
  let quantity = Number(body.product_quantity);
  const colorVarients = String(body.color_varients ?? '');
  let stockByVariant: Array<{ name: string; stock: number }> = [];
  try {
    const parsed: unknown = JSON.parse(colorVarients);
    if (Array.isArray(parsed)) {
      stockByVariant = parsed.filter((variant): variant is { name: string; stock: number } =>
        Boolean(variant) && typeof variant === 'object' && typeof variant.name === 'string' && variant.name.trim() !== '' && Number.isInteger(variant.stock) && variant.stock >= 0,
      );
      if (parsed.some((variant) => variant && typeof variant === 'object' && typeof variant.name === 'string' && variant.name.trim() !== '') && stockByVariant.length !== parsed.filter((variant) => variant && typeof variant === 'object' && typeof variant.name === 'string' && variant.name.trim() !== '').length) return null;
      if (stockByVariant.length) quantity = stockByVariant.reduce((total, variant) => total + variant.stock, 0);
    }
  } catch {
    // Keep accepting older comma-separated variant names until they are edited.
  }
  const price = Number(body.product_price);
  const previousPrice = body.product_previous_price === '' || body.product_previous_price == null ? null : Number(body.product_previous_price);
  if (!title || !PRODUCT_CATEGORIES.has(category) || !PRODUCT_FABRICS.has(fabric) || !Number.isInteger(quantity) || quantity < 0 || !Number.isFinite(price) || price < 0 || (previousPrice !== null && (!Number.isFinite(previousPrice) || previousPrice < 0))) return null;
  return {
    product_title: title,
    product_description: String(body.product_description ?? ''),
    product_detail_description: String(body.product_detail_description ?? ''),
    product_quantity: quantity,
    product_price: price,
    product_previous_price: previousPrice,
    product_category: category,
    is_in_stock: stockByVariant.length ? quantity > 0 : body.is_in_stock === undefined ? quantity > 0 : Boolean(body.is_in_stock),
    is_active: body.is_active === undefined ? true : Boolean(body.is_active),
    color_varients: colorVarients,
    fabric,
  };
}
