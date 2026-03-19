import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Item {
  name: string;
  price: number;
  image: string;
}

interface CartStore {
  items: Item[];
  addItem: (item: Item) => void;
  removeItem: (name: string) => void;
  clearCart: () => void;
}

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (item) =>
        set((state) => ({
          items: [...state.items, item],
        })),

      removeItem: (name) =>
        set((state) => ({
          items: state.items.filter((i) => i.name !== name),
        })),

      clearCart: () =>
        set({
          items: [],
        }),
    }),
    {
      name: "cart-storage", // 🔥 localStorage key
    }
  )
);