import Image from 'next/image';
import type { Product } from '@/types/product';

export default function ProductCard({ product }: { product: Product }) {
  const onSale = typeof product.salePrice === 'number' && product.salePrice < product.price;
  const currency = product.currency ?? 'PKR';
  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-PK', { style: 'currency', currency, maximumFractionDigits: 0 }).format(price);

  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.title}
            fill
            unoptimized
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full place-items-center font-display text-4xl text-accent" aria-label="Product image unavailable">
            J.
          </div>
        )}
        {(onSale || product.badge) && (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            {product.badge ?? 'Sale'}
          </span>
        )}
      </div>

      <div className="p-4 sm:p-5">
        <h2 className="font-medium text-foreground">{product.title}</h2>
        <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>
        <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="font-semibold text-foreground">
            {formatPrice(onSale ? product.salePrice! : product.price)}
          </span>
          {onSale && (
            <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </article>
  );
}
