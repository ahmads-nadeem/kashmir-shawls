import { NextResponse } from 'next/server';
import { isAdminSession } from '@/lib/admin-auth';
import { getStore } from '@/lib/admin-store';
export async function GET() { if (!await isAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 }); return NextResponse.json((await getStore()).orders); }
