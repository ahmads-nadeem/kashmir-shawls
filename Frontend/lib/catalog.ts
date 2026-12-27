import { Pool } from 'pg';
import { demoProducts } from '@/lib/demo-products';
import type { Product, ProductColor } from '@/types/product';

type ProductRow = {
  product_id: string | number;
  product_title: string;
  product_description: string | null;
  product_detail_description: string | null;
  product_quantity: number | string;
  product_price: number | string;
  product_previous_price: number | string | null;
  product_category: string;
  is_in_stock: boolean;
  is_active: boolean;
  color_varients: string | null;
  fabric: string | null;
};

type ColorVariant = { name: string; hex: string; stock: number; images: string[] };
const globalForPg = globalThis as typeof globalThis & { storefrontProductsPool?: Pool };

function databaseConfigured() {
  return Boolean(process.env.DATABASE_URL || (process.env.PGHOST && process.env.PGDATABASE && process.env.PGUSER && process.env.PGPASSWORD));
}

function getPool() {
  if (globalForPg.storefrontProductsPool) return globalForPg.storefrontProductsPool;
  const configuredSsl = process.env.DATABASE_SSL?.toLowerCase();
  let connectionString = process.env.DATABASE_URL;
  let sslMode = configuredSsl && configuredSsl !== 'true' && configuredSsl !== 'false' ? configuredSsl : undefined;
  if (connectionString) {
    const url = new URL(connectionString);
    sslMode ||= url.searchParams.get('sslmode')?.toLowerCase();
    if (sslMode) {
      url.searchParams.delete('sslmode');
      connectionString = url.toString();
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
    : new Pool({ host: process.env.PGHOST, port: Number(process.env.PGPORT || 5432), database: process.env.PGDATABASE, user: process.env.PGUSER, password: process.env.PGPASSWORD, ssl });
  globalForPg.storefrontProductsPool = pool;
  return pool;
}

function parseColorVariants(value: string | null, quantity: number): ColorVariant[] {
  if (!value?.trim()) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed)) {
      const variants = parsed.filter((entry): entry is Record<string, unknown> => Boolean(entry) && typeof entry === 'object').map((entry) => ({
        name: String(entry.name ?? entry.color ?? entry.variant ?? '').trim(),
        hex: typeof entry.hex === 'string' && /^#[0-9a-f]{6}$/i.test(entry.hex) ? entry.hex : '#8b6a5f',
        stock: Number.isInteger(entry.stock ?? entry.quantity) && Number(entry.stock ?? entry.quantity) >= 0 ? Number(entry.stock ?? entry.quantity) : 0,
        images: Array.isArray(entry.images) ? entry.images.filter((image): image is string => typeof image === 'string') : typeof entry.image === 'string' ? [entry.image] : [],
      })).filter((variant) => variant.name);
      if (variants.length && parsed.every((entry) => !entry || typeof entry !== 'object' || !('stock' in entry) && !('quantity' in entry))) variants[0].stock = quantity;
      return variants;
    }
  } catch {
    // Older records may store a comma-separated list of color names.
  }
  return value.split(',').map((name, index) => ({ name: name.trim(), hex: '#8b6a5f', stock: index === 0 ? quantity : 0, images: [] })).filter((variant) => variant.name);
}

function toProduct(row: ProductRow): Product {
  const quantity = Math.max(0, Number(row.product_quantity) || 0);
  const variants = parseColorVariants(row.color_varients, quantity);
  const colors: ProductColor[] = variants.map((variant) => ({ name: variant.name, hex: variant.hex, stock: row.is_in_stock ? variant.stock : 0, ...(variant.images[0] ? { imageUrl: variant.images[0] } : {}) }));
  const images = variants.flatMap((variant) => variant.images);
  return {
    id: row.product_id,
    title: row.product_title,
    description: row.product_description ?? '',
    details: row.product_detail_description ?? '',
    category: row.product_category ?? '',
    fabric: row.fabric ?? '',
    imageUrl: images[0] ?? '',
    price: Number(row.product_price) || 0,
    previousPrice: row.product_previous_price == null ? null : Number(row.product_previous_price),
    stock: row.is_in_stock ? quantity : 0,
    colors,
  };
}

export async function getCatalogProducts(): Promise<Product[]> {
  if (!databaseConfigured()) return demoProducts;
  try {
    const result = await getPool().query<ProductRow>(
      `SELECT product_id, product_title, product_description, product_detail_description,
              product_quantity, product_price, product_previous_price, product_category,
              is_in_stock, is_active, color_varients, fabric
       FROM public.products
       WHERE is_active = TRUE
       ORDER BY created_at DESC NULLS LAST, product_id DESC`,
    );
    return result.rows.map(toProduct);
  } catch {
    return [];
  }
}
