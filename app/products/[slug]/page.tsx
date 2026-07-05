import { notFound } from "next/navigation";
import { ProductFeatures } from "@/components/product-features";
import { ProductImageGallery } from "@/components/product-image-gallery";
import { ProductReviews } from "@/components/product-reviews";
import { ProductViewTracker } from "@/components/product-view-tracker";
import { RatingStars } from "@/components/rating-stars";
import { getProductBySlug, products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";

type ProductDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductDetailPageProps) {
  const product = getProductBySlug(params.slug);

  return {
    title: product ? `${product.name} | Momo Commerce` : "找不到商品"
  };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="container-page py-8">
      <ProductViewTracker product={product} />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,560px)_1fr]">
        <ProductImageGallery images={product.images} name={product.name} />
        <section className="space-y-6">
          <div>
            <p className="text-sm font-semibold text-brand-600">{product.categoryName}</p>
            <h1 className="mt-2 text-3xl font-bold leading-tight text-ink">{product.name}</h1>
            <p className="mt-3 text-slate-600">{product.summary}</p>
          </div>

          <div className="flex flex-wrap items-end gap-4">
            <p className="text-3xl font-bold text-brand-600">{formatPrice(product.price)}</p>
            <div className="mb-1 flex items-center gap-2">
              <RatingStars rating={product.rating} />
              <span className="text-sm text-slate-500">
                {product.rating.toFixed(1)} / {product.reviewCount} 則評價
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="h-11 rounded-md bg-brand-600 px-6 font-semibold text-white transition hover:bg-brand-700">
              加入購物車
            </button>
            <button className="h-11 rounded-md border border-slate-300 bg-white px-6 font-semibold text-ink transition hover:border-brand-500 hover:text-brand-600">
              收藏商品
            </button>
          </div>

          <ProductFeatures features={product.features} />
        </section>
      </div>

      <ProductReviews rating={product.rating} reviewCount={product.reviewCount} reviews={product.reviews} />
    </main>
  );
}
