"use client";

interface RatingStarsProps {
  rating: number;
  maxStars?: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onRate?: (rating: number) => void;
}

export default function RatingStars({
  rating,
  maxStars = 5,
  size = "md",
  interactive = false,
  onRate,
}: RatingStarsProps) {
  const sizes = { sm: "text-sm", md: "text-lg", lg: "text-2xl" };

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: maxStars }, (_, i) => {
        const filled = i + 1 <= Math.floor(rating);
        const partial = !filled && i < rating;
        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onRate?.(i + 1)}
            className={`${sizes[size]} ${interactive ? "cursor-pointer hover:scale-110 transition-transform" : "cursor-default"} ${filled ? "text-yellow-400" : partial ? "text-yellow-300" : "text-gray-600"}`}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}
