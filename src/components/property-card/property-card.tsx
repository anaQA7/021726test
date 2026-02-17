"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PropertyImageCarousel } from "./property-image-carousel";
import { WishlistButton } from "./wishlist-button";
import { PropertyRating } from "./property-rating";
import { PropertyBadge, BadgeType } from "./property-badge";

export interface PropertyCardData {
  id: string;
  title: string;
  location: string;
  propertyType: string;
  images: string[];
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  badges?: BadgeType[];
  dateRange?: string;
  isSaved?: boolean;
}

interface PropertyCardProps {
  property: PropertyCardData;
  onCardClick?: (propertyId: string) => void;
  onWishlistToggle?: (propertyId: string, saved: boolean) => void;
  className?: string;
}

export function PropertyCard({ 
  property, 
  onCardClick,
  onWishlistToggle,
  className 
}: PropertyCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleCardClick = () => {
    onCardClick?.(property.id);
  };

  const handleWishlistToggle = (saved: boolean) => {
    onWishlistToggle?.(property.id, saved);
  };

  return (
    <div
      className={cn(
        "relative rounded-2xl bg-white overflow-hidden",
        "transition-all duration-300 ease-out cursor-pointer",
        "shadow-[0_2px_8px_rgba(0,0,0,0.08)]",
        isHovered && "shadow-[0_6px_20px_rgba(0,0,0,0.12)] -translate-y-1",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Image Carousel */}
      <div className="relative">
        <PropertyImageCarousel 
          images={property.images} 
          alt={property.title}
        />
        <WishlistButton
          propertyId={property.id}
          initialSaved={property.isSaved}
          onToggle={handleWishlistToggle}
        />
      </div>

      {/* Property Details */}
      <div className="p-3.5 space-y-1.5">
        {/* Location and Rating Row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[#222222] truncate">
              {property.location}
            </p>
          </div>
          <PropertyRating 
            rating={property.rating} 
            reviewCount={property.reviewCount}
          />
        </div>

        {/* Property Type */}
        <p className="text-sm text-[#717171] truncate">
          {property.propertyType}
        </p>

        {/* Date Range or Badges */}
        {property.dateRange && (
          <p className="text-sm text-[#717171]">
            {property.dateRange}
          </p>
        )}

        {property.badges && property.badges.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {property.badges.map((badge, index) => (
              <PropertyBadge key={index} type={badge} />
            ))}
          </div>
        )}

        {/* Title */}
        <h3 className="text-lg font-semibold text-[#222222] line-clamp-2 pt-0.5" style={{ fontFamily: "'Crimson Pro', serif" }}>
          {property.title}
        </h3>

        {/* Price */}
        <div className="flex items-baseline gap-1.5 pt-1">
          <span className="text-base font-semibold text-[#222222]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            ${property.pricePerNight}
          </span>
          <span className="text-sm text-[#717171]">
            / night
          </span>
        </div>
        <p className="text-xs text-[#717171]">
          Total before taxes
        </p>
      </div>

      {/* Subtle texture overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
