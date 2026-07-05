"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import type { Product } from "@/lib/types";

type HomeProductCarouselProps = {
  products: Product[];
  limitedProducts: Product[];
};

export function HomeProductCarousel({ products, limitedProducts }: HomeProductCarouselProps) {
  const slides = useMemo(() => products.slice(0, 5), [products]);
  const dailyProducts = useMemo(() => limitedProducts.slice(0, 3), [limitedProducts]);
  const [activeIndex, setActiveIndex] = useState(0);

  if (slides.length === 0) {
    return null;
  }

  const activeProduct = slides[activeIndex] ?? slides[0];

  const goToPrevious = () => {
    setActiveIndex((currentIndex) => (currentIndex === 0 ? slides.length - 1 : currentIndex - 1));
  };

  const goToNext = () => {
    setActiveIndex((currentIndex) => (currentIndex === slides.length - 1 ? 0 : currentIndex + 1));
  };

  return (
    <section className="border-b border-slate-200 bg-white">
      <div
        className={`container-page grid gap-4 py-5 ${
          dailyProducts.length > 0 ? "lg:grid-cols-[1fr_280px]" : ""
        }`}
      >
        <div className="relative min-h-[360px] overflow-hidden rounded-lg bg-ink text-white shadow-soft">
          <Image
            key={activeProduct.id}
            src={activeProduct.images[0]}
            alt={activeProduct.name}
            fill
            priority
            sizes="(min-width: 1024px) 860px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />

          <div className="relative flex min-h-[360px] max-w-2xl flex-col justify-between p-5 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-8 items-center gap-2 rounded-full bg-white px-3 text-xs font-bold text-brand-600">
                <Sparkles className="h-4 w-4" aria-hidden />
                今日主打
              </span>
              <span className="inline-flex h-8 items-center rounded-full bg-brand-600 px-3 text-xs font-bold text-white">
                {activeProduct.categoryName}
              </span>
            </div>

            <div>
              <p className="text-sm font-bold text-white/80">momo style 精選商品</p>
              <h2 className="mt-3 max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
                {activeProduct.name}
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-white/90 sm:text-base">
                {activeProduct.summary}
              </p>
              <Link
                href={`/products/${activeProduct.slug}`}
                className="mt-5 inline-flex h-11 items-center gap-2 rounded-md bg-brand-600 px-5 text-sm font-bold text-white transition hover:bg-brand-700"
              >
                立即查看
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>

          {slides.length > 1 ? (
            <>
              <button
                type="button"
                onClick={goToPrevious}
                className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-white"
                aria-label="上一張商品"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={goToNext}
                className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-white"
                aria-label="下一張商品"
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>

              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
                {slides.map((product, index) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition ${
                      index === activeIndex ? "w-8 bg-brand-600" : "w-2.5 bg-white/80 hover:bg-white"
                    }`}
                    aria-label={`切換至 ${product.name}`}
                    aria-pressed={index === activeIndex}
                  />
                ))}
              </div>
            </>
          ) : null}
        </div>

        {dailyProducts.length > 0 ? (
          <aside className="hidden rounded-lg border border-slate-200 bg-slate-50 p-3 lg:block">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-bold text-ink">今日限定</h2>
              <Link href="/products" className="text-xs font-bold text-brand-600 hover:text-brand-700">
                更多
              </Link>
            </div>
            <div className="space-y-3">
              {dailyProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group grid grid-cols-[82px_1fr] gap-3 rounded-md border border-slate-200 bg-white p-2 transition hover:border-brand-300 hover:shadow-sm"
                >
                  <div className="relative aspect-square overflow-hidden rounded-md bg-slate-100">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="82px"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-brand-600">{product.categoryName}</p>
                    <p className="mt-1 line-clamp-2 text-sm font-bold leading-5 text-ink">{product.name}</p>
                    <p className="mt-2 text-sm font-bold text-brand-700">
                      NT$ {product.price.toLocaleString("zh-TW")}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
