"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container overflow-hidden">
      <div className="max-w-container-max mx-auto w-full px-gutter pt-16 md:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-12 md:mb-16">
          <div className="md:col-span-5 lg:col-span-4 text-center md:text-left">
            <div className="w-16 h-16 rounded-full overflow-hidden mb-4 mx-auto md:mx-0">
              <img src="/logo.png" alt="Ceylon Wedding" className="w-full h-full object-cover" />
            </div>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-6 max-w-sm leading-relaxed">
<<<<<<< HEAD
              Connecting discerning couples with Sri Lanka's finest wedding photographers and visual storytellers.
=======
              Connecting discerning couples with Sri Lanka's finest wedding vendors and creative professionals.
>>>>>>> frontend
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              {[
                { icon: "public", href: "#", label: "Website" },
                { icon: "share", href: "#", label: "Social" },
                { icon: "mail", href: "#", label: "Email" },
                { icon: "smartphone", href: "#", label: "Phone" },
              ].map((item) => (
                <Link
                  key={item.icon}
                  href={item.href}
                  aria-label={item.label}
                  className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-primary hover:border-primary hover:text-on-primary transition-all duration-300 group"
                >
                  <span className="material-symbols-outlined group-hover:scale-110 transition-transform">
                    {item.icon}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 lg:col-span-2 text-center md:text-left">
            <h3 className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-4">Explore</h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Vendors", href: "/vendors" },
<<<<<<< HEAD
                { label: "Photographers", href: "/vendors" },
=======
>>>>>>> frontend
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-2 text-center md:text-left">
            <h3 className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-4">Services</h3>
            <ul className="space-y-3">
              {[
<<<<<<< HEAD
                { label: "Wedding Photography", href: "#" },
                { label: "Videography", href: "#" },
                { label: "Pre-wedding Shoots", href: "#" },
                { label: "Drone Services", href: "#" },
=======
                { label: "Photography & Video", href: "#" },
                { label: "Makeup Artists", href: "#" },
                { label: "DJ & Entertainment", href: "#" },
                { label: "Wedding Venues", href: "#" },
>>>>>>> frontend
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-span-4 text-center md:text-left">
            <h3 className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-4">Stay Updated</h3>
            <p className="text-on-surface-variant font-body-md mb-4">Join our newsletter for exclusive updates.</p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 font-body-md text-on-surface placeholder:text-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-6 py-3 rounded-lg font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="border-t border-outline-variant pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-on-surface-variant font-body-md text-sm text-center md:text-left">
            &copy; 2024 Ceylon Wedding. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-sm">
              Privacy Policy
            </Link>
            <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-sm">
              Terms of Service
            </Link>
            <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-sm">
              Vendor Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
