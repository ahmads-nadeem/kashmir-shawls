'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';

const shawlsCategories = [
  { href: '/shawls/pashmina', label: 'Pashmina' },
  { href: '/shawls/velvut', label: 'Velvut' },
  { href: '/shawls/wool', label: 'Wool' },
  { href: '/shawls/silk', label: 'Moon Light Silk' },
  // { href: '/shawls/embroidered', label: '' },
];

const shirtsCategories = [
  { href: '/shirts/kashmiri', label: 'Kashmiri Shirts' },
  // { href: '/shirts/kashmiri', label: 'Kashmiri Shirts' },
];

const links = [
  { href: '/', label: 'Home' },
  { href: '/shawls', label: 'Shawls', children: shawlsCategories },
  { href: '/shirts', label: 'Shirts', children: shirtsCategories },
  { href: '/suits', label: 'Ladies Suits' },
  { href: '/about', label: 'About Us' },
];

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  return (
    <nav className="relative" aria-label="Main navigation">
      <ul className="hidden items-center gap-7 md:flex lg:gap-10">
        {links.map((link) => (
          <li key={link.href} className={`relative ${link.children ? 'group' : ''}`}>
            <Link
              href={link.href}
              className="inline-flex items-center gap-1 whitespace-nowrap py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground lg:text-base"
              aria-haspopup={link.children ? 'true' : undefined}
            >
              {link.label}
              {link.children && <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />}
            </Link>
            {link.children && (
              <ul className="invisible absolute left-1/2 top-[calc(100%-1px)] z-50 min-w-52 -translate-x-1/2 translate-y-1 rounded-xl border border-border bg-background p-2 opacity-0 shadow-lg transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {link.children.map((category) => (
                  <li key={category.href}>
                    <Link
                      href={category.href}
                      className="block rounded-lg px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary focus-visible:bg-secondary"
                    >
                      {category.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden"
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMobileOpen((open) => !open)}
      >
        {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>

      {mobileOpen && (
        <ul
          id="mobile-navigation"
          className="absolute left-1 top-13 z-50 mt-2 flex min-w-56 flex-col rounded-xl border border-border bg-background p-2 shadow-lg md:hidden"
        >
          {links.map((link) => (
            <li key={link.href}>
              <div className="flex items-center">
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block flex-1 rounded-lg px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  {link.label}
                </Link>
                {link.children && (
                  <button
                    type="button"
                    className="mr-1 flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
                    aria-label={`${expandedMenu === link.label ? 'Hide' : 'Show'} ${link.label} categories`}
                    aria-expanded={expandedMenu === link.label}
                    onClick={() => setExpandedMenu((current) => current === link.label ? null : link.label)}
                  >
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedMenu === link.label ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                )}
              </div>
              {link.children && expandedMenu === link.label && (
                <ul className="mb-1 ml-4 border-l border-border pl-2">
                  {link.children.map((category) => (
                    <li key={category.href}>
                      <Link
                        href={category.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                      >
                        {category.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
