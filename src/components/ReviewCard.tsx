import RatingStars from "./RatingStars";
import { Review } from "@/types/casino";

interface ReviewCardProps {
  review: Review;
}

function getInitials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="rounded-xl border border-gray-800 p-4" style={{ backgroundColor: "#0d1628" }}>
      <div className="flex items-start gap-3 mb-3">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style={{ backgroundColor: "rgba(212,175,55,0.2)", color: "#d4af37" }}>
          {getInitials(review.reviewerName)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between flex-wrap gap-1">
            <span className="font-semibold text-white text-sm">{review.reviewerName}</span>
            <span className="text-gray-500 text-xs">{formatDate(review.date)}</span>
          </div>
          <RatingStars rating={review.rating} size="sm" />
        </div>
      </div>
      <p className="text-gray-300 text-sm leading-relaxed">{review.text}</p>
    </div>
  );
}
