'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/store';
import type { Product } from '@/types/product';

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const colors = product.colors ?? [];
  const [selectedColor, setSelectedColor] = useState(colors.find((color) => color.stock > 0)?.name ?? '');
  const chosen = colors.find((color) => color.name === selectedColor);
  const itemId = `${product.id}${chosen ? `:${chosen.name}` : ''}`;
  const cartItem = useCartStore((state) => state.items.find((item) => item.id === itemId));
  const quantity = cartItem?.qty ?? 0;
  const stock = chosen ? chosen.stock : Number.isFinite(product.stock) ? Math.max(0, Math.floor(product.stock!)) : 0;
  const salePrice = typeof product.salePrice === 'number' && product.salePrice < product.price ? product.salePrice : null;
  const previousPrice = typeof product.previousPrice === 'number' && product.previousPrice > product.price ? product.previousPrice : salePrice === null ? null : product.price;
  const price = salePrice ?? product.price;
  const currency = product.currency ?? 'PKR';
  const formatPrice = (amount: number) => new Intl.NumberFormat('en-PK', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);

  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/products/${product.id}`} aria-label={`View ${product.title}`} className="relative block aspect-[4/5] overflow-hidden bg-secondary">
        {chosen?.imageUrl || product.imageUrl ? <Image src={chosen?.imageUrl || product.imageUrl} alt={`${product.title}${chosen ? ` in ${chosen.name}` : ''}`} fill unoptimized sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" /> : <div className="grid h-full place-items-center font-display text-4xl text-accent">J.</div>}
        {(previousPrice !== null || product.badge) && <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">{product.badge ?? 'Sale'}</span>}
      </Link>
      <div className="p-4 sm:p-5">
        <Link href={`/products/${product.id}`} className="font-medium text-foreground hover:text-primary">{product.title}</Link>
        <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
        <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1"><span className="font-semibold text-foreground">{formatPrice(price)}</span>{previousPrice !== null && <span className="text-sm text-muted-foreground line-through">{formatPrice(previousPrice)}</span>}</div>
        {colors.length > 0 && <div className="mt-3"><div className="mb-2 flex items-center justify-between gap-2 text-xs"><span className="text-muted-foreground">Color: <strong className="font-medium text-foreground">{chosen?.name ?? 'Select a color'}</strong></span><Link href={`/products/${product.id}`} className="text-primary underline underline-offset-2">Details</Link></div><div className="flex flex-wrap gap-2">{colors.map((color) => <button key={color.name} type="button" disabled={color.stock < 1} onClick={() => setSelectedColor(color.name)} aria-label={`${color.name}${color.stock < 1 ? ', out of stock' : ''}`} aria-pressed={selectedColor === color.name} title={`${color.name}${color.stock < 1 ? ' (out of stock)' : ` (${color.stock} available)`}`} className={`relative h-7 w-7 rounded-full border-2 transition ${selectedColor === color.name ? 'border-primary ring-2 ring-primary/20 ring-offset-1' : 'border-border'} disabled:cursor-not-allowed disabled:opacity-45`} style={{ backgroundColor: color.hex }}>{color.stock < 1 && <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-[2px] w-8 -translate-x-1/2 -translate-y-1/2 rotate-[-45deg] bg-primary" />}</button>)}</div></div>}
        {quantity > 0 ? <div className="mt-4 flex h-10 items-center justify-between rounded-full border border-border bg-background px-2" aria-label={`${quantity} in cart, ${stock - quantity} available`}><button type="button" aria-label={`Decrease ${product.title} quantity`} onClick={() => setQuantity(itemId, quantity - 1, stock)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-secondary"><Minus className="h-4 w-4" /></button><span className="text-sm font-semibold" aria-live="polite">{quantity}</span><button type="button" aria-label={`Increase ${product.title} quantity`} disabled={quantity >= stock} onClick={() => setQuantity(itemId, quantity + 1, stock)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-secondary disabled:opacity-35"><Plus className="h-4 w-4" /></button></div> : <button type="button" disabled={stock < 1 || (colors.length > 0 && !chosen)} onClick={() => addItem({ id: itemId, title: product.title, price, qty: 1, color: chosen?.name }, stock)} className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"><ShoppingBag aria-hidden="true" className="h-4 w-4" />{stock < 1 ? 'Out of stock' : 'Add to cart'}</button>}
      </div>
    </article>
  );
}
