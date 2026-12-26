import { ArrowRight, Flower2, Scissors, Heart, Truck, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import ProductCard from '@/components/homeComponents/ProductCard';
import { demoProducts } from '@/lib/demo-products';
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

const benefits = [
  { icon: Flower2, title: 'Timeless Kashmiri craft', text: 'Traditional patterns and graceful details inspired by Kashmir.' },
  { icon: Scissors, title: 'Made for every occasion', text: 'Explore elegant shawls and ladies suits for everyday and celebration.' },
  { icon: Heart, title: 'Chosen with care', text: 'Thoughtfully selected styles, colours, and fabric details.' },
  { icon: Truck, title: 'Pakistan-wide delivery', text: 'Shop from anywhere in Pakistan and get your order delivered.' },
  { icon: ShieldCheck, title: 'Here to help', text: 'Need help choosing? Get in touch with our team.' },
];
export default async function Home() {
  let latestProducts: Product[] = [];
  const apiUrl = process.env.PRODUCTS_API_URL;

  if (apiUrl) {
    try {
      const response = await fetch(apiUrl);
      if (response.ok) {
        const payload: unknown = await response.json();
        const items = Array.isArray(payload)
          ? payload
          : payload && typeof payload === 'object' && 'products' in payload && Array.isArray(payload.products)
            ? payload.products
            : [];

        latestProducts = items.filter(isProduct).map((product) => ({
          ...product,
          imageUrl: product.imageUrl ?? '',
          description: product.description ?? '',
        })).slice(-4).reverse();
      }
    } catch {
      // Keep the collection call to action available when the product API is offline.
    }
  } else {
    latestProducts = demoProducts.slice(0, 4);
  }

  return (
    <div>
      <section className="home-hero relative overflow-hidden">
        <div className="container-page grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div className="hero-copy text-center lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-foreground">
              Kashmir Shawls · Heritage in every thread
            </p>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.1] text-balance sm:text-6xl lg:text-7xl">
              Timeless elegance, woven in Kashmir
            </h1>
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              Discover graceful Kashmiri shawls and ladies suits, thoughtfully chosen to bring colour, craft, and timeless style to your wardrobe.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start sm:justify-center">
              <Link
                href="/shawls"
                className="inline-flex h-12 items-center justify-center gap-2 border-[1px] rounded-full bg-primary px-8 text-sm font-medium text-foreground transition-all hover:opacity-90 active:scale-[0.98]"
              >
                Explore Collection&nbsp; <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#bestsellers"
                className="inline-flex h-12 items-center justify-center rounded-full border border-input bg-card px-8 text-sm font-medium transition-colors hover:bg-secondary"
              >
                Discover Our Story
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground lg:justify-start">
              <span>Traditional Kashmiri style</span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
              <span>Shawls &amp; ladies suits</span>
            </div>
          </div>

          <div className="hero-art" role="img" aria-label="Kashmir Shawls collection in warm natural light">
            <span className="hero-art-ring" />
            <div className="hero-art-label"><span className="font-bold">KASHMIR SHAWLS</span><span>CRAFT / COMFORT</span></div>
            {/* <div className="hero-art-stamp">WOVEN<br />WITH<br />HERITAGE</div> */}
          </div>
        </div>
      </section>

      <section className="benefit-strip border-y border-border/70 bg-secondary/50">
        <div className="container-page grid grid-cols-2 gap-6 py-10 sm:grid-cols-3 lg:grid-cols-5">
          {benefits.map((b) => (
            <div key={b.title} className="flex flex-col items-center gap-2 text-center">
              <b.icon className="h-5 w-5 text-accent" />
              <p className="text-sm font-medium">{b.title}</p>
              <p className="hidden text-xs leading-relaxed text-muted-foreground sm:block">{b.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="bestsellers" className="bestsellers-section container-page py-16 sm:py-20">
        <div className="flex flex-col items-baseline justify-between gap-2 sm:flex-row">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-accent">Crafted with tradition</p>
            <h2 className="mt-1 font-display text-4xl font-semibold">Latest Collection</h2>
          </div>
          <Link href="/products" className="group inline-flex items-center gap-1 text-sm font-medium hover:underline">
            View all products
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {latestProducts.length ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {latestProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="products-empty mt-8">
            <span className="products-empty-mark">KS</span>
            <p className="text-xs font-medium uppercase tracking-widest text-accent">Beautiful pieces, rooted in heritage</p>
            <Link href="/products" className="group mt-2 inline-flex items-center gap-2 text-sm font-medium">
              Explore the collection <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </section>
      <section className="ritual-section bg-secondary/50">
        <div className="container-page grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-medium uppercase tracking-widest text-accent">The Kashmir Shawls promise</p>
            <h2 className="mt-1 font-display text-4xl font-semibold sm:text-5xl">
              A little heritage in every detail
            </h2>
            <ol className="mt-8 space-y-6">
              {[
                { n: '01', t: 'Inspired by Kashmir', d: 'Discover traditional motifs and colours that celebrate the beauty of Kashmiri craft.' },
                { n: '02', t: 'Selected with care', d: 'Browse shawls and ladies suits chosen for their elegance, comfort, and character.' },
                { n: '03', t: 'Made to be cherished', d: 'Find pieces to wear, gift, and enjoy for seasons to come.' },
              ].map((step) => (
                <li key={step.n} className="flex gap-5">
                  <span className="font-display text-3xl font-semibold text-accent">{step.n}</span>
                  <div>
                    <p className="font-medium">{step.t}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="testimonial-section container-page py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-2xl font-medium italic leading-relaxed text-foreground/90 sm:text-3xl">
            “Wrap yourself in the warmth, colour, and timeless beauty of Kashmir.”
          </p>
          <p className="mt-6 text-sm font-medium">Kashmir Shawls</p>
          <p className="text-xs text-muted-foreground">Heritage in every thread</p>
        </div>
      </section>
    </div>
  );
}
