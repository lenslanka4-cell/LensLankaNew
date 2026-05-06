"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/bookings", label: "Bookings", icon: "event_available" },
  { href: "/messages", label: "Messages", icon: "mail" },
  { href: "/favourites", label: "My Favourites", icon: "favorite" },
];

const bottomItems = [
  { href: "/profile", label: "Settings", icon: "settings" },
];

export default function UserSidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col h-screen p-4 border-r border-outline-variant bg-surface-container-low w-64 fixed left-0 top-0 z-40">
        <div className="mb-10 px-4">
          <Link href="/">
            <h1 className="font-headline-md text-headline-md text-on-surface">Ceylon Wedding</h1>
          </Link>
          <p className="font-label-sm text-label-sm text-on-surface-variant mt-1 uppercase tracking-widest">Premium Marketplace</p>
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
          {/* User Info */}
          <div className="flex items-center gap-4 px-4 py-4 mb-2">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-primary-container border border-outline-variant flex-shrink-0">
              <img
                alt="User Avatar"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida/ADBb0uhKYuPxht6N-0x3F5OAAtrsjR2gf1qNx4H_Oq42hUoem4-ExbDfYO8WQTp9jbsJVpjgSVZBLJTU5Own0icxOBylvVw7Jky2-vODwQe9eycCC_zJL7rtJG7aiBnWj3CZ4kXHINOR6zC7SI142LDvPXQmbcwcY7slzOSy6o4K5qCab1Z_Bxf6y7NXS8Czli30-pXB81QlRCCO55a2adShwkXv8RXIme9AZe-cEhFDvRAqA9pRH2qq-tudcRJ4AQhfgyoOwMMBOOvDkQ"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-body-md font-semibold text-on-surface">Elena Gilbert</span>
              <Link href="/profile" className="font-label-sm text-primary hover:underline text-[11px]">
                View Profile
              </Link>
            </div>
          </div>

          {bottomItems.map((item) => {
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
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="font-body-md">{item.label}</span>
              </Link>
            );
          })}

          <Link
            href="#"
            className="flex items-center gap-4 text-on-surface-variant px-4 py-3 hover:bg-surface-variant transition-all rounded-full"
          >
            <span className="material-symbols-outlined">help</span>
            <span className="font-body-md">Support</span>
          </Link>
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
