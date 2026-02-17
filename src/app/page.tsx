"use client";

import { PropertyCard, PropertyCardData } from "@/components/property-card";

// Sample property data
const sampleProperties: PropertyCardData[] = [
  {
    id: "1",
    title: "Stunning Beachfront Villa with Panoramic Ocean Views",
    location: "Malibu, California",
    propertyType: "Entire villa · 4 bedrooms",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    ],
    rating: 4.95,
    reviewCount: 128,
    pricePerNight: 850,
    badges: ["superhost"],
    dateRange: "Apr 15 - 22",
    isSaved: false,
  },
  {
    id: "2",
    title: "Cozy Mountain Cabin with Hot Tub and Fireplace",
    location: "Aspen, Colorado",
    propertyType: "Entire cabin · 2 bedrooms",
    images: [
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&q=80",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80",
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&q=80",
    ],
    rating: 4.88,
    reviewCount: 94,
    pricePerNight: 425,
    badges: ["popular"],
    isSaved: true,
  },
  {
    id: "3",
    title: "Modern Loft in Downtown Arts District",
    location: "Los Angeles, California",
    propertyType: "Entire loft · 1 bedroom",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      "https://images.unsplash.com/photo-1502672260066-6bc35f0a1979?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    ],
    rating: 4.92,
    reviewCount: 167,
    pricePerNight: 275,
    dateRange: "May 1 - 7",
    isSaved: false,
  },
  {
    id: "4",
    title: "Charming Countryside Cottage with Private Garden",
    location: "Cotswolds, England",
    propertyType: "Entire cottage · 3 bedrooms",
    images: [
      "https://images.unsplash.com/photo-1505916349660-8d91a99c3e23?w=800&q=80",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80",
      "https://images.unsplash.com/photo-1533759413974-9e15f3b745ac?w=800&q=80",
    ],
    rating: 4.89,
    reviewCount: 76,
    pricePerNight: 320,
    badges: ["superhost"],
    isSaved: false,
  },
  {
    id: "5",
    title: "Luxury Penthouse with Rooftop Terrace",
    location: "Miami Beach, Florida",
    propertyType: "Entire condo · 3 bedrooms",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&q=80",
    ],
    rating: 4.97,
    reviewCount: 203,
    pricePerNight: 650,
    badges: ["superhost", "popular"],
    dateRange: "Jun 10 - 17",
    isSaved: true,
  },
  {
    id: "6",
    title: "Secluded Treehouse Retreat in Redwood Forest",
    location: "Big Sur, California",
    propertyType: "Entire treehouse · 1 bedroom",
    images: [
      "https://images.unsplash.com/photo-1501685015418-fde06aa6e1fc?w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    ],
    rating: 4.91,
    reviewCount: 142,
    pricePerNight: 385,
    badges: ["popular"],
    isSaved: false,
  },
];

export default function Page() {
  const handleCardClick = (propertyId: string) => {
    console.log("Navigating to property:", propertyId);
    // In a real app, this would navigate to the property detail page
  };

  const handleWishlistToggle = (propertyId: string, saved: boolean) => {
    console.log(`Property ${propertyId} ${saved ? "added to" : "removed from"} wishlist`);
    // In a real app, this would update the user's wishlist in the backend
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#EBEBEB] shadow-sm">
        <div className="max-w-[1760px] mx-auto px-6 lg:px-12 py-5">
          <div className="flex items-center justify-between">
            <h1 
              className="text-2xl font-bold text-[#FF385C]"
              style={{ fontFamily: "'Crimson Pro', serif" }}
            >
              airbnb
            </h1>
            <div className="flex items-center gap-4">
              <p className="text-sm text-[#717171]">
                Discover unique stays
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1760px] mx-auto px-6 lg:px-12 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h2 
            className="text-3xl font-bold text-[#222222] mb-2"
            style={{ fontFamily: "'Crimson Pro', serif" }}
          >
            Featured Stays
          </h2>
          <p className="text-base text-[#717171]">
            Handpicked properties perfect for your next adventure
          </p>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {sampleProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onCardClick={handleCardClick}
              onWishlistToggle={handleWishlistToggle}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-[#EBEBEB] bg-white">
        <div className="max-w-[1760px] mx-auto px-6 lg:px-12 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#717171]">
              © 2024 Airbnb Property Discovery
            </p>
            <div className="flex items-center gap-6 text-sm text-[#717171]">
              <a href="#" className="hover:text-[#222222] transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-[#222222] transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-[#222222] transition-colors">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
