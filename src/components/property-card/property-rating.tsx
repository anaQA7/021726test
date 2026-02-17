import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface PropertyRatingProps {
  rating: number;
  reviewCount: number;
  className?: string;
}

export function PropertyRating({ rating, reviewCount, className }: PropertyRatingProps) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <Star className="w-3.5 h-3.5 fill-[#222222] stroke-[#222222]" />
      <span className="text-sm font-medium text-[#222222]">
        {rating.toFixed(2)}
      </span>
      <span className="text-sm text-[#717171]">
        ({reviewCount})
      </span>
    </div>
  );
}
