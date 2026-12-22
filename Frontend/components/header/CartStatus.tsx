import { ShoppingBag, UserRound } from 'lucide-react';
export default function CartStatus() {
  return (
    <div className="flex shrink-0 items-center">
        <ShoppingBag className="mx-2 h-5 w-5 cursor-pointer sm:mx-3 md:mx-10" />
        <UserRound className="h-5 w-5 cursor-pointer" />
    </div>
  )
}
