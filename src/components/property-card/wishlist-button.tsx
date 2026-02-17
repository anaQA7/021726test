"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface WishlistButtonProps {
  propertyId: string;
  initialSaved?: boolean;
  onToggle?: (saved: boolean) => void;
}

export function WishlistButton({ 
  propertyId, 
  initialSaved = false,
  onToggle 
}: WishlistButtonProps) {
  const [isSaved, setIsSaved] = useState(initialSaved);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    
    setIsAnimating(true);
    setIsSaved(!isSaved);
    onToggle?.(!isSaved);

    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <button
      onClick={handleToggle}
      className={cn(
        "absolute top-3 right-3 z-20",
        "bg-white/90 hover:bg-white rounded-full p-2",
        "shadow-sm hover:shadow-md transition-all duration-200",
        "hover:scale-105"
      )}
      aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart
        className={cn(
          "w-5 h-5 transition-all duration-200",
          isSaved ? "fill-[#FF385C] stroke-[#FF385C]" : "fill-none stroke-[#222222]",
          isAnimating && "scale-[1.15]"
        )}
      />
    </button>
  );
}
