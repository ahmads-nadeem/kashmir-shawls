import { ArrowDown, ArrowRight, BadgeCheck, Sparkles } from 'lucide-react';
import Link from 'next/link';
import ProductCard from '@/components/homeComponents/ProductCard';
import { demoSuits } from '@/lib/demo-products';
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

export default async function SuitsPage() {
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
    products = demoSuits;
    message = '';
  }

  return (
    <main>
      <section className="kurte-hero">
        <div className="container-page kurte-hero-inner">
          <div className="kurte-hero-copy">
            <p className="kurte-eyebrow"><Sparkles aria-hidden="true" /> Kashmir Shawls · Suits for every occasion</p>
            <h1>Made for<br /><em>your moments.</em></h1>
            <p className="kurte-intro">
              Discover elegant ladies suits with thoughtful details, beautiful colours, and comfort for everyday wear and celebrations.
            </p>
            <a href="#collection" className="kurte-hero-link">
              Explore the collection <ArrowDown aria-hidden="true" />
            </a>
            <div className="kurte-promise"><BadgeCheck aria-hidden="true" /> Carefully chosen styles for every day and occasion</div>
          </div>
          <div className="kurte-hero-image" role="img" aria-label="Elegant ladies suit in a warm natural setting">
            <span className="kurte-image-note">A timeless kind of elegance</span>
          </div>
          <div className="kurte-hero-seal" aria-hidden="true">STYLE<br />WITH<br />EASE</div>
        </div>
      </section>

      <section className="container-page kurte-story" aria-label="About the collection">
        <span className="kurte-story-mark">✳</span>
        <p>Beautifully detailed. Easy to wear. Ready for every occasion.</p>
      </section>

      <section id="collection" className="container-page kurte-collection">
        <header className="kurte-collection-heading">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Comfort meets craft</p>
            <h2 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">The ladies suit collection</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Find a favourite for relaxed days, family gatherings, and celebrations worth remembering.
            </p>
          </div>
          <span className="kurte-count">{products.length.toString().padStart(2, '0')} pieces</span>
        </header>

        {products.length ? (
          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="products-empty kurte-empty mt-9 rounded-2xl px-5 py-12">
            <span className="products-empty-mark">KS</span>
            <p className="text-sm text-muted-foreground">{message}</p>
            <Link href="/products" className="group mt-2 inline-flex items-center gap-2 text-sm font-medium">
              Browse all products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </section>

      <section className="kurte-finale">
        <div className="container-page">
          <p className="text-xs font-medium uppercase tracking-[0.2em]">Made for the way you live</p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">A favourite for every chapter.</h2>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium underline decoration-accent underline-offset-4">
            Need help finding your style? Talk to us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
