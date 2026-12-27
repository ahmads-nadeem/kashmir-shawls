import { NextResponse } from 'next/server';
import { queryProducts, toStorefrontProduct, type DbProduct } from '@/lib/products-db';

export async function GET() {
  try {
    const result = await queryProducts<DbProduct>(
      'SELECT product_id, product_title, product_description, product_detail_description, product_quantity, product_price, product_previous_price, product_category, is_in_stock, is_active, created_at, updated_at, color_varients, fabric FROM public.products WHERE is_active = TRUE ORDER BY created_at DESC NULLS LAST',
    );
    return NextResponse.json(result.rows.map(toStorefrontProduct), { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Failed to load public product catalog:', error);
    return NextResponse.json({ error: 'Product catalog is currently unavailable.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
