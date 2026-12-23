'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type CartItem = { id: string; title: string; price: number; qty: number };

type CartStore = {
    items: CartItem[];
    addItem: (item: CartItem) => void;
    removeItem: (id: string) => void;
    clearCart: () => void;
};

export const useCartStore = create<CartStore>()(persist((set) => ({
    items: [],
    addItem: (item) =>
        set((state) => {
            const existing = state.items.find((i) => i.id === item.id);
            if (existing) {
                return {
                    items: state.items.map((i) => i.id === item.id ? { ...i, qty: i.qty + item.qty } : i),
                };
            }
            return { items: [...state.items, item] };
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