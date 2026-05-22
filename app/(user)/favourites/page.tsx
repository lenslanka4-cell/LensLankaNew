"use client";

import React from "react";
import VendorCard, { type VendorCardData } from "@/components/ui/VendorCard";

const favouritesData: VendorCardData[] = [
  {
    name: "Aura Studios",
    rating: "4.9",
    reviews: "42",
    location: "Galle",
    price: "LKR 85,000+",
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80",
    tags: ["Fine Art", "Cinematic"],
    isFavourited: true,
    profileHref: "/vendors/1",
<<<<<<< HEAD
=======
    category: "Photographer"
>>>>>>> frontend
  },
  {
    name: "Luminary Collective",
    rating: "5.0",
    reviews: "28",
    location: "Colombo",
    price: "LKR 70,000+",
    src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80",
    tags: ["Documentary", "Film"],
    isFavourited: true,
    profileHref: "/vendors/2",
<<<<<<< HEAD
=======
    category: "Photographer"
>>>>>>> frontend
  },
];

export default function FavouritesPage() {
  return (
    <>
      <header className="mb-8 mt-6 md:mt-12 ">
        {/* <h2 className="font-headline-xl text-headline-xl text-primary mb-2 leading-tight">My Favourites</h2>
        <p className="text-secondary font-body-md text-sm md:text-body-lg">The vendors you&apos;ve saved for your special day.</p> */}
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-8">
        {favouritesData.map((vendor, i) => (
          <VendorCard key={i} vendor={vendor} />
        ))}
      </div>
    </>
  );
}
