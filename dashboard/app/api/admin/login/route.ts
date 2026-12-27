import { NextResponse } from 'next/server';
import { ADMIN_COOKIE } from '@/lib/admin-auth';
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD || 'Kashmir@123';
  if (body.username !== username || body.password !== password) return NextResponse.json({ error: 'Username ya password theek nahi hai.' }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, process.env.ADMIN_SESSION_TOKEN || 'local-admin-demo-session', { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 12 });
  return response;
}
