'use client';

import { useMemo, useState } from 'react';
import ProductCard from '@/components/homeComponents/ProductCard';
import type { Product } from '@/types/product';

export type FabricCollectionInfo = { slug: string; title: string; match: string[]; intro: string };

function normalize(value: string) {
  return value.toLocaleLowerCase().replace(/[^a-z0-9]/g, '');
}

function currentPrice(product: Product) {
  return typeof product.salePrice === 'number' && product.salePrice < product.price ? product.salePrice : product.price;
}

export default function FabricCollection({ products, collection }: { products: Product[]; collection: FabricCollectionInfo }) {
  const [sort, setSort] = useState('featured');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const matching = products.filter((product) => {
    const values = [product.category, product.fabric].filter((value): value is string => Boolean(value));
    return values.some((value) => collection.match.some((term) => normalize(value).includes(normalize(term))));
  });
  const visible = useMemo(() => {
    const min = minPrice === '' ? Number.NEGATIVE_INFINITY : Number(minPrice);
    const max = maxPrice === '' ? Number.POSITIVE_INFINITY : Number(maxPrice);
    const filtered = matching.filter((product) => currentPrice(product) >= min && currentPrice(product) <= max);
    return [...filtered].sort((a, b) => sort === 'price-low' ? currentPrice(a) - currentPrice(b) : sort === 'price-high' ? currentPrice(b) - currentPrice(a) : sort === 'az' ? a.title.localeCompare(b.title) : 0);
  }, [matching, minPrice, maxPrice, sort]);

  return <main className="container-page flex-1 py-10 sm:py-14">
    <header className="border-b border-border pb-6 sm:pb-8"><p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Kashmir Shawls · Shop by fabric</p><h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">{collection.title} Shawls</h1><p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">{collection.intro}</p></header>
    <section aria-label="Filter and sort products" className="mt-6 flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-wrap items-end gap-3"><fieldset className="flex flex-wrap items-end gap-2"><legend className="mb-2 w-full text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price range</legend><label className="text-xs text-muted-foreground">Min (Rs)<input type="number" min="0" inputMode="numeric" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} placeholder="0" className="mt-1 h-10 w-28 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-ring" /></label><label className="text-xs text-muted-foreground">Max (Rs)<input type="number" min="0" inputMode="numeric" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} placeholder="Any" className="mt-1 h-10 w-28 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-ring" /></label></fieldset></div>
      <label className="text-xs font-medium text-muted-foreground">Sort by<select value={sort} onChange={(event) => setSort(event.target.value)} className="mt-1 block h-10 min-w-44 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-ring"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="az">Name: A to Z</option></select></label>
    </section>
    <div className="mt-5 flex items-center justify-between"><p className="text-sm text-muted-foreground" aria-live="polite">{visible.length} {visible.length === 1 ? 'piece' : 'pieces'}</p>{(minPrice || maxPrice || sort !== 'featured') && <button type="button" onClick={() => { setMinPrice(''); setMaxPrice(''); setSort('featured'); }} className="text-sm font-medium text-primary underline underline-offset-4">Clear filters</button>}</div>
    {visible.length ? <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{visible.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="products-empty mt-6 rounded-2xl px-5 py-12 text-center"><span className="products-empty-mark mx-auto">KS</span><h2 className="font-display text-2xl">No matching shawls found</h2><p className="mt-2 text-sm text-muted-foreground">Try changing the price range, or check back as new pieces arrive.</p></div>}
  </main>;
}
