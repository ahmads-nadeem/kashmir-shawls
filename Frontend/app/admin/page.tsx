'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, Sparkles } from 'lucide-react';

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState('');

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice('Login service is not connected yet. Your details have not been sent.');
  }

  return (
    <main className="admin-login-page min-h-screen bg-[#f8f5ee] text-[#342720]">
      <div className="grid min-h-screen lg:grid-cols-[1.02fr_.98fr]">
        <section className="relative hidden overflow-hidden bg-[#641d2b] text-[#fffaf1] lg:flex lg:flex-col lg:justify-between lg:px-14 lg:py-10 xl:px-20">
          <div className="absolute -right-32 top-24 h-[470px] w-[470px] rounded-full border border-white/10" />
          <div className="absolute -right-12 top-44 h-[310px] w-[310px] rounded-full border border-white/10" />
          <div className="absolute -bottom-52 -left-36 h-[520px] w-[520px] rounded-full border border-[#c19a60]/20" />
          <Link href="/" className="relative z-10 inline-flex w-fit items-center gap-3" aria-label="Kashmir Shawls storefront">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/25 font-serif text-sm tracking-tight">KS</span>
            <span><span className="block font-serif text-lg font-semibold leading-tight">Kashmir Shawls</span><span className="mt-1 block text-[9px] uppercase tracking-[.2em] text-white/60">Heritage in every thread</span></span>
          </Link>

          <div className="relative z-10 max-w-[490px] py-16">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#c19a60]/40 bg-[#c19a60]/10 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[.18em] text-[#e0c697]"><Sparkles size={12} />Private store access</p>
            <h1 className="mt-7 font-serif text-5xl font-medium leading-[1.08] tracking-[-.045em] xl:text-6xl">Your craft.<br /><span className="italic text-[#d6b578]">Your store.</span><br />All in one place.</h1>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">Sign in to manage your collection, follow every order, and keep your Kashmir Shawls store running beautifully.</p>
            <div className="mt-10 flex items-center gap-3 border-t border-white/15 pt-5"><div className="flex -space-x-2"><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#641d2b] bg-[#ead9c6] text-[9px] font-semibold text-[#694a3b]">KS</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#641d2b] bg-[#d7c1a3] text-[9px] font-semibold text-[#5f4937]">PK</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#641d2b] bg-[#f0e7d7] text-[9px] font-semibold text-[#735a45]">✳</span></div><p className="text-[10px] text-white/65">Made for the people behind the craft</p></div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[9px] text-white/50"><span>© 2026 Kashmir Shawls</span><span className="inline-flex items-center gap-1.5"><ShieldCheck size={13} />Secure admin portal</span></div>
        </section>

        <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 sm:py-8 lg:px-12 xl:px-20">
          <div className="flex items-center justify-between lg:justify-end"><Link href="/" className="inline-flex items-center gap-2 text-[11px] font-medium text-[#817568] transition hover:text-[#641d2b] lg:hidden"><span className="grid h-9 w-9 place-items-center rounded-lg bg-[#641d2b] font-serif text-xs text-white">KS</span><span className="font-serif text-sm font-semibold text-[#342720]">Kashmir Shawls</span></Link><Link href="/" className="inline-flex items-center gap-1.5 text-[11px] text-[#8d8377] transition hover:text-[#641d2b]"><ArrowLeft size={14} />Back to storefront</Link></div>

          <div className="mx-auto flex w-full max-w-[390px] flex-1 flex-col justify-center py-12">
            <div className="mb-8 lg:hidden"><p className="text-[9px] font-semibold uppercase tracking-[.19em] text-[#a77b32]">Store administration</p><h1 className="mt-2 font-serif text-3xl tracking-tight">Welcome back</h1></div>
            <div className="hidden lg:block"><p className="text-[9px] font-semibold uppercase tracking-[.19em] text-[#a77b32]">Store administration</p><h2 className="mt-2 font-serif text-[34px] tracking-[-.035em]">Welcome back</h2><p className="mt-2 text-xs text-[#8b8174]">Enter your details to access your dashboard.</p></div>
            <form onSubmit={handleSubmit} className="mt-1 space-y-5">
              <label className="block text-[11px] font-semibold text-[#51483f]">Email address<span className="relative mt-2 block"><Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a69c8e]" /><input type="email" name="email" autoComplete="username" required placeholder="admin@kashmirshawls.pk" className="h-11 w-full rounded-xl border border-[#e5ddd0] bg-[#fffefa] pl-10 pr-3 text-xs font-normal text-[#342720] outline-none placeholder:text-[#b2a99d] transition focus:border-[#a77b32] focus:ring-2 focus:ring-[#a77b32]/10" /></span></label>
              <label className="block text-[11px] font-semibold text-[#51483f]">Password<span className="relative mt-2 block"><LockKeyhole size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a69c8e]" /><input type={showPassword ? 'text' : 'password'} name="password" autoComplete="current-password" required placeholder="Enter your password" className="h-11 w-full rounded-xl border border-[#e5ddd0] bg-[#fffefa] pl-10 pr-11 text-xs font-normal text-[#342720] outline-none placeholder:text-[#b2a99d] transition focus:border-[#a77b32] focus:ring-2 focus:ring-[#a77b32]/10" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#948a7d] hover:text-[#641d2b]">{showPassword ? <EyeOff size={15} /> : <Eye size={15} />}</button></span></label>
              <div className="flex items-center justify-between"><label className="inline-flex cursor-pointer items-center gap-2 text-[10px] text-[#82786c]"><input type="checkbox" className="h-3.5 w-3.5 rounded border-[#d8cebd] accent-[#641d2b]" />Remember me</label><button type="button" onClick={() => setNotice('Please contact your store administrator to reset the password.')} className="text-[10px] font-semibold text-[#641d2b] hover:underline">Forgot password?</button></div>
              {notice && <p role="status" className="rounded-lg border border-[#eadfca] bg-[#fbf7ed] px-3 py-2.5 text-[10px] leading-relaxed text-[#776445]">{notice}</p>}
              <button type="submit" className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#641d2b] text-xs font-semibold text-white shadow-[0_7px_18px_rgba(100,29,43,.16)] transition hover:bg-[#762737] active:scale-[.99]">Sign in to dashboard<ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" /></button>
            </form>
            <div className="my-6 flex items-center gap-3"><span className="h-px flex-1 bg-[#e9e2d6]" /><span className="text-[9px] uppercase tracking-[.15em] text-[#aaa193]">Authorised access only</span><span className="h-px flex-1 bg-[#e9e2d6]" /></div>
            <div className="flex items-start gap-3 rounded-xl border border-[#ebe5d9] bg-[#fffefa]/80 p-3.5"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#f4eee2] text-[#98723b]"><ShieldCheck size={16} /></span><p className="text-[10px] leading-relaxed text-[#8b8174]">This area is for store administrators. If you need access, please contact the person who manages your store account.</p></div>
          </div>

          <div className="flex items-center justify-between border-t border-[#e9e2d6] pt-4 text-[9px] text-[#a69c8e]"><span>© 2026 Kashmir Shawls</span><span className="inline-flex items-center gap-1.5"><LockKeyhole size={11} />Private admin access</span></div>
        </section>
      </div>
    </main>
  );
}
