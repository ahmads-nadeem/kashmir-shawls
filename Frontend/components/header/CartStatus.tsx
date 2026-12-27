"use client";
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { LogIn, PackageSearch, ShoppingBag, Trash2, UserRound, X } from 'lucide-react';
import { useCartStore } from '@/store/store';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(price);

export default function CartStatus() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const [isOpen, setIsOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const count = items.reduce((total, item) => total + item.qty, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    if (!isOpen && !isAccountOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setIsAccountOpen(false);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen, isAccountOpen]);

  return (
    <div className="flex -m-5 shrink-0 items-center gap-3 sm:gap-0">
      <button
        type="button"
        aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
        className="relative sm:mx-3 md:mx-10"
      >
        <ShoppingBag className="h-5 w-5 hover:cursor-pointer" aria-hidden="true"/>
        {count > 0 && (
          <span className="absolute -right-2.5 -top-2.5 rounded-full bg-red-500 px-1 text-xs text-white">
            {count}
          </span>
        )}
      </button>
      <div className="group relative">
        <button
          type="button"
          aria-label="Open account menu"
          aria-haspopup="true"
          aria-expanded={isAccountOpen}
          onClick={() => setIsAccountOpen((open) => !open)}
          onBlur={(event) => {
            if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node | null)) {
              setIsAccountOpen(false);
            }
          }}
          className="grid h-10 w-10 place-items-center rounded-full text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <UserRound className="cursor-pointer h-5 w-5" aria-hidden="true" />
        </button>
        <div
          className={`absolute right-0 top-full z-50 mt-1 w-52 rounded-xl border border-border bg-background p-2 shadow-lg transition duration-150 ${isAccountOpen ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-1 opacity-0'} group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100`}
        >
          <Link
            href="/login"
            onClick={() => setIsAccountOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary focus-visible:bg-secondary"
          >
            <LogIn className="h-4 w-4 text-accent" aria-hidden="true" />
            Sign in / Login
          </Link>
          <Link
            href="/order-tracking"
            onClick={() => setIsAccountOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary focus-visible:bg-secondary"
          >
            <PackageSearch className="h-4 w-4 text-accent" aria-hidden="true" />
            Track order
          </Link>
        </div>
      </div>

      {isOpen && portalRoot && createPortal(
        <div className="fixed inset-0 z-[60]">
          <button
            type="button"
            aria-label="Close cart drawer"
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/40"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            className="cart-drawer-panel absolute right-0 top-0 flex h-dvh w-full max-w-[min(480px,90vw)] flex-col bg-card shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Your selection</p>
                <h2 id="cart-drawer-title" className="mt-1 font-display text-2xl">Shopping cart ({count})</h2>
              </div>
              <button type="button" aria-label="Close cart" onClick={() => setIsOpen(false)} className="rounded-full p-2 hover:bg-secondary">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-5">
              {items.length ? (
                <ul className="divide-y divide-border">
                  {items.map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-4 mb-1 py-4 px-4 first:pt-0 hover:bg-accent/9 hover:cursor-pointer rounded-2xl">
                      <div className="min-w-0">
                        <p className="font-medium pt-2.5">{item.title}</p>
                        {item.color && <p className="mt-1 text-xs text-muted-foreground">Color: {item.color}</p>}
                        <p className="mt-1 text-sm text-muted-foreground">Qty: {item.qty}</p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <button
                          type="button"
                          aria-label={`Remove ${item.title} from cart`}
                          title="Remove item"
                          onClick={() => removeItem(item.id)}
                          className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                        >
                          <Trash2 className="h-4 w-4 mt-1 hover:cursor-pointer" aria-hidden="true" />
                        </button>
                        <p className="text-sm font-medium">{formatPrice(item.price * item.qty)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-9 w-9 text-accent" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl">Your cart is empty</p>
                  <p className="mt-2 text-sm text-muted-foreground">Add a shawl or outfit to see it here.</p>
                </div>
              )}
            </div>

            <div className="border-t border-border px-6 py-5">
              <div className="mb-4 flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <Link href="/cart" onClick={() => setIsOpen(false)} className="flex min-h-12 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
                Open cart page
              </Link>
            </div>
          </aside>
        </div>,
        portalRoot
      )}
    </div>
  );
}
