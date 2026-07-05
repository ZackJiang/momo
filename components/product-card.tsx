import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";
import { RatingStars } from "@/components/rating-stars";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="space-y-3 p-4">
        <div>
          <p className="text-xs font-semibold text-brand-600">{product.categoryName}</p>
          <h3 className="mt-1 line-clamp-2 min-h-[48px] text-base font-bold leading-6 text-ink">
            {product.name}
          </h3>
        </div>
        <p className="line-clamp-2 min-h-[44px] text-sm leading-6 text-slate-600">{product.summary}</p>
        <div className="flex items-center justify-between gap-3">
          <p className="text-lg font-bold text-brand-600">{formatPrice(product.price)}</p>
          <div className="flex items-center gap-1 text-sm text-slate-500">
            <RatingStars rating={product.rating} compact />
            <span>{product.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
