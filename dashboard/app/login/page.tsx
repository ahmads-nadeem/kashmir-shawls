'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, LockKeyhole, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const response = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
      if (!response.ok) { const data = await response.json(); setError(data.error || 'Login nahi ho saka.'); return; }
      window.location.assign('/');
    } catch { setError('Server se rabta nahi ho saka. Dobara try karein.'); }
    finally { setBusy(false); }
  }
  return <main className="grid min-h-screen bg-[#f7f5f0] text-[#28231f] lg:grid-cols-[1.05fr_.95fr]">
    <section className="relative hidden overflow-hidden bg-[#641d2b] px-12 py-10 text-[#fffaf1] lg:flex lg:flex-col lg:justify-between"><div className="absolute -right-24 top-24 h-96 w-96 rounded-full border border-white/10" /><div className="absolute -right-12 top-36 h-72 w-72 rounded-full border border-white/10" /><div className="relative flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl border border-white/20 font-serif">KS</span><span><span className="block font-serif text-lg">Kashmir Shawls</span><span className="text-[10px] uppercase tracking-[.18em] text-white/60">Store administration</span></span></div><div className="relative max-w-lg"><p className="text-[11px] uppercase tracking-[.22em] text-[#d3b781]">Your store, in good hands</p><h1 className="mt-5 font-serif text-5xl leading-[1.12]">A quieter way to manage your collection.</h1><p className="mt-5 max-w-md text-sm leading-6 text-white/70">Products, orders, and inventory—all in one thoughtful workspace.</p></div><p className="relative text-[11px] text-white/50">© 2026 Kashmir Shawls</p></section>
    <section className="flex items-center justify-center px-5 py-12"><div className="w-full max-w-[410px]"><div className="mb-9 flex items-center gap-3 lg:hidden"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#641d2b] font-serif text-sm text-white">KS</span><span className="font-serif text-lg">Kashmir Shawls</span></div><div className="mb-7 grid h-12 w-12 place-items-center rounded-2xl bg-[#f0e4de] text-[#641d2b]"><LockKeyhole size={20} /></div><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#a77b32]">Admin access</p><h2 className="mt-2 font-serif text-4xl tracking-tight">Welcome back</h2><p className="mt-2 text-sm text-[#898176]">Sign in to open your store dashboard.</p>
      <form onSubmit={submit} className="mt-8 space-y-4"><label className="block text-xs font-medium">Username<input autoComplete="username" required value={username} onChange={(event) => setUsername(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-[#e5dfd3] bg-[#fffefa] px-3.5 text-sm outline-none focus:border-[#a77b32]" placeholder="Enter username" /></label><label className="block text-xs font-medium">Password<input autoComplete="current-password" required type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-[#e5dfd3] bg-[#fffefa] px-3.5 text-sm outline-none focus:border-[#a77b32]" placeholder="Enter password" /></label>{error && <p role="alert" className="rounded-lg bg-[#f8eded] px-3 py-2.5 text-xs text-[#a04f54]">{error}</p>}<button disabled={busy} className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#641d2b] text-sm font-semibold text-white transition hover:bg-[#762737] disabled:opacity-60">{busy ? 'Signing in…' : 'Sign in'}{!busy && <ArrowRight size={16} />}</button></form>
      <div className="mt-6 flex gap-2 rounded-xl border border-[#ebe6dc] bg-[#fffefa] p-3.5 text-[11px] leading-5 text-[#81796f]"><ShieldCheck className="mt-0.5 shrink-0 text-[#728a62]" size={16} /><p>Protected admin area. Demo login: <strong>admin</strong> / <strong>Kashmir@123</strong>. Set <code>ADMIN_USERNAME</code> and <code>ADMIN_PASSWORD</code> in your environment to change it.</p></div>
    </div></section></main>;
}
