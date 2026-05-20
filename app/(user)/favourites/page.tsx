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
    src: "https://lh3.googleusercontent.com/aida/ADBb0uigSmQUnGDlUqRmKnSXd38WgNaUG9_mwgmUFF4sajg2-eJOjOTz5IhDOVoCZSv1nYmT89Xj2XkpjyOlrAX65XJHXMFNwc0J9n94rm50_evF4bNcz9jbect_mym9Icqryf484so55Xp2v9RKfejoQkZRCq3W-IkBuevlZ8DWdIoAso119zRCrkK0Vs04YOmqsBG4q3wGbLBzcnhCQRh8NOmp2SklDdAiQq1xrRWNfMu2upUuO7vDCA9PTMdrVJ9nGBgobVcCSpvv5B0",
    tags: ["Fine Art", "Cinematic"],
    isFavourited: true,
    profileHref: "/vendors/1",
  },
  {
    name: "Luminary Collective",
    rating: "5.0",
    reviews: "28",
    location: "Colombo",
    price: "LKR 70,000+",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUgJ9sLr9jFNeZCSkNFN6P38waor2Prp9sMlUfR7WKdJL6BeCx4SxNcrRX-eqX45C-80u3zZ97sdI2YdrTSGXmYWvdSJ_gtkEZ37EAg7WKv98GzLcWsyhczCgWW01SvDlFaGoycnU1OMeR11Hx2lxXqIppVo2sPTiG7BiURyUTgkrMh3JfLbmx_4pR0o2fdElYsHht9_DDzduZDpLPSdQicoN-I127HoXHKAjzNpIkMGHSDoOXbi7DSyctC-EgSI8vtYdP4jVnXZI4",
    tags: ["Documentary", "Film"],
    isFavourited: true,
    profileHref: "/vendors/2",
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
