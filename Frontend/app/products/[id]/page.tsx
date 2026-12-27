import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getCatalogProducts } from '@/lib/catalog';
import ProductDetails from '@/components/products/ProductDetails';

async function ProductContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const products = await getCatalogProducts();
  const product = products.find((item) => String(item.id) === id);
  if (!product) notFound();
  return <ProductDetails product={product} />;
}

function ProductDetailsFallback() {
  return <main className="container-page flex-1 py-8 sm:py-12" aria-label="Loading product details"><div className="h-5 w-36 animate-pulse rounded bg-secondary" /><div className="mt-6 grid gap-9 lg:grid-cols-2 lg:gap-14"><div className="aspect-[4/5] animate-pulse rounded-2xl bg-secondary" /><div className="flex flex-col justify-center gap-5"><div className="h-4 w-40 animate-pulse rounded bg-secondary" /><div className="h-12 w-3/4 animate-pulse rounded bg-secondary" /><div className="h-7 w-32 animate-pulse rounded bg-secondary" /><div className="h-24 w-full animate-pulse rounded bg-secondary" /><div className="h-12 w-48 animate-pulse rounded-full bg-secondary" /></div></div></main>;
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<ProductDetailsFallback />}><ProductContent params={params} /></Suspense>;
}
