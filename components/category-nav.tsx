import Link from "next/link";
import type { Category } from "@/lib/types";

type CategoryNavProps = {
  categories: Category[];
  activeCategory?: string;
};

export function CategoryNav({ categories, activeCategory }: CategoryNavProps) {
  return (
    <nav className="flex gap-2 overflow-x-auto pb-1" aria-label="商品類別">
      <Link
        href="/products"
        className={`shrink-0 rounded-md border px-4 py-2 text-sm font-semibold transition ${
          !activeCategory
            ? "border-brand-600 bg-brand-600 text-white"
            : "border-slate-300 bg-white text-slate-700 hover:border-brand-500 hover:text-brand-600"
        }`}
      >
        全部
      </Link>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/products?category=${category.slug}`}
          className={`shrink-0 rounded-md border px-4 py-2 text-sm font-semibold transition ${
            activeCategory === category.slug
              ? "border-brand-600 bg-brand-600 text-white"
              : "border-slate-300 bg-white text-slate-700 hover:border-brand-500 hover:text-brand-600"
          }`}
        >
          {category.name}
        </Link>
      ))}
    </nav>
  );
}
