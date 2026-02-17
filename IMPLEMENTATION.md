# Airbnb Property Discovery - Implementation Guide

## Overview
A premium Airbnb-style property listing card component built with Next.js 14, TypeScript, and Tailwind CSS. This implementation follows the "Modern Editorial with Soft UI Touches" design archetype.

## Features Implemented

### ✅ Property Card Component
- **Image Carousel**: Multi-image gallery with smooth navigation and position indicators
- **Wishlist Toggle**: Heart icon with scale animation (1.15x on click)
- **Hover Effects**: Card lift (4-6px) with shadow expansion
- **Image Zoom**: Subtle scale-up on image hover
- **Rating Display**: Star rating with review count
- **Badges**: Superhost, Popular, and Verified indicators
- **Pricing**: Clear price per night with total disclaimer

### ✅ Typography (Google Fonts)
- **Crimson Pro**: Property titles and headings (serif, editorial feel)
- **Manrope**: Body text, location, metadata (modern sans-serif)
- **Space Grotesk**: Pricing (geometric sans with personality)

### ✅ Color Palette
- Background: `#FAFAF9` (warm off-white)
- Text Primary: `#222222` (deep charcoal)
- Text Secondary: `#717171` (warm gray)
- Accent: `#FF385C` (Airbnb coral-pink)

### ✅ Visual Effects
- Card shadow: `0 2px 8px rgba(0,0,0,0.08)` → `0 6px 20px rgba(0,0,0,0.12)` on hover
- Border radius: 12px images, 16px card
- Transitions: 200-300ms with custom easing curve
- Subtle noise texture overlay (opacity: 0.02)

### ✅ Interactions
- Click anywhere on card to navigate (console log for demo)
- Left/right arrows for image navigation
- Position dots for direct image access
- Wishlist heart with fill animation
- Smooth hover states throughout

## Component Architecture

```
src/components/property-card/
├── index.ts                      # Barrel export
├── property-card.tsx             # Main card component
├── property-image-carousel.tsx   # Image carousel with navigation
├── wishlist-button.tsx           # Animated wishlist toggle
├── property-rating.tsx           # Star rating display
└── property-badge.tsx            # Badge indicators
```

## Usage Example

```tsx
import { PropertyCard, PropertyCardData } from "@/components/property-card";

const property: PropertyCardData = {
  id: "1",
  title: "Stunning Beachfront Villa",
  location: "Malibu, California",
  propertyType: "Entire villa · 4 bedrooms",
  images: [
    "https://images.unsplash.com/photo-1...",
    // ... more images
  ],
  rating: 4.95,
  reviewCount: 128,
  pricePerNight: 850,
  badges: ["superhost"],
  dateRange: "Apr 15 - 22",
  isSaved: false,
};

<PropertyCard
  property={property}
  onCardClick={(id) => router.push(`/property/${id}`)}
  onWishlistToggle={(id, saved) => updateWishlist(id, saved)}
/>
```

## Responsive Grid

The main page implements a responsive grid:
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns
- Large Desktop: 4 columns

## Type Safety

All components are fully typed with TypeScript:
- `PropertyCardData`: Main property interface
- `BadgeType`: Union type for badge variants
- Props interfaces for all components

## Performance Considerations

- Client-side rendering only where needed (`"use client"` directive)
- Optimized image transitions (opacity-based)
- Event bubbling prevention on carousel controls
- Memoized callbacks for carousel navigation

## Customization

The design is highly customizable through:
- Tailwind CSS utility classes
- Custom CSS properties
- Component props (className passthrough)
- Badge system (easily extendable)

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox support required
- Smooth transitions and transforms

## Future Enhancements

Potential additions:
- Swipe gestures for mobile
- Image lazy loading
- Skeleton loading states
- Accessibility improvements (ARIA labels, keyboard navigation)
- Backend integration for wishlist persistence
- Property detail page routing
