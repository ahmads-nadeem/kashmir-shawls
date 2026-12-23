import { ArrowDown, ArrowRight, Flower2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import ProductCard from '@/components/homeComponents/ProductCard';
import { demoShawls } from '@/lib/demo-products';
import type { Product } from '@/types/product';

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== 'object') return false;

  const product = value as Record<string, unknown>;
  return (
    (typeof product.id === 'string' || typeof product.id === 'number') &&
    typeof product.title === 'string' &&
    typeof product.price === 'number' &&
    (product.imageUrl === undefined || typeof product.imageUrl === 'string')
  );
}

export default async function ShawlsPage() {
  let products: Product[] = [];
  let message = 'Add your server endpoint in PRODUCTS_API_URL to discover the collection.';
  const apiUrl = process.env.PRODUCTS_API_URL;

  if (apiUrl) {
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error('Products API unavailable');

      const payload: unknown = await response.json();
      const items = Array.isArray(payload)
        ? payload
        : payload && typeof payload === 'object' && 'products' in payload && Array.isArray(payload.products)
          ? payload.products
          : [];

      products = items.filter(isProduct).map((product) => ({
        ...product,
        imageUrl: product.imageUrl ?? '',
        description: product.description ?? '',
      }));

      if (!products.length) message = 'New pieces are on their way. Please check back soon.';
    } catch {
      message = 'The collection could not be loaded right now. Please try again soon.';
    }
  } else {
    products = demoShawls;
    message = '';
  }

  return (
    <main>
      <section className="shawls-hero">
        <div className="container-page shawls-hero-inner">
          <div className="shawls-hero-copy">
            <p className="shawls-eyebrow"><Flower2 aria-hidden="true" /> Kashmir Shawls · Woven with heritage</p>
            <h1>Wrap yourself<br /><em>in a story.</em></h1>
            <p className="shawls-intro">
              Discover the colour, warmth, and artistry of Kashmiri shawls, selected to be treasured for seasons to come.
            </p>
            <a href="#collection" className="shawls-hero-link">
              Explore the collection <ArrowDown aria-hidden="true" />
            </a>
          </div>
          <div className="shawls-hero-image" role="img" aria-label="A richly patterned shawl inspired by Kashmiri craft">
            <span className="shawls-image-note"><Sparkles aria-hidden="true" /> Made to be cherished</span>
          </div>
          <div className="shawls-hero-seal" aria-hidden="true">CRAFTED<br />IN KASHMIR</div>
        </div>
      </section>

      <section className="container-page shawls-story" aria-label="About the collection">
        <span className="shawls-story-mark">✳</span>
        <p>Soft textures. Timeless motifs. A little piece of Kashmir, wherever you go.</p>
      </section>

      <section id="collection" className="container-page shawls-collection">
        <header className="shawls-collection-heading">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Selected with care</p>
            <h2 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">The shawl collection</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Find a favourite for quiet days, special gatherings, and every moment in between.
            </p>
          </div>
          <span className="shawls-count">{products.length.toString().padStart(2, '0')} pieces</span>
        </header>

        {products.length ? (
          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="products-empty shawls-empty mt-9 rounded-2xl px-5 py-12">
            <span className="products-empty-mark">KS</span>
            <p className="text-sm text-muted-foreground">{message}</p>
            <Link href="/products" className="group mt-2 inline-flex items-center gap-2 text-sm font-medium">
              Browse all products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </section>

      <section className="shawls-finale">
        <div className="container-page">
          <p className="text-xs font-medium uppercase tracking-[0.2em]">Heritage in every thread</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Find the one that feels like you.</h2>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium underline decoration-accent underline-offset-4">
            Need a hand choosing? Talk to us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
