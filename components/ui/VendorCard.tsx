"use client";

import React from "react";
import Link from "next/link";

export interface VendorCardData {
  /** Vendor/studio display name */
  name: string;
  /** Star rating (e.g. "4.9") */
  rating: string;
  /** Number of reviews (e.g. "124") */
  reviews: string;
  /** Location text (e.g. "Colombo") */
  location: string;
  /** Starting price (e.g. "LKR 75,000+") */
  price: string;
  /** Cover/portfolio image URL */
  src: string;
<<<<<<< HEAD
  /** Circular logo/avatar image URL (optional) */
  logo?: string;
=======
  /** Category of the vendor (e.g. "Photographer", "DJ Artist") */
  category: string;
>>>>>>> frontend
  /** Style tags (e.g. ["Fine Art", "Cinematic"]) */
  tags?: string[];
  /** Whether the vendor is favourited */
  isFavourited?: boolean;
  /** Badge text (e.g. "Featured") */
  badge?: string;
  /** Link to vendor profile page */
  profileHref?: string;
}

interface VendorCardProps {
  vendor: VendorCardData;
  /** Called when the favourite button is clicked */
  onFavouriteToggle?: (vendor: VendorCardData) => void;
}

const DEFAULT_LOGO =
  "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80";

export default function VendorCard({ vendor, onFavouriteToggle }: VendorCardProps) {
  const {
    name,
    rating,
    reviews,
    location,
    price,
    src,
<<<<<<< HEAD
    logo = DEFAULT_LOGO,
=======
    category,
>>>>>>> frontend
    tags,
    isFavourited = false,
    badge,
    profileHref = "#",
  } = vendor;

  return (
    <div className="bg-white rounded-xl soft-shadow flex flex-col transition-all duration-500 hover:-translate-y-1 h-full">
      {/* Cover Image Container */}
      <div className="relative">
        {/* Image with zoom effect */}
        <div className="aspect-[4/3] overflow-hidden rounded-t-xl">
          <img
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            alt={name}
            src={src}
          />
        </div>

<<<<<<< HEAD
        {/* Studio Logo */}
        <div className="absolute z-40 bottom-0 left-4 translate-y-1/2 w-16 h-16 rounded-xl border-4 border-white overflow-hidden bg-white soft-shadow">
          <img alt={`${name} Logo`} className="w-full h-full object-cover" src={logo} />
=======
        {/* Category Icon */}
        <div className="absolute z-40 bottom-0 left-4 translate-y-1/2 w-14 h-14 rounded-xl border-4 border-white overflow-hidden bg-white shadow-sm flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-3xl">
            {(() => {
              const lowerCategory = category.toLowerCase();
              if (lowerCategory.includes("photographer")) return "photo_camera";
              if (lowerCategory.includes("makeup") || lowerCategory.includes("bridal")) return "brush";
              if (lowerCategory.includes("dj") || lowerCategory.includes("music") || lowerCategory.includes("beat")) return "music_note";
              if (lowerCategory.includes("decor") || lowerCategory.includes("floral")) return "celebration";
              if (lowerCategory.includes("venue") || lowerCategory.includes("location") || lowerCategory.includes("event")) return "location_on";
              if (lowerCategory.includes("planner")) return "event";
              return "storefront";
            })()}
          </span>
>>>>>>> frontend
        </div>

        {/* Favourite Button */}
        <button
          onClick={() => onFavouriteToggle?.(vendor)}
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center soft-shadow text-on-surface-variant hover:text-primary transition-colors"
        >
          <span
            className="material-symbols-outlined text-lg"
            style={isFavourited ? { fontVariationSettings: "'FILL' 1", color: "var(--color-primary)" } : undefined}
          >
            favorite
          </span>
        </button>

        {/* Optional Badge */}
        {badge && (
          <div className="absolute top-3 left-3 bg-surface/90 px-3 py-1 backdrop-blur-sm rounded-full">
            <span className="font-label-sm text-[10px] uppercase tracking-widest text-primary">{badge}</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="relative z-10 px-4 pt-10 pb-6 flex flex-col flex-grow text-center bg-white rounded-b-xl">
        <h4 className="font-headline-md text-headline-md mb-2">{name}</h4>

        {/* Rating */}
        <div className="flex items-center justify-center gap-1 mb-2">
          <span
            className="material-symbols-outlined text-sm text-yellow-500"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            star
          </span>
          <span className="font-bold">{rating}</span>
          <span className="text-on-surface-variant text-sm">({reviews})</span>
        </div>

        {/* Location */}
        <div className="flex items-center justify-center gap-1 mb-4 text-on-surface-variant">
          <span className="material-symbols-outlined text-sm">location_on</span>
          <span className="text-sm font-medium">{location}</span>
        </div>

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Price */}
        <p className="font-bold text-primary mb-6">{price}</p>

        {/* View Profile Button */}
        <Link
          href={profileHref}
          className="w-full bg-tertiary-container text-on-tertiary-container py-3 rounded-lg font-label-sm text-label-sm hover:opacity-90 transition-opacity mt-auto block text-center"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
}



