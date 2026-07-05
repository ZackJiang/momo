import type { Review } from "@/lib/types";
import { RatingStars } from "@/components/rating-stars";

type ProductReviewsProps = {
  rating: number;
  reviewCount: number;
  reviews: Review[];
};

export function ProductReviews({ rating, reviewCount, reviews }: ProductReviewsProps) {
  return (
    <section className="mt-10 rounded-lg border border-slate-200 bg-white p-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-ink">商品評價</h2>
          <p className="mt-1 text-sm text-slate-600">來自已購買會員的使用回饋。</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-ink">{rating.toFixed(1)}</span>
          <div>
            <RatingStars rating={rating} />
            <p className="mt-1 text-sm text-slate-500">{reviewCount} 則評價</p>
          </div>
        </div>
      </div>

      <div className="divide-y divide-slate-200">
        {reviews.map((review) => (
          <article key={review.id} className="py-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold text-ink">{review.author}</h3>
                <p className="text-xs text-slate-500">{review.createdAt}</p>
              </div>
              <RatingStars rating={review.rating} compact />
            </div>
            <p className="mt-3 leading-7 text-slate-700">{review.content}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
