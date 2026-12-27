import { NextResponse } from 'next/server';
import { isAdminSession } from '@/lib/admin-auth';
import { queryProducts, toAdminProduct, validateProduct, type DbProduct } from '@/lib/products-db';

export async function GET() {
  if (!await isAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const result = await queryProducts<DbProduct>('SELECT product_id, product_title, product_description, product_detail_description, product_quantity, product_price, product_previous_price, product_category, is_in_stock, is_active, created_at, updated_at, color_varients, fabric FROM products ORDER BY created_at DESC NULLS LAST');
    return NextResponse.json(result.rows.map(toAdminProduct));
  } catch (error) {
    console.error('Failed to load products from PostgreSQL:', error);
    return NextResponse.json({ error: 'Products database unavailable. Check PostgreSQL configuration and the products table.' }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!await isAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await request.json() as Record<string, unknown>;
    const product = validateProduct(body);
    if (!product) return NextResponse.json({ error: 'Product details are invalid.' }, { status: 400 });
    const result = await queryProducts<DbProduct>(
      `INSERT INTO products (product_title, product_description, product_detail_description, product_quantity, product_price, product_previous_price, product_category, is_in_stock, is_active, color_varients, fabric, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW(), NOW()) RETURNING *`,
      [product.product_title, product.product_description, product.product_detail_description, product.product_quantity, product.product_price, product.product_previous_price, product.product_category, product.is_in_stock, product.is_active, product.color_varients, product.fabric],
    );
    return NextResponse.json(toAdminProduct(result.rows[0]), { status: 201 });
  } catch (error) {
    console.error('Failed to create product in PostgreSQL:', error);
    return NextResponse.json({ error: 'Product save nahi hua. Database fields ya connection check karein.' }, { status: 503 });
  }
}
