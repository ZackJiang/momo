import { Star } from "lucide-react";

type RatingStarsProps = {
  rating: number;
  compact?: boolean;
};

export function RatingStars({ rating, compact = false }: RatingStarsProps) {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1);

  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating.toFixed(1)} 顆星`}>
      {stars.map((star) => (
        <Star
          key={star}
          className={`${compact ? "h-3.5 w-3.5" : "h-4 w-4"} ${
            star <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-slate-300"
          }`}
          aria-hidden
        />
      ))}
    </span>
  );
}
