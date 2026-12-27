import { NextResponse } from 'next/server';
import { isAdminSession } from '@/lib/admin-auth';
import { queryProducts, toAdminProduct, validateProduct, type DbProduct } from '@/lib/products-db';

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: Request, context: Context) {
  if (!await isAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const { id } = await context.params;
    const product = validateProduct(await request.json() as Record<string, unknown>);
    if (!product) return NextResponse.json({ error: 'Product details are invalid.' }, { status: 400 });
    const result = await queryProducts<DbProduct>(
      `UPDATE products SET product_title = $1, product_description = $2, product_detail_description = $3, product_quantity = $4, product_price = $5, product_previous_price = $6, product_category = $7, is_in_stock = $8, is_active = $9, color_varients = $10, fabric = $11, updated_at = NOW()
       WHERE product_id::text = $12 RETURNING *`,
      [product.product_title, product.product_description, product.product_detail_description, product.product_quantity, product.product_price, product.product_previous_price, product.product_category, product.is_in_stock, product.is_active, product.color_varients, product.fabric, id],
    );
    return result.rowCount ? NextResponse.json(toAdminProduct(result.rows[0])) : NextResponse.json({ error: 'Product not found.' }, { status: 404 });
  } catch (error) {
    console.error('Failed to update product in PostgreSQL:', error);
    return NextResponse.json({ error: 'Product update nahi hua. Database fields ya connection check karein.' }, { status: 503 });
  }
}

export async function DELETE(_request: Request, context: Context) {
  if (!await isAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const { id } = await context.params;
    const result = await queryProducts('DELETE FROM products WHERE product_id::text = $1', [id]);
    return result.rowCount ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'Product not found.' }, { status: 404 });
  } catch (error) {
    console.error('Failed to delete product from PostgreSQL:', error);
    return NextResponse.json({ error: 'Product delete nahi hua. Database connection check karein.' }, { status: 503 });
  }
}
