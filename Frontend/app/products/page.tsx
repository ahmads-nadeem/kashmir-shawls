import ProductCard from '@/components/homeComponents/ProductCard';
import type { Product } from '@/types/product';

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== 'object') return false;

  const product = value as Record<string, unknown>;
  return (
    (typeof product.id === 'string' || typeof product.id === 'number') &&
    typeof product.title === 'string' &&
    typeof product.description === 'string' &&
    typeof product.price === 'number' &&
    (product.imageUrl === undefined || typeof product.imageUrl === 'string')
  );
}

export default async function Products() {
  const apiUrl = process.env.PRODUCTS_API_URL;
  let products: Product[] = [];
  let message = '';

  if (!apiUrl) {
    message = 'Add your server endpoint in PRODUCTS_API_URL to load products here.';
  } else {
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error(`Products API returned ${response.status}`);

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

      if (!products.length) message = 'No products found. Check the response from your products API.';
    } catch {
      message = 'Products could not be loaded. Check your API URL and try again.';
    }
  }

  return (
    <main className="container-page py-10 sm:py-14">
      <header className="mb-8 sm:mb-10">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">Janiqas collection</p>
        <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">All Products</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Find the right essentials for your daily care routine.
        </p>
      </header>

      {products.length > 0 ? (
        <section aria-label="Products" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </section>
      ) : (
        <div className="products-empty rounded-2xl px-5 py-10">
          <span className="products-empty-mark">J.</span>
          <p className="text-sm text-muted-foreground">{message}</p>
        </div>
      )}
    </main>
  );
}
