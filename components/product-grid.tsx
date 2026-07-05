import Link from "next/link";
import { SearchX } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/product-card";

type ProductGridProps = {
  products: Product[];
  emptyQuery?: string;
};

export function ProductGrid({ products, emptyQuery }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
        <SearchX className="mx-auto h-10 w-10 text-slate-400" aria-hidden />
        <h2 className="mt-4 text-xl font-bold text-ink">找不到符合條件的商品</h2>
        <p className="mt-2 text-slate-600">
          {emptyQuery ? `目前沒有符合「${emptyQuery}」的商品。` : "目前沒有符合此分類的商品。"}
        </p>
        <Link
          href="/products"
          className="mt-5 inline-flex h-10 items-center rounded-md bg-brand-600 px-5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          返回全部商品
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
