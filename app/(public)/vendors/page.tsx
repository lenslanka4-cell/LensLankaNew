"use client";

import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import VendorCard, { type VendorCardData } from "@/components/ui/VendorCard";

const vendorsData: VendorCardData[] = [
  {
    name: "Amara Studio",
    rating: "4.9",
    reviews: "42",
    location: "Colombo",
    price: "LKR 85,000+",
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
    tags: ["Fine Art", "Cinematic"],
    badge: "Featured",
    profileHref: "/vendors/1",
<<<<<<< HEAD
  },
  {
    name: "Lumina Stories",
=======
    category: "Photographer"
  },
  {
    name: "Lumina Glamour",
>>>>>>> frontend
    rating: "5.0",
    reviews: "28",
    location: "Kandy",
    price: "LKR 70,000+",
<<<<<<< HEAD
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    tags: ["Documentary", "Film"],
    profileHref: "/vendors/2",
  },
  {
    name: "Elysian Frames",
=======
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
    tags: ["Bridal", "Airbrush"],
    profileHref: "/vendors/2",
    category: "Makeup Artist"
  },
  {
    name: "Elysian Decor",
>>>>>>> frontend
    rating: "4.8",
    reviews: "56",
    location: "Galle",
    price: "LKR 95,000+",
<<<<<<< HEAD
    src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80",
    tags: ["Editorial", "Portrait"],
    profileHref: "/vendors/3",
  },
  {
    name: "Coastline Visuals",
=======
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
    tags: ["Floral", "Modern"],
    profileHref: "/vendors/3",
    category: "Decorator"
  },
  {
    name: "Coastline Venues",
>>>>>>> frontend
    rating: "4.7",
    reviews: "31",
    location: "Negombo",
    price: "LKR 65,000+",
<<<<<<< HEAD
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
    tags: ["Candid", "Drone"],
    profileHref: "/vendors/4",
  },
  {
    name: "Heritage Arts",
=======
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    tags: ["Outdoor", "Beach"],
    profileHref: "/vendors/4",
    category: "Wedding Venue"
  },
  {
    name: "Heritage Events",
>>>>>>> frontend
    rating: "4.9",
    reviews: "67",
    location: "Kandy",
    price: "LKR 120,000+",
<<<<<<< HEAD
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80",
    tags: ["Traditional", "Luxury"],
    profileHref: "/vendors/5",
  },
  {
    name: "Soul Capture",
=======
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    tags: ["Full Service", "Luxury"],
    profileHref: "/vendors/5",
    category: "Event Planner"
  },
  {
    name: "Soul Beats",
>>>>>>> frontend
    rating: "4.6",
    reviews: "19",
    location: "Colombo",
    price: "LKR 55,000+",
<<<<<<< HEAD
    src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80",
    tags: ["Candid", "Lifestyle"],
    profileHref: "/vendors/6",
=======
    src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
    tags: ["Live DJ", "Lighting"],
    profileHref: "/vendors/6",
    category: "DJ Artist"
>>>>>>> frontend
  },
];

