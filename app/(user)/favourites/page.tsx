"use client";

import React, { useEffect, useState } from "react";
import VendorCard from "@/components/ui/VendorCard";
import { useAuth } from "@/context/AuthContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

// Favourite vendor shape (plain JS). VendorCard itself only reads the
// documented public fields — we also keep the vendor's Mongo _id here.
interface FavouriteVendor {
  _id: string;
  name: string;
  rating: string;
  reviews: string;
  location: string;
  price: string;
  src: string;
  tags: string[];
  isFavourited: boolean;
  profileHref: string;
  category: string;
}

export default function FavouritesPage() {
  const { user, token } = useAuth();

  const [favourites, setFavourites] = useState<FavouriteVendor[]>([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const userId = user?.id;
    if (!userId || !token) return;

    async function loadFavourites() {
      setStatus("loading");
      setError(null);
      try {
        const res = await fetch(`${API_URL}/api/users/${userId}/favourites`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.message ?? "Failed to load favourites.");
        }

        const data = await res.json();
        // Expecting: [{ _id, studioName, rating, reviewCount, location, priceFrom, profilePictureUrl, specialties, vendorCategory }, ...]
        interface FavouriteVendorResponse {
          _id: string;
          studioName?: string;
          rating?: number | string;
          reviewCount?: number;
          location?: string;
          priceFrom?: number | string;
          profilePictureUrl?: string;
          specialties?: string[];
          vendorCategory?: string;
        }

        const mapped = data.favourites.map((v: FavouriteVendorResponse) => ({
          _id: v._id,
          name: v.studioName,
          rating: String(v.rating ?? "—"),
          reviews: String(v.reviewCount ?? 0),
          location: v.location ?? "Sri Lanka",
          price: v.priceFrom ? `LKR ${Number(v.priceFrom).toLocaleString()}+` : "Contact for pricing",
          src: v.profilePictureUrl ?? "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
          tags: v.specialties ?? [],
          isFavourited: true,
          profileHref: `/vendors/${v._id}`,
          category: v.vendorCategory ?? "Vendor",
        }));

        setFavourites(mapped);
        setStatus("loaded");
      } catch (err) {
        const message = err instanceof Error ? err.message : "Something went wrong.";
        setError(message);
        setStatus("error");
      }
    }

    loadFavourites();
  }, [user, token]);

  // Matches VendorCard's actual signature: onFavouriteToggle?.(vendor)
  async function handleFavouriteToggle(vendor: FavouriteVendor) {
    if (!user || !token) return;

    // Optimistic update — remove immediately, roll back on failure
    const previous = favourites;
    setFavourites(prev => prev.filter(v => v._id !== vendor._id));

    try {
      const res = await fetch(`${API_URL}/api/users/${user.id}/favourites/${vendor._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to remove favourite.");
    } catch (err) {
      console.error(err);
      setFavourites(previous); // roll back on failure
    }
  }

  return (
    <>
      <header className="mb-8 mt-6 md:mt-12">
        <h2 className="font-headline-xl text-headline-xl text-primary mb-2 leading-tight">My Favourites</h2>
        <p className="text-secondary font-body-md text-sm md:text-body-lg">
          The vendors you&apos;ve saved for your special day.
        </p>
      </header>

      {status === "loading" && (
        <p className="text-secondary text-body-md">Loading your favourites…</p>
      )}

      {status === "error" && (
        <p className="text-error text-body-md">{error}</p>
      )}

      {status === "loaded" && favourites.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
          <span className="material-symbols-outlined text-5xl text-outline-variant">favorite_border</span>
          <p className="text-secondary text-body-md max-w-sm">
            You haven&apos;t saved any vendors yet. Browse the marketplace and tap the heart icon to save your favourites here.
          </p>
        </div>
      )}

      {status === "loaded" && favourites.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {favourites.map((vendor) => (
            <VendorCard
              key={vendor._id}
              vendor={vendor}
              onFavouriteToggle={() => handleFavouriteToggle(vendor)}
            />
          ))}
        </div>
      )}
    </>
  );
}