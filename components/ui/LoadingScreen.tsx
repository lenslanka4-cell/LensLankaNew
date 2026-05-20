"use client";

import React from "react";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-on-secondary-fixed/10 backdrop-blur-sm">
      <div className="relative flex items-center justify-center w-24 h-24">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 relative">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="absolute left-1/2 top-0 -translate-x-1/2 w-1.5 h-[18%] rounded-full bg-primary/70"
                style={{
                  transform: `rotate(${i * 30}deg) translateY(-6px)`,
                  transformOrigin: "center 32px",
                  animation: "fade-stagger 1.2s linear infinite",
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>
        </div>
        <span className="material-symbols-outlined text-primary text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
          camera
        </span>
      </div>
      {/* <p className="mt-10 font-headline-md text-headline-md text-on-surface tracking-tight">Snapfind</p>
      <p className="mt-1 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest opacity-70">Loading</p> */}

      <style>{`
        @keyframes fade-stagger {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
