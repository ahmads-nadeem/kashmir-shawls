"use client";
import { ShoppingBag, UserRound } from 'lucide-react';
import { useCartStore } from '@/store/store';
export default function CartStatus() {
  const { items } = useCartStore();
  return (
    <div className="flex shrink-0 items-center">
      <span className="relative sm:mx-3 md:mx-10">
        <ShoppingBag className="h-5 w-5 cursor-pointer" />
        {
          items.length > 0 ?(
          <span className="absolute -top-2.5 -right-2.5 rounded-full bg-red-500 px-1 text-xs text-white">
            {items.reduce((total, item) => total + item.qty, 0)}
          </span>)
          : null
        }

      </span>

      <UserRound className="h-5 w-5 cursor-pointer" />
    </div>
  )
}
