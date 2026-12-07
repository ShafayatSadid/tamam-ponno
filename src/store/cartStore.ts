import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  key: string; // slug__size
  slug: string;
  name: string;
  size: string | null;
  price: number; // ডিসপ্লের জন্য (চেকআউটে পাঠানো হবে না)
  oldPrice: number | null;
  image: string;
  stock: number;
  qty: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: any, qty: number, size: string | null) => { ok: boolean; message?: string };
  removeItem: (key: string) => void;
  updateQty: (key: string, qty: number) => void;
  clearCart: () => void;
}

export const useCartStore = create(
  persist<CartState>(
    (set, get) => ({
      items: [],
      
      addItem: (product, qty, size) => {
        // ভ্যালিডেশন
        const productHasVariants = product.variants && product.variants.length > 0;
        if (productHasVariants && !size) {
          return { ok: false, message: "সাইজ নির্বাচন করুন" };
        }

        // স্টক চেক
        let currentStock = product.stock;
        if (productHasVariants && size) {
          const variant = product.variants.find((v: any) => v.size === size);
          currentStock = variant ? variant.stock : 0;
        }

        if (currentStock === 0) {
          return { ok: false, message: "স্টক নেই" };
        }

        const key = size ? `${product.slug}__${size}` : product.slug;
        const existing = get().items.find((i) => i.key === key);

        if (existing) {
          const newQty = existing.qty + qty;
          if (newQty > currentStock) {
            return { ok: false, message: `মাত্র ${currentStock}টি স্টকে আছে` };
          }
          set({
            items: get().items.map((i) =>
              i.key === key ? { ...i, qty: newQty } : i
            ),
          });
        } else {
          const newItem: CartItem = {
            key,
            slug: product.slug,
            name: product.name,
            size: size || null,
            price: product.price,
            oldPrice: product.oldPrice || null,
            image: product.images?.[0] || "/images/placeholder.jpg",
            stock: currentStock,
            qty,
          };
          set({ items: [...get().items, newItem] });
        }
        return { ok: true };
      },

      removeItem: (key) => {
        set({ items: get().items.filter((i) => i.key !== key) });
      },

      updateQty: (key, qty) => {
        if (qty <= 0) {
          get().removeItem(key);
          return;
        }
        set({
          items: get().items.map((i) => {
            if (i.key !== key) return i;
            const max = i.stock > 0 ? i.stock : 1;
            return { ...i, qty: Math.min(qty, max) };
          }),
        });
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "tamam-ponno-cart",
    }
  )
);