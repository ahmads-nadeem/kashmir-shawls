import { NextResponse } from 'next/server';
import { isAdminSession } from '@/lib/admin-auth';
import { getStore, updateStore, type Product } from '@/lib/admin-store';
export async function GET() { if (!await isAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 }); return NextResponse.json((await getStore()).products); }
export async function POST(request: Request) {
  if (!await isAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json();
  if (!body.name?.trim() || !body.category || !Number.isFinite(Number(body.price)) || Number(body.price) < 0 || !Number.isInteger(Number(body.stock)) || Number(body.stock) < 0) return NextResponse.json({ error: 'Product details are invalid.' }, { status: 400 });
  const product: Product = { id: `KS-${Date.now().toString().slice(-6)}`, name: body.name.trim(), category: body.category, price: Number(body.price), stock: Number(body.stock), status: Number(body.stock) === 0 ? 'Out of stock' : Number(body.stock) < 8 ? 'Low stock' : 'In stock', tone: 'bg-[#e8ddd0] text-[#795e4d]', initials: body.name.trim().split(/\s+/).map((part: string) => part[0]).join('').slice(0, 2).toUpperCase() };
  await updateStore((store) => { store.products.unshift(product); }); return NextResponse.json(product, { status: 201 });
}
