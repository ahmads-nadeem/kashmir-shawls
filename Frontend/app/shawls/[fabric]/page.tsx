import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import FabricCollection, { type FabricCollectionInfo } from '@/components/products/FabricCollection';
import { getCatalogProducts } from '@/lib/catalog';

const collections: Record<string, FabricCollectionInfo> = {
  pashmina: { slug: 'pashmina', title: 'Pashmina', match: ['pashmina'], intro: 'Browse shawls listed as Pashmina by their category or fabric, then narrow the collection by price or name.' },
  velvut: { slug: 'velvut', title: 'Velvut', match: ['velvut', 'velvet'], intro: 'Browse Velvut shawls from the collection. Products are matched using their category or fabric value.' },
  wool: { slug: 'wool', title: 'Wool', match: ['wool'], intro: 'Browse wool shawls from the collection and sort or filter them by price.' },
  silk: { slug: 'silk', title: 'Moon Light Silk', match: ['moon light silk', 'moonlight silk', 'moon light', 'moonlight'], intro: 'Browse Moon Light Silk shawls from the collection and find a piece by price or name.' },
};

async function CollectionContent({ params }: { params: Promise<{ fabric: string }> }) {
  const { fabric } = await params;
  const collection = collections[fabric.toLowerCase()];
  if (!collection) notFound();
  const products = await getCatalogProducts();
  return <FabricCollection products={products} collection={collection} />;
}

function CollectionFallback() {
  return <main className="container-page flex-1 py-10 sm:py-14" aria-label="Loading shawl collection"><div className="h-4 w-48 animate-pulse rounded bg-secondary" /><div className="mt-3 h-12 w-72 animate-pulse rounded bg-secondary" /><div className="mt-3 h-5 w-full max-w-xl animate-pulse rounded bg-secondary" /><div className="mt-8 h-24 animate-pulse rounded-xl bg-secondary" /><div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{Array.from({ length: 8 }, (_, index) => <div key={index} className="aspect-[4/5] animate-pulse rounded-2xl bg-secondary" />)}</div></main>;
}

export default function ShawlFabricPage({ params }: { params: Promise<{ fabric: string }> }) {
  return <Suspense fallback={<CollectionFallback />}><CollectionContent params={params} /></Suspense>;
}
