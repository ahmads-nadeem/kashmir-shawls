'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type CartItem = { id: string; title: string; price: number; qty: number; color?: string };

type CartStore = {
    items: CartItem[];
    addItem: (item: CartItem, maxQty: number) => void;
    setQuantity: (id: string, qty: number, maxQty: number) => void;
    removeItem: (id: string) => void;
    clearCart: () => void;
};

export const useCartStore = create<CartStore>()(persist((set) => ({
    items: [],
    addItem: (item, maxQty) =>
        set((state) => {
            if (maxQty < 1) return state;
            const existing = state.items.find((i) => i.id === item.id && i.color === item.color);
            if (existing) {
                return {
                    items: state.items.map((i) => i.id === item.id && i.color === item.color ? { ...i, qty: Math.min(maxQty, i.qty + item.qty) } : i),
                };
            }
            return { items: [...state.items, { ...item, qty: Math.min(maxQty, item.qty) }] };
        }),
    setQuantity: (id, qty, maxQty) =>
        set((state) => {
            const nextQty = Math.min(Math.max(0, Math.floor(qty)), maxQty);
            if (nextQty === 0) return { items: state.items.filter((item) => item.id !== id) };
            return {
                items: state.items.map((item) => item.id === id ? { ...item, qty: nextQty } : item),
            };
        }),
    removeItem: (id) =>
        set((state) => ({
            items: state.items.filter((i) => i.id !== id),
        })),
    clearCart: () => set({ items: [] }),
}),
    { name: 'cart-storage' }
)
);
