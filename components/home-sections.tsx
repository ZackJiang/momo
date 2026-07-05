import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  Clock3,
  CreditCard,
  Heart,
  PackageSearch,
  ShoppingCart,
  UserRound
} from "lucide-react";
import type { Category, Product, PromoBanner, QuickLink } from "@/lib/types";
import { ProductCard } from "@/components/product-card";

type HomeCategorySidebarProps = {
  categories: Category[];
};

const quickLinkIcons = {
  member: UserRound,
  orders: PackageSearch,
  tracking: Heart,
  coupons: BadgePercent,
  cart: ShoppingCart,
  checkout: CreditCard
};

export function HomeCategoryRail({ categories }: HomeCategorySidebarProps) {
  return (
    <section className="border-b border-slate-100 bg-white">
      <div className="container-page flex items-center gap-3 py-3">
        <Link
          href="/products"
          className="grid h-11 shrink-0 place-items-center rounded-md bg-brand-600 px-4 text-sm font-bold text-white shadow-sm hover:bg-brand-700"
        >
          全部分類
        </Link>
        <nav className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1" aria-label="首頁商品分類">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products?category=${category.slug}`}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
          >
            <span>{category.name}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        ))}
        </nav>
      </div>
    </section>
  );
}

type PromoBannerProps = {
  banner: PromoBanner;
  compact?: boolean;
};

export function PromoBannerCard({ banner, compact = false }: PromoBannerProps) {
  return (
    <Link
      href={banner.href}
      className={`group relative block overflow-hidden rounded-lg bg-ink text-white shadow-soft ${
        compact ? "min-h-[180px]" : "min-h-[320px]"
      }`}
    >
      <Image
        src={banner.image}
        alt={banner.title}
        fill
        priority
        sizes="(min-width: 1024px) 620px, 100vw"
        className="object-cover opacity-80 transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/5" />
      <div
        className={`relative flex max-w-xl flex-col justify-between p-6 ${
          compact ? "min-h-[180px]" : "min-h-[320px] sm:p-8"
        }`}
      >
        <span className="w-fit rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand-600">
          {banner.accent}
        </span>
        <div className="space-y-4">
          <div>
            <h2 className={`${compact ? "text-2xl" : "text-3xl sm:text-4xl"} font-bold leading-tight`}>
              {banner.title}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/90 sm:text-base">{banner.subtitle}</p>
          </div>
          <span className="inline-flex h-10 items-center gap-2 rounded-md bg-brand-600 px-4 text-sm font-bold text-white transition group-hover:bg-brand-700">
            {banner.cta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

type HomeQuickPanelProps = {
  quickLinks: QuickLink[];
};

export function HomeQuickPanel({ quickLinks }: HomeQuickPanelProps) {
  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="rounded-md bg-brand-50 p-4">
        <p className="text-xs font-semibold text-brand-700">歡迎來逛逛</p>
        <h2 className="mt-1 text-lg font-bold text-ink">會員與購物捷徑</h2>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {quickLinks.map((quickLink) => {
          const Icon = quickLinkIcons[quickLink.id as keyof typeof quickLinkIcons] ?? ArrowRight;

          return (
            <Link
              key={quickLink.id}
              href={quickLink.href}
              className="rounded-md border border-slate-200 p-3 transition hover:border-brand-300 hover:bg-brand-50"
            >
              <Icon className="h-5 w-5 text-brand-600" aria-hidden />
              <p className="mt-2 text-sm font-bold text-ink">{quickLink.label}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">{quickLink.description}</p>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}

type HotSearchLinksProps = {
  hotSearches: string[];
};

export function HotSearchLinks({ hotSearches }: HotSearchLinksProps) {
  return (
    <section className="container-page flex flex-wrap items-center gap-2 py-4">
      <span className="text-sm font-bold text-ink">猜你想搜</span>
      {hotSearches.map((keyword) => (
        <Link
          key={keyword}
          href={`/products?q=${encodeURIComponent(keyword)}`}
          className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:border-brand-300 hover:text-brand-600"
        >
          {keyword}
        </Link>
      ))}
    </section>
  );
}

type ProductSectionProps = {
  title: string;
  description: string;
  products: Product[];
  href?: string;
};

export function ProductSection({ title, description, products, href = "/products" }: ProductSectionProps) {
  return (
    <section className="container-page py-6">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Clock3 className="h-5 w-5 text-brand-600" aria-hidden />
            <h2 className="text-2xl font-bold text-ink">{title}</h2>
          </div>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
        </div>
        <Link
          href={href}
          className="hidden items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 sm:inline-flex"
        >
          查看更多
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={`${title}-${product.id}`} product={product} />
        ))}
      </div>
    </section>
  );
}
