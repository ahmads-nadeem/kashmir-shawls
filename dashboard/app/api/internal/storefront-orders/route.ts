import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { hasInventoryApiSecret, parseOrderItems, parseVariants, queryProducts, type DbProduct } from '@/lib/products-db';

export async function POST(request: Request) {
  if (!hasInventoryApiSecret(request.headers.get('x-inventory-api-secret'))) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  try {
    const body = await request.json() as Record<string, unknown>;
    const items = parseOrderItems(body.items);
    if (!items) return NextResponse.json({ error: 'Order items are invalid.' }, { status: 400 });

    let subtotal = 0;
    const pricedItems: Array<{ product_id: string; variant_name: string | null; quantity: number; unit_price_paisa: number }> = [];
    for (const item of items) {
      const result = await queryProducts<DbProduct>('SELECT * FROM public.products WHERE product_id::text = $1 AND is_active = TRUE', [item.product_id]);
      const product = result.rows[0];
      if (!product) return NextResponse.json({ error: 'An order product is unavailable.' }, { status: 409 });
      const variants = parseVariants(product.color_varients, Number(product.product_quantity));
      if (item.variant_name) {
        const variant = variants.find((entry) => entry.name.toLowerCase() === item.variant_name?.toLowerCase());
        if (!variant || variant.stock < item.quantity || !product.is_in_stock) return NextResponse.json({ error: `${item.variant_name} is out of stock.` }, { status: 409 });
      } else if (variants.length || Number(product.product_quantity) < item.quantity || !product.is_in_stock) {
        return NextResponse.json({ error: 'An order product is out of stock or needs a selected variant.' }, { status: 409 });
      }
      const unitPricePaisa = Math.round(Number(product.product_price) * 100);
      subtotal += unitPricePaisa * item.quantity;
      pricedItems.push({ ...item, unit_price_paisa: unitPricePaisa });
    }

    const itemCount = items.reduce((total, item) => total + item.quantity, 0);
    const deliveryPaisa = itemCount ? (300 + (itemCount - 1) * 100) * 100 : 0;
    const amountPaisa = subtotal + deliveryPaisa;
    const orderId = randomUUID();
    await queryProducts(
      "INSERT INTO public.storefront_orders (order_id, payment_status, currency, amount_paisa, items) VALUES ($1, 'pending', 'PKR', $2, $3)",
      [orderId, amountPaisa, JSON.stringify(pricedItems)],
    );
    return NextResponse.json({ orderId, amountPaisa }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Failed to create storefront order:', error);
    return NextResponse.json({ error: 'Could not create the order.' }, { status: 503 });
  }
}
