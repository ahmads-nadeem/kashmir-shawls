'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Truck } from 'lucide-react';
import { useCartStore } from '@/store/store';
import type { Product } from '@/types/product';

export default function ProductDetails({ product }: { product: Product }) {
  const colors = product.colors ?? [];
  const [selected, setSelected] = useState(colors.find((color) => color.stock > 0)?.name ?? '');
  const color = colors.find((option) => option.name === selected);
  const stock = color ? color.stock : Math.max(0, product.stock ?? 0);
  const itemId = `${product.id}${color ? `:${color.name}` : ''}`;
  const item = useCartStore((state) => state.items.find((entry) => entry.id === itemId));
  const addItem = useCartStore((state) => state.addItem);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const salePrice = typeof product.salePrice === 'number' && product.salePrice < product.price ? product.salePrice : null;
  const previousPrice = typeof product.previousPrice === 'number' && product.previousPrice > product.price ? product.previousPrice : salePrice === null ? null : product.price;
  const price = salePrice ?? product.price;
  const formatPrice = (amount: number) => new Intl.NumberFormat('en-PK', { style: 'currency', currency: product.currency ?? 'PKR', maximumFractionDigits: 0 }).format(amount);

  return <main className="container-page flex-1 py-8 sm:py-12">
    <Link href="/shawls" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Back to collection</Link>
    <div className="mt-6 grid gap-9 lg:grid-cols-2 lg:gap-14">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-secondary">{color?.imageUrl || product.imageUrl ? <Image src={color?.imageUrl || product.imageUrl} alt={`${product.title}${color ? ` in ${color.name}` : ''}`} fill unoptimized priority sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" /> : <div className="grid h-full place-items-center font-display text-5xl text-accent">KS</div>}{product.badge && <span className="absolute left-4 top-4 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">{product.badge}</span>}</div>
      <section className="flex flex-col justify-center py-2">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Kashmir Shawls · Handpicked for you</p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">{product.title}</h1>
        <p className="mt-4 text-2xl font-semibold">{formatPrice(price)}{previousPrice !== null && <span className="ml-3 text-base font-normal text-muted-foreground line-through">{formatPrice(previousPrice)}</span>}</p>
        <p className="mt-6 max-w-xl leading-7 text-muted-foreground">{product.description || 'A thoughtfully selected piece with graceful detail and timeless character.'}</p>
        {colors.length > 0 && <div className="mt-8"><div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Choose a colour</h2><span className="text-sm text-muted-foreground">{color?.name ?? 'Select a colour'}</span></div><div className="mt-3 flex flex-wrap gap-3">{colors.map((option) => <button key={option.name} type="button" disabled={option.stock < 1} onClick={() => setSelected(option.name)} aria-label={`${option.name}${option.stock < 1 ? ', out of stock' : `, ${option.stock} available`}`} aria-pressed={selected === option.name} title={option.stock < 1 ? `${option.name} — out of stock` : `${option.name} — ${option.stock} available`} className={`relative grid h-11 w-11 place-items-center rounded-full border-2 transition ${selected === option.name ? 'border-primary ring-2 ring-primary/20 ring-offset-2' : 'border-border'} disabled:cursor-not-allowed disabled:opacity-45`} style={{ backgroundColor: option.hex }}>{selected === option.name && option.stock > 0 && <Check className="h-4 w-4 text-white drop-shadow" />}{option.stock < 1 && <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-[2px] w-12 -translate-x-1/2 -translate-y-1/2 rotate-[-45deg] bg-primary" />}</button>)}</div><p className="mt-3 text-xs text-muted-foreground">{stock > 0 ? `${stock} available in this colour` : 'This colour is currently unavailable'}</p></div>}
        {item ? <div className="mt-8 flex h-12 max-w-sm items-center justify-between rounded-full border border-border bg-card px-3"><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(itemId, item.qty - 1, stock)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-secondary"><Minus className="h-4 w-4" /></button><span className="font-semibold">{item.qty} in your cart</span><button type="button" aria-label="Increase quantity" disabled={item.qty >= stock} onClick={() => setQuantity(itemId, item.qty + 1, stock)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-secondary disabled:opacity-40"><Plus className="h-4 w-4" /></button></div> : <button type="button" disabled={stock < 1 || (colors.length > 0 && !color)} onClick={() => addItem({ id: itemId, title: product.title, price, qty: 1, color: color?.name }, stock)} className="mt-8 inline-flex h-12 max-w-sm items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"><ShoppingBag className="h-4 w-4" />{stock > 0 ? 'Add to cart' : 'Out of stock'}</button>}
        <div className="mt-6 flex items-center gap-2 border-t border-border pt-5 text-sm text-muted-foreground"><Truck className="h-4 w-4 text-accent" /> Delivery available across Pakistan</div>
      </section>
    </div>
    {(product.details || product.description) && <section aria-labelledby="product-details-heading" className="mt-12 max-w-3xl border-t border-border pt-8 sm:mt-16 sm:pt-10"><p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Made to be cherished</p><h2 id="product-details-heading" className="mt-2 font-display text-3xl font-semibold">Product details</h2><p className="mt-4 whitespace-pre-line leading-7 text-muted-foreground">{product.details || product.description}</p>{color && <p className="mt-4 text-sm text-muted-foreground"><span className="font-medium text-foreground">Selected colour:</span> {color.name}</p>}</section>}
  </main>;
}
