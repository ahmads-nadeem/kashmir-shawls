import Link from 'next/link';
import {Sparkles } from 'lucide-react';
import Nav from './Nav';
import CartStatus from './CartStatus';
import Image from 'next/image';
export default function Header() {
  return (
    <header className="site-header pl-2 pr-1 sm:px-5 sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="bg-primary text-primary-foreground">
        <p className="container-page flex items-center justify-center gap-2 py-2 text-center text-xs tracking-wide sm:text-sm">
          <Sparkles className="hidden md:flex h-3.5 w-3.5" aria-hidden />
          Shipping on all over PAKISTAN
        </p>
      </div>
      <div className="container-page header-main-row flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link href="/" className="hidden md:flex items-center gap-2.5">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-1">
            <Image src="/logo.png" alt="Kashmir Shawls" width={1024} height={1024} className="h-16 w-16 object-contain sm:h-20 sm:w-20" priority />
          </div>
        </Link>
        <Nav/>
        <Link href="/" className="flex items-center gap-2.5 md:hidden">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-1">
            <Image src="/logo.png" alt="Kashmir Shawls" width={1024} height={1024} className="h-14 w-14 object-contain sm:h-16 sm:w-16" priority />
          </div>
        </Link>
        <CartStatus/>
      </div>
    </header>
  );
}
