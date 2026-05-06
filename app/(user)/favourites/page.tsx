"use client";

import React from "react";
import Link from "next/link";

export default function FavouritesPage() {
  return (
    <>
      <header className="mb-12 mt-12 md:mt-20">
        <h2 className="font-headline-xl text-headline-xl text-primary mb-2">My Favourites</h2>
        <p className="text-secondary font-body-lg text-body-lg">The vendors you&apos;ve saved for your special day.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Favorite Card 1 */}
        <div className="group relative bg-surface-container-lowest overflow-hidden transition-all duration-500 hover:-translate-y-2 border border-outline-variant hover:border-primary">
          <div className="aspect-[4/5] overflow-hidden relative">
            <img alt="Stunning portfolio" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida/ADBb0uigSmQUnGDlUqRmKnSXd38WgNaUG9_mwgmUFF4sajg2-eJOjOTz5IhDOVoCZSv1nYmT89Xj2XkpjyOlrAX65XJHXMFNwc0J9n94rm50_evF4bNcz9jbect_mym9Icqryf484so55Xp2v9RKfejoQkZRCq3W-IkBuevlZ8DWdIoAso119zRCrkK0Vs04YOmqsBG4q3wGbLBzcnhCQRh8NOmp2SklDdAiQq1xrRWNfMu2upUuO7vDCA9PTMdrVJ9nGBgobVcCSpvv5B0" />
            <div className="absolute top-4 right-4">
              <button className="w-10 h-10 bg-surface/90 backdrop-blur-md rounded-full flex items-center justify-center text-primary shadow-sm hover:scale-110 transition-transform">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-headline-md text-headline-md text-on-surface">Aura Studios</h3>
              <div className="flex items-center gap-1 text-primary">
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="font-label-sm">4.9 (42)</span>
              </div>
            </div>
            <p className="font-body-md text-on-surface-variant mb-6">Galle, Sri Lanka</p>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Fine Art</span>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Cinematic</span>
            </div>
            <Link href="/vendors/1" className="block text-center w-full border border-primary text-primary py-3 rounded-none font-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300">
              View Profile
            </Link>
          </div>
        </div>

        {/* Favorite Card 2 */}
        <div className="group relative bg-surface-container-lowest overflow-hidden transition-all duration-500 hover:-translate-y-2 border border-outline-variant hover:border-primary">
          <div className="aspect-[4/5] overflow-hidden bg-surface-variant relative">
            <img alt="Wedding Detail" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUgJ9sLr9jFNeZCSkNFN6P38waor2Prp9sMlUfR7WKdJL6BeCx4SxNcrRX-eqX45C-80u3zZ97sdI2YdrTSGXmYWvdSJ_gtkEZ37EAg7WKv98GzLcWsyhczCgWW01SvDlFaGoycnU1OMeR11Hx2lxXqIppVo2sPTiG7BiURyUTgkrMh3JfLbmx_4pR0o2fdElYsHht9_DDzduZDpLPSdQicoN-I127HoXHKAjzNpIkMGHSDoOXbi7DSyctC-EgSI8vtYdP4jVnXZI4" />
            <div className="absolute top-4 right-4">
              <button className="w-10 h-10 bg-surface/90 backdrop-blur-md rounded-full flex items-center justify-center text-primary shadow-sm hover:scale-110 transition-transform">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-headline-md text-headline-md text-on-surface">Luminary Collective</h3>
              <div className="flex items-center gap-1 text-primary">
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="font-label-sm">5.0 (28)</span>
              </div>
            </div>
            <p className="font-body-md text-on-surface-variant mb-6">Colombo, Sri Lanka</p>
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Documentary</span>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Film</span>
            </div>
            <Link href="/vendors/2" className="block text-center w-full border border-primary text-primary py-3 rounded-none font-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300">
              View Profile
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
