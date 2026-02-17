"use client";

import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PropertyImageCarouselProps {
  images: string[];
  alt: string;
}

export function PropertyImageCarousel({ images, alt }: PropertyImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const goToPrevious = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  }, [images.length]);

  const goToNext = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  }, [images.length]);

  return (
    <div 
      className="relative w-full aspect-[4/3] overflow-hidden rounded-xl group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Display */}
      <div className="relative w-full h-full">
        {images.map((image, index) => (
          <div
            key={index}
            className={cn(
              "absolute inset-0 transition-opacity duration-300 ease-in-out",
              index === currentIndex ? "opacity-100" : "opacity-0"
            )}
          >
            <img
              src={image}
              alt={`${alt} - Image ${index + 1}`}
              className={cn(
                "w-full h-full object-cover transition-transform duration-300 ease-in-out",
                isHovered && "scale-105"
              )}
            />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className={cn(
              "absolute left-3 top-1/2 -translate-y-1/2 z-10",
              "bg-white/90 hover:bg-white rounded-full p-1.5",
              "shadow-md transition-all duration-200",
              "opacity-0 group-hover:opacity-100",
              "hover:scale-110"
            )}
            aria-label="Previous image"
          >
            <ChevronLeft className="w-3.5 h-3.5 text-[#222222]" />
          </button>
          <button
            onClick={goToNext}
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2 z-10",
              "bg-white/90 hover:bg-white rounded-full p-1.5",
              "shadow-md transition-all duration-200",
              "opacity-0 group-hover:opacity-100",
              "hover:scale-110"
            )}
            aria-label="Next image"
          >
            <ChevronRight className="w-3.5 h-3.5 text-[#222222]" />
          </button>
        </>
      )}

      {/* Position Dots */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(index);
              }}
              className={cn(
                "w-1.5 h-1.5 rounded-full transition-all duration-200",
                index === currentIndex
                  ? "bg-white w-2"
                  : "bg-white/60 hover:bg-white/80"
              )}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
