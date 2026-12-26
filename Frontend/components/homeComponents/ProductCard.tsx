'use client';
import Image from 'next/image';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/store';
import type { Product } from '@/types/product';

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const cartItem = useCartStore((state) => state.items.find((item) => item.id === String(product.id)));
  const quantity = cartItem?.qty ?? 0;
  const stock = Number.isFinite(product.stock) ? Math.max(0, Math.floor(product.stock!)) : 0;
  const onSale = typeof product.salePrice === 'number' && product.salePrice < product.price;
  const price = onSale ? product.salePrice! : product.price;
  const currency = product.currency ?? 'PKR';
  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-PK', { style: 'currency', currency, maximumFractionDigits: 0 }).format(price);

  return (
    <article className="cursor-pointer group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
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
            {formatPrice(price)}
          </span>
          {onSale && (
            <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
          )}
        </div>
        {quantity > 0 ? (
          <div className="mt-4 flex h-10 items-center justify-between rounded-full border border-border bg-background px-2" aria-label={`${quantity} in cart, ${stock - quantity} available`}>
            <button
              type="button"
              aria-label={`Decrease ${product.title} quantity`}
              onClick={() => setQuantity(String(product.id), quantity - 1, stock)}
              className="grid h-8 w-8 place-items-center rounded-full text-foreground transition-colors hover:bg-secondary"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-sm font-semibold" aria-live="polite">{quantity}</span>
            <button
              type="button"
              aria-label={`Increase ${product.title} quantity`}
              disabled={quantity >= stock}
              onClick={() => setQuantity(String(product.id), quantity + 1, stock)}
              className="grid h-8 w-8 place-items-center rounded-full text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={stock < 1}
            onClick={() => addItem({ id: String(product.id), title: product.title, price, qty: 1 }, stock)}
            className="cursor-pointer mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingBag aria-hidden="true" className="h-4 w-4" />
            {stock < 1 ? 'Out of stock' : 'Add to cart'}
          </button>
        )}
      </div>
    </article>
  );
}
