import { NextRequest, NextResponse } from 'next/server';
export function proxy(request: NextRequest) {
  const authenticated = request.cookies.get('ks_admin_session')?.value === (process.env.ADMIN_SESSION_TOKEN || 'local-admin-demo-session');
  if (!authenticated) return NextResponse.redirect(new URL('/login', request.url));
  return NextResponse.next();
}
export const config = { matcher: ['/'] };
