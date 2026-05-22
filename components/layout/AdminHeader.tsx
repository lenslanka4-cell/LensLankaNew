"use client";

import React from "react";

export default function AdminHeader({ collapsed }: { collapsed: boolean }) {
  return (
    <header className={`fixed top-0 right-0 h-16 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md z-40 flex justify-between items-center px-4 md:px-8 transition-all duration-300 ${collapsed ? "md:w-[calc(100%-4rem)] md:ml-16" : "md:w-[calc(100%-16rem)] md:ml-64"}`}>
      <div className="flex items-center bg-surface-container-low px-4 py-2 rounded-full w-96 group focus-within:ring-1 ring-primary/20 transition-all">
        <span className="material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
        <input 
          className="bg-transparent border-none focus:ring-0 text-body-md ml-2 w-full placeholder:text-on-surface-variant/50 outline-none" 
          placeholder="Search across workspace..." 
          type="text"
        />
      </div>
      
      <div className="flex items-center gap-6">
        <button className="relative text-on-surface-variant hover:text-primary transition-colors cursor-pointer active:opacity-70">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
        </button>
        
        <div className="flex items-center gap-3 cursor-pointer group active:opacity-70">
          <div className="text-right">
            <p className="font-label-sm text-label-sm text-on-surface leading-none">Admin Aura</p>
            <p className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-tighter mt-1">Super Admin</p>
          </div>
          <img 
            alt="Administrator Profile" 
            className="w-10 h-10 rounded-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all border border-surface-variant" 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
          />
        </div>
      </div>
    </header>
  );
}
