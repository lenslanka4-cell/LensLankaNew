"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname?.startsWith(path)) return true;
    return false;
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Vendors", path: "/vendors" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <header className="bg-surface border-b border-surface-container relative">
      <div className="max-w-container-max mx-auto px-gutter h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 font-headline-md text-headline-md text-on-surface hover:text-primary transition-colors">
          <span className="block w-10 h-10 rounded-full overflow-hidden shrink-0">
            <img src="/logo.png" alt="Ceylon Wedding" className="w-full h-full object-cover" />
          </span>
          Ceylon Wedding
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

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="font-body-md font-medium text-on-surface leading-tight">Studio Serendib</div>
              <div className="flex items-center gap-1 text-[10px] font-bold text-primary tracking-widest uppercase">
                <Link href="/login" className="hover:underline">
                  login
                </Link>
                <span>|</span>
                <Link href="/profile" className="hover:underline">
                  User Profile
                </Link>
                <span>|</span>
                <Link href="/vendor/dashboard" className="hover:underline">
                  Vendor Profile
                </Link>
              </div>
            </div>
            <Link href="/profile" className="w-10 h-10 rounded-md overflow-hidden bg-surface-container border border-outline-variant hover:border-primary transition-colors block">
              <img
                src="https://lh3.googleusercontent.com/aida/ADBb0uhKYuPxht6N-0x3F5OAAtrsjR2gf1qNx4H_Oq42hUoem4-ExbDfYO8WQTp9jbsJVpjgSVZBLJTU5Own0icxOBylvVw7Jky2-vODwQe9eycCC_zJL7rtJG7aiBnWj3CZ4kXHINOR6zC7SI142LDvPXQmbcwcY7slzOSy6o4K5qCab1Z_Bxf6y7NXS8Czli30-pXB81QlRCCO55a2adShwkXv8RXIme9AZe-cEhFDvRAqA9pRH2qq-tudcRJ4AQhfgyoOwMMBOOvDkQ"
                alt="Studio Serendib"
                className="w-full h-full object-cover"
              />
            </Link>
          </div>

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
          <nav className="flex flex-col gap-4 p-6 font-label-sm text-label-sm tracking-widest">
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
            <Link href="/login" className="uppercase text-on-surface-variant hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Login</Link>
            <Link href="/profile" className="uppercase text-on-surface-variant hover:text-primary" onClick={() => setMobileMenuOpen(false)}>User Profile</Link>
          </nav>
        </motion.div>
      )}
    </header>
  );
}