export default function VendorsPage() {
  const [showMobileFilters, setShowMobileFilters] = React.useState(false);
  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-primary-fixed-dim selection:text-on-primary-fixed flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-container-max mx-auto flex gap-gutter px-margin-mobile md:px-gutter w-full mt-8 mb-16">
        {/* SideNavBar (Filters) */}
        <aside className="hidden lg:flex flex-col p-8 gap-unit bg-surface-container-low shadow-sm w-80 shrink-0">
          <div className="mb-6">
            <h2 className="font-headline-md text-headline-md text-on-surface">Filters</h2>
            <p className="text-on-surface-variant font-body-md opacity-70">Refine your search</p>
          </div>
          
          <div className="flex flex-col gap-6 ">
            {/* Location */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Location</label>
              <select className="w-full bg-transparent border border-outline-variant p-3 font-body-md rounded-lg focus:ring-primary focus:border-primary outline-none transition-all">
                <option>All Districts</option>
                <option>Colombo</option>
                <option>Kandy</option>
                <option>Galle</option>
                <option>Negombo</option>
              </select>
            </div>
            
            {/* Budget */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Budget (Rs)</label>
              <input className="w-full h-1 bg-outline-variant rounded-lg appearance-none cursor-pointer accent-primary" max="1000000" min="50000" step="10000" type="range" />
              <div className="flex justify-between text-xs text-on-surface-variant mt-2">
                <span>50k</span>
                <span>1M+</span>
              </div>
            </div>
            
            {/* Wedding Type */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Wedding Type</label>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="w-5 h-5 border-outline-variant text-primary focus:ring-primary" name="type" type="radio" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Indoor</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-5 h-5 border-outline-variant text-primary focus:ring-primary" name="type" type="radio" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Outdoor</span>
                </label>
              </div>
            </div>
            
<<<<<<< HEAD
            {/* Photography Style */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Photography Style</label>
=======
            {/* Vendor Category */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Category</label>
              <div className="flex flex-col gap-2">
                {[
                  "All Vendors",
                  "Photographers",
                  "Makeup Artists",
                  "DJ Artists",
                  "Decorators",
                  "Wedding Venues",
                  "Event Planners"
                ].map((category, i) => (
                  <label key={category} className="flex items-center gap-3 cursor-pointer group">
                    <input defaultChecked={i === 0} className="w-5 h-5 border-outline-variant text-primary focus:ring-primary" name="category" type="radio" />
                    <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Vendor Style / Tags */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Specialty / Style</label>
>>>>>>> frontend
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Traditional</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
<<<<<<< HEAD
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Cinematic</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Candid</span>
=======
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Modern / Cinematic</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Luxury</span>
>>>>>>> frontend
                </label>
              </div>
            </div>
            
            {/* Services */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Services</label>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Photography</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Videography</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Drone</span>
                </label>
              </div>
            </div>
            
            {/* Availability */}
            <div className="mb-8">
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Availability</label>
              <input className="w-full bg-transparent border border-outline-variant p-3 font-body-md rounded-lg focus:ring-primary focus:border-primary outline-none transition-all" type="date" />
            </div>

            <button className="mt-auto w-full bg-primary text-on-primary py-4 rounded-full font-label-sm uppercase tracking-widest hover:bg-tertiary transition-all duration-300 shadow-sm active:scale-95">
              Apply Filters
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <section className="flex-1 overflow-x-hidden pt-8">
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="text-center sm:text-left">
              <h1 className="font-headline-xl text-headline-xl text-on-surface mb-1">Find Your Vendor</h1>
              <p className="text-on-surface-variant font-body-md italic">128 exquisite storytellers</p>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-outline-variant rounded-full text-on-surface-variant hover:border-primary hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">tune</span>
                <span className="font-label-sm text-[11px] uppercase tracking-widest">Filters</span>
              </button>
              {/* Sort Dropdown */}
              <div className="flex items-center gap-2 text-on-surface-variant font-label-sm">
                <span className="hidden sm:inline">Sort by:</span>
                <button className="flex items-center gap-1 font-bold text-primary uppercase tracking-widest">
                  Recommended <span className="material-symbols-outlined text-[18px]">keyboard_arrow_down</span>
                </button>
              </div>
            </div>
          </header>

          {/* Vendor Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {vendorsData.map((vendor, i) => (
              <VendorCard key={i} vendor={vendor} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-20 flex justify-center items-center gap-4">
            <button className="w-12 h-12 flex items-center justify-center rounded-full border border-outline-variant hover:border-primary text-secondary transition-all">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-12 h-12 flex items-center justify-center rounded-full bg-primary text-on-primary font-bold">1</button>
            <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-variant text-on-surface transition-all">2</button>
            <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-variant text-on-surface transition-all">3</button>
            <span className="text-on-surface-variant">...</span>
            <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-variant text-on-surface transition-all">12</button>
            <button className="w-12 h-12 flex items-center justify-center rounded-full border border-outline-variant hover:border-primary text-secondary transition-all">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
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

              <div className="flex flex-col gap-5">
                {/* Location */}
                <div>
                  <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Location</label>
                  <select className="w-full bg-transparent border border-outline-variant p-3 font-body-md rounded-lg focus:ring-primary focus:border-primary outline-none">
                    <option>All Districts</option>
                    <option>Colombo</option>
                    <option>Kandy</option>
                    <option>Galle</option>
                    <option>Negombo</option>
                  </select>
                </div>

                {/* Budget */}
                <div>
                  <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Budget (Rs)</label>
                  <input className="w-full h-1 bg-outline-variant rounded-lg appearance-none cursor-pointer accent-primary" max="1000000" min="50000" step="10000" type="range" />
                  <div className="flex justify-between text-xs text-on-surface-variant mt-2">
                    <span>50k</span>
                    <span>1M+</span>
                  </div>
                </div>

                {/* Wedding Type */}
                <div>
                  <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Wedding Type</label>
                  <div className="flex gap-3">
                    {["Indoor", "Outdoor"].map((type, i) => (
                      <label key={type} className="flex-1 flex items-center justify-center gap-2 p-3 border border-outline-variant rounded-lg cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                        <input defaultChecked={i === 0} className="w-4 h-4 text-primary" name="type" type="radio" />
                        <span className="text-sm">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

<<<<<<< HEAD
                {/* Photography Style */}
                <div>
                  <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Style</label>
                  <div className="flex flex-wrap gap-2">
                    {["Traditional", "Cinematic", "Candid", "Documentary"].map((style) => (
                      <label key={style} className="flex items-center gap-2 p-2.5 px-3 border border-outline-variant rounded-full cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:checked]:text-primary">
                        <input defaultChecked={style === "Traditional" || style === "Cinematic"} className="w-4 h-4 rounded-sm text-primary" type="checkbox" />
=======
                {/* Vendor Category */}
                <div>
                  <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Category</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "All",
                      "Photographers",
                      "Makeup Artists",
                      "DJ Artists",
                      "Decorators",
                      "Venues",
                      "Planners"
                    ].map((category, i) => (
                      <label key={category} className="flex items-center gap-2 p-2.5 px-3 border border-outline-variant rounded-full cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:checked]:text-primary">
                        <input defaultChecked={i === 0} className="w-4 h-4 text-primary" name="mobile_category" type="radio" />
                        <span className="text-sm">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Vendor Style */}
                <div>
                  <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Specialty / Style</label>
                  <div className="flex flex-wrap gap-2">
                    {["Traditional", "Modern", "Luxury", "Outdoor", "Indoor"].map((style) => (
                      <label key={style} className="flex items-center gap-2 p-2.5 px-3 border border-outline-variant rounded-full cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:checked]:text-primary">
                        <input defaultChecked={style === "Traditional" || style === "Modern"} className="w-4 h-4 rounded-sm text-primary" type="checkbox" />
>>>>>>> frontend
                        <span className="text-sm">{style}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Services */}
                <div>
                  <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Services</label>
                  <div className="flex flex-wrap gap-2">
                    {["Photography", "Videography", "Drone"].map((service) => (
                      <label key={service} className="flex items-center gap-2 p-2.5 px-3 border border-outline-variant rounded-full cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:checked]:text-primary">
                        <input defaultChecked={service === "Photography"} className="w-4 h-4 rounded-sm text-primary" type="checkbox" />
                        <span className="text-sm">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div>
                  <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Availability</label>
                  <input className="w-full bg-transparent border border-outline-variant p-3 font-body-md rounded-lg focus:ring-primary focus:border-primary outline-none" type="date" />
                </div>

                <button className="w-full bg-primary text-on-primary py-4 rounded-full font-label-sm uppercase tracking-widest hover:bg-tertiary transition-all active:scale-[0.98]">
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}

        <Footer />
    </div>
  );
}
