import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { CategoryNav } from "@/components/category-nav";
import { ProductGrid } from "@/components/product-grid";
import { SearchBar } from "@/components/search-bar";
import { categories, products } from "@/lib/mock-data";

const featuredProducts = products.filter((product) => product.featured);

export default function HomePage() {
  return (
    <main>
      <section className="border-b border-slate-200 bg-white">
        <div className="container-page grid gap-8 py-8 lg:grid-cols-[1fr_380px] lg:items-center lg:py-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
              <Sparkles className="h-4 w-4" aria-hidden />
              今日精選好物
            </div>
            <div className="max-w-3xl space-y-4">
              <h1 className="text-4xl font-bold leading-tight text-ink sm:text-5xl">
                找到剛剛好的生活選物
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                從 3C、居家、穿搭到美妝，以清楚分類與即時搜尋快速瀏覽商品。
              </p>
            </div>
            <SearchBar size="large" />
            <CategoryNav categories={categories} />
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 shadow-soft">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-white">
              <Image
                src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=900&q=80"
                alt="線上購物商品展示"
                fill
                sizes="(min-width: 1024px) 380px, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-ink">精選商品</h2>
            <p className="mt-1 text-sm text-slate-600">熱門、評價高、適合快速瀏覽的商品。</p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            查看全部
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>
    </main>
  );
}
