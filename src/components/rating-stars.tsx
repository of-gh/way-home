import { Star } from "lucide-react";

interface RatingStarsProps {
  rating?: number;
  size?: number;
  className?: string;
}

export function RatingStars({
  rating = 5,
  size = 20,
  className,
}: RatingStarsProps) {
  return (
    <div className={`flex gap-1 ${className ?? ""}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-${size} h-${size} fill-yellow-400 stroke-yellow-400 ${
            i <= rating ? "fill-current" : "fill-transparent"
          }`}
        />
      ))}
    </div>
  );
}
