import { NextResponse } from 'next/server';
import { isAdminSession } from '@/lib/admin-auth';
import { updateStore } from '@/lib/admin-store';
type Context = { params: Promise<{ id: string }> };
export async function PUT(request: Request, context: Context) {
  if (!await isAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await context.params; const body = await request.json();
  if (!body.name?.trim() || !body.category || !Number.isFinite(Number(body.price)) || Number(body.price) < 0 || !Number.isInteger(Number(body.stock)) || Number(body.stock) < 0) return NextResponse.json({ error: 'Product details are invalid.' }, { status: 400 });
  const result = await updateStore((store) => { const item = store.products.find((product) => product.id === id); if (!item) return null; Object.assign(item, { name: body.name.trim(), category: body.category, price: Number(body.price), stock: Number(body.stock), status: Number(body.stock) === 0 ? 'Out of stock' : Number(body.stock) < 8 ? 'Low stock' : 'In stock', initials: body.name.trim().split(/\s+/).map((part: string) => part[0]).join('').slice(0, 2).toUpperCase() }); return item; });
  return result ? NextResponse.json(result) : NextResponse.json({ error: 'Product not found.' }, { status: 404 });
}
export async function DELETE(_request: Request, context: Context) {
  if (!await isAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 }); const { id } = await context.params;
  const removed = await updateStore((store) => { const before = store.products.length; store.products = store.products.filter((item) => item.id !== id); return before !== store.products.length; });
  return removed ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'Product not found.' }, { status: 404 });
}
