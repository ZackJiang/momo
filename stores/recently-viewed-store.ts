"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, ViewedProduct } from "@/lib/types";

const MAX_VIEWED_PRODUCTS = 5;

type RecentlyViewedState = {
  items: ViewedProduct[];
  addViewedProduct: (product: Product) => void;
  clearViewedProducts: () => void;
};

function toViewedProduct(product: Product): ViewedProduct {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    image: product.images[0]
  };
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      items: [],
      addViewedProduct: (product) =>
        set((state) => {
          const viewedProduct = toViewedProduct(product);
          const withoutCurrent = state.items.filter((item) => item.id !== viewedProduct.id);

          return {
            items: [viewedProduct, ...withoutCurrent].slice(0, MAX_VIEWED_PRODUCTS)
          };
        }),
      clearViewedProducts: () => set({ items: [] })
    }),
    {
      name: "momo-recently-viewed"
    }
  )
);
