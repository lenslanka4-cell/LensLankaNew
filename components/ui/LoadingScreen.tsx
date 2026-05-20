"use client";

import React from "react";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      <div className="relative flex items-center justify-center w-24 h-24">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute w-full h-full rounded-full border-2 border-primary/30"
            style={{
              animation: "pulse-ring 2s cubic-bezier(0.4, 0, 0.2, 1) infinite",
              animationDelay: `${i * 0.6}s`,
            }}
          />
        ))}
        <span className="material-symbols-outlined text-primary text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
          camera
        </span>
      </div>
      <p className="mt-10 font-headline-md text-headline-md text-on-surface tracking-tight">Snapfind</p>
      <p className="mt-1 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest opacity-70">Loading</p>

      <style>{`
        @keyframes pulse-ring {
          0% {
            transform: scale(0.6);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.8);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
