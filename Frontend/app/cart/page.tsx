'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShoppingBag, Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/store';
import SafepayCheckout from '@/components/checkout/SafepayCheckout';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(price);

export default function CartPage() {
  const [customer, setCustomer] = useState({ firstName: '', lastName: '', email: '', phoneNumber: '' });
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const itemCount = items.reduce((total, item) => total + item.qty, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0);
  const deliveryCharges = itemCount === 0 ? 0 : 300 + (itemCount - 1) * 100;
  const total = subtotal + deliveryCharges;

  return (
    <main className="container-page flex-1 py-12 sm:py-16">
      <Link href="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Continue shopping
      </Link>
      <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-accent">Your selection</p>
          <h1 className="mt-2 font-display text-4xl">Shopping cart</h1>
        </div>
        <p className="text-sm text-muted-foreground">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
      </div>

      {items.length ? (
        <div className="grid gap-10 py-8 lg:grid-cols-[1fr_320px]">
          <ul className="divide-y divide-border">
            {items.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-5 py-5 first:pt-0">
                <div>
                  <h2 className="font-medium">{item.title}</h2>
                  {item.color && <p className="mt-1 text-sm text-muted-foreground">Color: {item.color}</p>}
                  <p className="mt-1 text-sm text-muted-foreground">Quantity: {item.qty}</p>
                  <button type="button" onClick={() => removeItem(item.id)} className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary">
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Remove
                  </button>
                </div>
                <p className="shrink-0 font-medium">{formatPrice(item.price * item.qty)}</p>
              </li>
            ))}
          </ul>
          <aside className="h-fit rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-xl">Order summary</h2>
            <div className="mt-5 space-y-3 border-t border-border pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery charges</span>
                <span className="font-medium">{formatPrice(deliveryCharges)}</span>
              </div>
            </div>
            <div className="mt-4 flex justify-between border-t border-border pt-4 text-base font-semibold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            {itemCount > 0 && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Delivery is Rs 300 for the first item, plus Rs 100 for each additional item.</p>}
            <div className="mt-6 border-t border-border pt-5">
              <h3 className="font-display text-xl">Your details</h3>
              <div className="mt-4 space-y-3">
                <label className="block text-xs font-medium">
                  First name
                  <input
                    required
                    autoComplete="given-name"
                    value={customer.firstName}
                    onChange={(event) => setCustomer({ ...customer, firstName: event.target.value })}
                    className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                  />
                </label>
                <label className="block text-xs font-medium">
                  Last name
                  <input
                    required
                    autoComplete="family-name"
                    value={customer.lastName}
                    onChange={(event) => setCustomer({ ...customer, lastName: event.target.value })}
                    className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                  />
                </label>
                <label className="block text-xs font-medium">
                  Email <span className="font-normal text-muted-foreground">(optional)</span>
                  <input
                    type="email"
                    autoComplete="email"
                    value={customer.email}
                    onChange={(event) => setCustomer({ ...customer, email: event.target.value })}
                    className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                  />
                </label>
                <label className="block text-xs font-medium">
                  Phone number
                  <input
                    required
                    type="tel"
                    autoComplete="tel"
                    value={customer.phoneNumber}
                    onChange={(event) => setCustomer({ ...customer, phoneNumber: event.target.value })}
                    className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                  />
                </label>
              </div>
              <div className="mt-5">
                <SafepayCheckout
                  items={items.map((item) => ({ productId: item.id.split(':', 1)[0], variantName: item.color ?? null, quantity: item.qty }))}
                  customer={customer}
                  amount={Math.round(total * 100)}
                  currency="PKR"
                  disabled={!customer.firstName.trim() || !customer.lastName.trim() || !customer.phoneNumber.trim()}
                />
              </div>
            </div>
          </aside>
        </div>
      ) : (
        <div className="flex min-h-72 flex-col items-center justify-center text-center">
          <ShoppingBag className="h-10 w-10 text-accent" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl">Your cart is empty</h2>
          <p className="mt-2 text-sm text-muted-foreground">Find something special in our collection.</p>
          <Link href="/shawls" className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">Browse products</Link>
        </div>
      )}
    </main>
  );
}
