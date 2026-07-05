"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, CreditCard, History, ShoppingCart, X } from "lucide-react";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { useRecentlyViewedStore } from "@/stores/recently-viewed-store";

export function FloatingSideToolbar() {
  const [isMounted, setIsMounted] = useState(false);
  const items = useRecentlyViewedStore((state) => state.items);
  const clearViewedProducts = useRecentlyViewedStore((state) => state.clearViewedProducts);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isMounted) {
    return null;
  }

  return (
    <aside
      className="fixed right-3 top-1/2 z-30 hidden w-[86px] -translate-y-1/2 overflow-hidden rounded-md border border-slate-200 bg-white text-center shadow-soft lg:block"
      aria-label="右側快捷工具列"
    >
      <div className="border-b border-slate-100 bg-brand-600 px-2 py-3 text-xs font-bold leading-5 text-white">
        <History className="mx-auto mb-1 h-4 w-4" aria-hidden />
        瀏覽記錄
      </div>

      <div className="space-y-2 px-2 py-2">
        {items.length > 0 ? (
          <>
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={clearViewedProducts}
                className="grid h-5 w-5 place-items-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-brand-600"
                aria-label="清除瀏覽記錄"
                title="清除瀏覽記錄"
              >
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
            <div className="space-y-2">
              {items.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="group block rounded-md border border-slate-100 bg-slate-50 p-1 transition hover:border-brand-200 hover:bg-brand-50"
                  title={item.name}
                >
                  <span className="relative block aspect-square overflow-hidden rounded bg-white">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="72px"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="mt-1 block truncate text-[11px] font-semibold text-brand-600">
                    {formatPrice(item.price)}
                  </span>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <p className="px-1 py-4 text-xs leading-5 text-slate-400">尚無記錄</p>
        )}
      </div>

      <div className="border-t border-slate-100">
        <Link
          href="/cart"
          className="flex flex-col items-center gap-1 border-b border-slate-100 px-2 py-3 text-xs font-semibold text-slate-600 transition hover:bg-brand-50 hover:text-brand-600"
          title="購物車"
        >
          <ShoppingCart className="h-4 w-4" aria-hidden />
          購物車
        </Link>
        <Link
          href="/cart"
          className="flex flex-col items-center gap-1 border-b border-slate-100 px-2 py-3 text-xs font-semibold text-slate-600 transition hover:bg-brand-50 hover:text-brand-600"
          title="結帳"
        >
          <CreditCard className="h-4 w-4" aria-hidden />
          結帳
        </Link>
        <button
          type="button"
          onClick={scrollToTop}
          className="flex w-full flex-col items-center gap-1 px-2 py-3 text-xs font-semibold text-slate-600 transition hover:bg-brand-50 hover:text-brand-600"
          title="回到頁首"
        >
          <ArrowUp className="h-4 w-4" aria-hidden />
          TOP
        </button>
      </div>
    </aside>
  );
}
