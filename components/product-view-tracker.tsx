"use client";

import { useEffect } from "react";
import type { Product } from "@/lib/types";
import { useRecentlyViewedStore } from "@/stores/recently-viewed-store";

type ProductViewTrackerProps = {
  product: Product;
};

export function ProductViewTracker({ product }: ProductViewTrackerProps) {
  const addViewedProduct = useRecentlyViewedStore((state) => state.addViewedProduct);

  useEffect(() => {
    addViewedProduct(product);
  }, [addViewedProduct, product]);

  return null;
}
