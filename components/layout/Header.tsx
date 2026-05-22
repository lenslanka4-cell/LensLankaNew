"use client";

import React from "react";
import Link from "next/link";
<<<<<<< HEAD
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useAuth } from "@/context/AuthContext";
=======
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
>>>>>>> frontend

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();
<<<<<<< HEAD
  const router = useRouter();
  const { user, logout } = useAuth();
=======
>>>>>>> frontend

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

<<<<<<< HEAD
  const handleLogout = () => {
    logout();
    router.push("/");
  };

=======
>>>>>>> frontend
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
<<<<<<< HEAD
            <Link key={item.path} href={item.path}
              className={`relative pb-1 uppercase transition-colors ${isActive(item.path) ? "text-primary" : "text-on-surface-variant hover:text-primary"}`}>
              {item.label}
              {isActive(item.path) && (
                <motion.div layoutId="active-nav-indicator"
                  className="absolute -bottom-px left-0 right-0 h-0.5 bg-primary"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }} />
=======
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
>>>>>>> frontend
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
<<<<<<< HEAD
          {user ? (
            // ── LOGGED IN ──
            <div className="hidden md:flex items-center gap-3">
              <div className="text-right">
                <div className="font-body-md font-medium text-on-surface leading-tight">{user.username}</div>
                <div className="text-[10px] font-bold text-primary tracking-widest uppercase">
                  {user.role === "vendor" && (
                    <Link href="/vendor/dashboard" className="hover:underline">Vendor Profile</Link>
                  )}
                  {user.role === "admin" && (
                    <Link href="/admin/dashboard" className="hover:underline">Admin</Link>
                  )}
                  {user.role === "couple" && (
                    <Link href="/profile" className="hover:underline">My Profile</Link>
                  )}
                </div>
              </div>
              <Link href="/profile" className="w-10 h-10 rounded-md overflow-hidden bg-surface-container border border-outline-variant hover:border-primary transition-colors block">
                <div className="w-full h-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {user.username.charAt(0).toUpperCase()}
                </div>
              </Link>
              <button onClick={handleLogout} className="text-on-surface-variant hover:text-primary transition-colors" title="Logout">
                <span className="material-symbols-outlined text-[24px]">logout</span>
              </button>
            </div>
          ) : (
            // ── LOGGED OUT ──
            <Link href="/login" className="text-on-surface-variant hover:text-primary transition-colors" title="Login">
              <span className="material-symbols-outlined text-[24px]">login</span>
            </Link>
          )}

          <button className="md:hidden text-on-surface p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
=======
          <div className="hidden md:flex items-center gap-3">
            <div className="text-right">
              <div className="font-body-md font-medium text-on-surface leading-tight">Studio Serendib</div>
              <div className="flex items-center gap-1 text-[10px] font-bold text-primary tracking-widest uppercase">
                <Link href="/vendor/dashboard" className="hover:underline">
                  Vendor Profile
                </Link>
              </div>
            </div>
            <Link href="/profile" className="w-10 h-10 rounded-md overflow-hidden bg-surface-container border border-outline-variant hover:border-primary transition-colors block">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
                alt="Studio Serendib"
                className="w-full h-full object-cover"
              />
            </Link>
          </div>

          <Link href="/login" className="text-on-surface-variant hover:text-primary transition-colors" title="Login">
            <span className="material-symbols-outlined text-[24px]">login</span>
          </Link>

          <button
            className="md:hidden text-on-surface p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
>>>>>>> frontend
            <span className="material-symbols-outlined">{mobileMenuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
<<<<<<< HEAD
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }}
          className="md:hidden bg-surface border-t border-surface-container overflow-hidden">
          <nav className="flex flex-col items-center gap-4 p-6 font-label-sm text-label-sm tracking-widest text-center">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}
                className={`uppercase pb-1 ${isActive(item.path) ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-primary"}`}
                onClick={() => setMobileMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            {user ? (
              <button onClick={handleLogout} className="uppercase text-on-surface-variant hover:text-primary">Logout</button>
            ) : (
              <Link href="/login" className="uppercase text-on-surface-variant hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Login</Link>
            )}
=======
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
>>>>>>> frontend
          </nav>
        </motion.div>
      )}
    </header>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> frontend
