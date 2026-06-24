"use client";

import React, { useEffect, useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import VendorCard, { type VendorCardData } from "@/components/ui/VendorCard";

const API_URL = "http://localhost:4000";

const vendorTypeIcon: Record<string, string> = {
  photographer: "photo_camera",
  videographer: "videocam",
  planner: "event_note",
  makeup: "face_retouching_natural",
  venue: "location_city",
  dj: "music_note",
};

export default function VendorsPage() {
  const [vendors, setVendors] = useState<VendorCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [category, setCategory] = useState("all");
  const [location, setLocation] = useState("all");

  useEffect(() => {
    fetch(`${API_URL}/api/users?role=vendor`)
      .then((r) => r.json())
      .then((data) => {
        const list = (data.users || []).map((u: any) => ({
          name: `${u.firstName} ${u.lastName}`.trim(),
          rating: "—",
          reviews: "0",
          location: u.location || "Sri Lanka",
          price: "Contact for pricing",
          src: u.profileImage || "https://images.unsplash.com/photo-1511295742362-92c96b1cf484?auto=format&fit=crop&w=800&q=80",
          tags: u.specialties || [],
          profileHref: `/vendors/${u._id}`,
          category: u.vendorType || "vendor",
        }));
        setVendors(list);
      })
      .catch(() => setVendors([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = vendors.filter((v) => {
    const matchCat = category === "all" || v.category?.toLowerCase() === category;
    const matchLoc = location === "all" || v.location?.toLowerCase().includes(location.toLowerCase());
    return matchCat && matchLoc;
  });

  const categories = ["all", "photographer", "videographer", "makeup", "planner", "venue", "dj"];
  const locations = ["all", "Colombo", "Kandy", "Galle", "Negombo"];

  const FilterPanel = () => (
    <div className="flex flex-col gap-6">
      <div>
        <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Location</label>
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full bg-transparent border border-outline-variant p-3 font-body-md rounded-lg focus:ring-primary focus:border-primary outline-none"
        >
          {locations.map((l) => <option key={l} value={l}>{l === "all" ? "All Districts" : l}</option>)}
        </select>
      </div>
      <div>
        <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Category</label>
        <div className="flex flex-col gap-2">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <input
                checked={category === cat}
                onChange={() => setCategory(cat)}
                className="w-5 h-5 border-outline-variant text-primary focus:ring-primary"
                name="category"
                type="radio"
              />
              <span className="text-body-md text-on-surface group-hover:text-primary transition-colors capitalize">
                {cat === "all" ? "All Vendors" : cat}
              </span>
            </label>
          ))}
        </div>
      </div>
      <button
        onClick={() => { setCategory("all"); setLocation("all"); }}
        className="mt-auto w-full bg-primary text-on-primary py-4 rounded-full font-label-sm uppercase tracking-widest hover:bg-tertiary transition-all"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-primary-fixed-dim selection:text-on-primary-fixed flex flex-col">
      <Header />
      <main className="flex-1 max-w-container-max mx-auto flex gap-gutter px-margin-mobile md:px-gutter w-full mt-8 mb-16">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:flex flex-col p-8 gap-unit bg-surface-container-low shadow-sm w-80 shrink-0">
          <div className="mb-6">
            <h2 className="font-headline-md text-headline-md text-on-surface">Filters</h2>
            <p className="text-on-surface-variant font-body-md opacity-70">Refine your search</p>
          </div>
          <FilterPanel />
        </aside>

        {/* Main Content */}
        <section className="flex-1 overflow-x-hidden pt-8">
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="text-center sm:text-left">
              <h1 className="font-headline-xl text-headline-xl text-on-surface mb-1">Find Your Vendor</h1>
              <p className="text-on-surface-variant font-body-md italic">{filtered.length} vendors found</p>
            </div>
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-outline-variant rounded-full text-on-surface-variant hover:border-primary hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">tune</span>
              <span className="font-label-sm text-[11px] uppercase tracking-widest">Filters</span>
            </button>
          </header>

          {loading ? (
            <div className="flex justify-center py-20">
              <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
              <span className="material-symbols-outlined text-5xl text-outline">search_off</span>
              <p className="font-headline-md text-on-surface-variant">No vendors found</p>
              <button onClick={() => { setCategory("all"); setLocation("all"); }} className="text-primary hover:underline font-label-sm">
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filtered.map((vendor, i) => (
                <VendorCard key={i} vendor={vendor} />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Mobile Filter Overlay */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowMobileFilters(false)} />
          <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto bg-surface-container-low rounded-t-3xl p-6 pb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-headline-md text-headline-md">Filters</h2>
              <button onClick={() => setShowMobileFilters(false)} className="p-2 hover:bg-surface-container rounded-full">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <FilterPanel />
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}