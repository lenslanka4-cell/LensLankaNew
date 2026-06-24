"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();
  const { user, logout, isLoading } = useAuth();

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname?.startsWith(path)) return true;
    return false;
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Vendors", path: "/vendors" },
    { label: "Profile", path: "/profile" },
    { label: "Contact", path: "/contact" },
  ];

  const displayName = user
    ? `${user.firstName} ${user.lastName}`.trim()
    : null;

  const getInitials = (name: string) =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <header className="bg-surface border-b border-surface-container relative">
      <div className="max-w-container-max mx-auto px-gutter h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 font-headline-md text-headline-md text-on-surface hover:text-primary transition-colors">
          <span className="block w-12 h-12 rounded-full overflow-hidden shrink-0">
            <img src="/logo.png" alt="Ceylon Wedding" className="w-full h-full object-cover" />
          </span>
          <span className="hidden md:inline">Ceylon Wedding</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-label-sm text-label-sm tracking-widest relative">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`relative pb-1 uppercase transition-colors ${
                isActive(item.path) ? "text-primary" : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {item.label}
              {isActive(item.path) && (
                <motion.div
                  layoutId="active-nav-indicator"
                  className="absolute -bottom-[1px] left-0 right-0 h-0.5 bg-primary"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {!isLoading && user ? (
            <div className="hidden md:flex items-center gap-3">
              <div className="text-right">
                <div className="font-body-md font-medium text-on-surface leading-tight">
                  {displayName}
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-primary tracking-widest uppercase">
                  {user.role === "vendor" ? (
                    <Link href="/vendor/dashboard" className="hover:underline">Vendor Profile</Link>
                  ) : (
                    <Link href="/profile" className="hover:underline">My Profile</Link>
                  )}
                </div>
              </div>
              <Link
                href={user.role === "vendor" ? "/vendor/profile" : "/profile"}
                className="w-10 h-10 rounded-md overflow-hidden bg-primary-container border border-outline-variant hover:border-primary transition-colors flex items-center justify-center"
              >
                <span className="font-label-sm text-on-primary-container font-bold text-sm">
                  {displayName ? getInitials(displayName) : "?"}
                </span>
              </Link>
              <button
                onClick={logout}
                className="text-on-surface-variant hover:text-primary transition-colors"
                title="Logout"
              >
                <span className="material-symbols-outlined text-[24px]">logout</span>
              </button>
            </div>
          ) : !isLoading ? (
            <Link href="/login" className="hidden md:flex text-on-surface-variant hover:text-primary transition-colors" title="Login">
              <span className="material-symbols-outlined text-[24px]">login</span>
            </Link>
          ) : null}

          <button
            className="md:hidden text-on-surface p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="material-symbols-outlined">{mobileMenuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="md:hidden bg-surface border-t border-surface-container overflow-hidden"
        >
          <nav className="flex flex-col items-center gap-4 p-6 font-label-sm text-label-sm tracking-widest text-center">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`uppercase pb-1 ${
                  isActive(item.path) ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-primary"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {user && (
              <button
                onClick={() => { logout(); setMobileMenuOpen(false); }}
                className="uppercase pb-1 text-on-surface-variant hover:text-primary"
              >
                Logout
              </button>
            )}
          </nav>
        </motion.div>
      )}
    </header>
  );
}