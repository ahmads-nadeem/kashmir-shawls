import { cookies } from 'next/headers';
export const ADMIN_COOKIE = 'ks_admin_session';
export async function isAdminSession() { return (await cookies()).get(ADMIN_COOKIE)?.value === (process.env.ADMIN_SESSION_TOKEN || 'local-admin-demo-session'); }
