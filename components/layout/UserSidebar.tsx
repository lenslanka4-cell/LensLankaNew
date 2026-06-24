"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { href: "/profile", label: "Profile", icon: "person" },
  { href: "/bookings", label: "Bookings", icon: "event_available" },
  { href: "/messages", label: "Messages", icon: "mail" },
  { href: "/favourites", label: "My Favourites", icon: "favorite" },
];

export default function UserSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const displayName = user
    ? `${user.firstName} ${user.lastName}`.trim()
    : null;

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col h-screen p-4 border-r border-outline-variant bg-surface-container-low w-64 fixed left-0 top-0 z-40">
        <div className="mb-10 px-4">
          <Link href="/">
            <h1 className="font-headline-md text-headline-md text-on-surface">Ceylon Wedding</h1>
          </Link>
          <p className="font-label-sm text-label-sm text-on-surface-variant mt-1 uppercase tracking-widest">
            Premium Marketplace
          </p>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-4 px-4 py-3 rounded-full transition-all ${
                  isActive
                    ? "bg-primary-container text-on-primary-container"
                    : "text-on-surface-variant hover:bg-surface-variant"
                }`}
              >
                <span
                  className="material-symbols-outlined"
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  {item.icon}
                </span>
                <span className="font-body-md">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-4 border-t border-outline-variant space-y-1">
          <div className="flex items-center gap-4 px-4 py-4 mb-2">
            <div className="w-10 h-10 rounded-full bg-primary-container border border-outline-variant flex-shrink-0 flex items-center justify-center">
              <span className="font-label-sm text-on-primary-container font-bold text-sm">
                {displayName ? getInitials(displayName) : "?"}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-body-md font-semibold text-on-surface">
                {displayName ?? "Guest"}
              </span>
              <Link
                href="/profile"
                className="font-label-sm text-primary hover:underline text-[11px]"
              >
                View Profile
              </Link>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface-container-lowest border-t border-outline-variant flex justify-around items-center h-16 z-50">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center ${
                isActive ? "text-primary" : "text-secondary"
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              <span className="text-[10px] font-label-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}