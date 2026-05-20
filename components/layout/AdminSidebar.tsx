"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/users", label: "Users", icon: "group" },
  { href: "/admin/vendors", label: "Vendors", icon: "storefront" },
  { href: "/admin/bookings", label: "Bookings", icon: "calendar_month" },
  { href: "/admin/payments", label: "Payments", icon: "payments" },
  { href: "/admin/messages", label: "Messages", icon: "chat" },
];

export default function AdminSidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`fixed left-0 top-0 h-full bg-surface dark:bg-inverse-surface shadow-[4px_0_24px_rgba(119,86,83,0.04)] flex flex-col py-8 z-50 transition-all duration-300 hidden md:flex ${collapsed ? "w-16 px-1" : "w-64 px-4"}`}>
        <div className={`mb-10 flex items-center ${collapsed ? "justify-center" : "px-4"}`}>
          {collapsed ? (
            <h1 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface tracking-tight"></h1>
          ) : (
            <div className="flex-1">
              <h1 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface tracking-tight">Admin Panel</h1>
              <p className="font-label-sm text-label-sm text-white uppercase tracking-widest mt-1 opacity-70">Studio Management</p>
            </div>
          )}
          <button
            onClick={onToggle}
            className="p-2 rounded-lg text-on-surface-variant text-white hover:bg-surface-container-high hover:text-primary transition-colors"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <span className="material-symbols-outlined">{collapsed ? "menu_open" : "menu"}</span>
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 mb-2 rounded-lg transition-colors duration-200 active:scale-95 transition-transform ${isActive
                  ? "bg-primary-container dark:bg-primary-fixed-dim text-on-primary-container dark:text-on-primary-fixed font-bold"
                  : "text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-highest hover:text-primary dark:hover:text-primary"
                  }`}
                title={collapsed ? item.label : undefined}
              >
                <span
                  className="material-symbols-outlined transition-colors duration-200"
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  {item.icon}
                </span>
                {!collapsed && <span className="font-body-md">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className={`mt-auto ${collapsed ? "px-1" : "px-4"}`}>
          <button
            onClick={() => router.push("/admin/login")}
            className={`w-full flex items-center justify-center gap-2 bg-primary text-on-primary font-label-sm rounded-lg shadow-sm hover:opacity-90 active:scale-95 transition-all uppercase tracking-widest ${collapsed ? "p-3 text-label-sm" : "py-4 text-label-sm"}`}
            title="Log Out"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            {!collapsed && "Log Out"}
          </button>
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
              className={`flex flex-col items-center justify-center gap-0.5 ${
                isActive ? "text-primary" : "text-on-surface-variant"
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
