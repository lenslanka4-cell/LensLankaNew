"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BookingModal from "@/components/ui/BookingModal";

const API_URL = "http://localhost:4000";

type Vendor = {
  _id: string;
  firstName: string;
  lastName: string;
  vendorType: string;
  bio: string;
  phone: string;
  profileImage?: string;
  location?: string;
  experience?: string;
  specialties?: string[];
};

const vendorTypeLabel: Record<string, string> = {
  photographer: "Photographer",
  videographer: "Videographer",
  planner: "Wedding Planner",
  makeup: "Makeup Artist",
  venue: "Venue",
  dj: "DJ Artist",
};

export default function VendorDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetch(`${API_URL}/api/users/${id}`)
      .then((r) => r.json())
      .then((data) => setVendor(data.user || null))
      .catch(() => setVendor(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
      </div>
    );
  }

  if (!vendor) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-secondary font-body-md">Vendor not found.</p>
      </div>
    );
  }

  const displayName = `${vendor.firstName} ${vendor.lastName}`.trim();
  const typeLabel = vendorTypeLabel[vendor.vendorType] || vendor.vendorType || "Vendor";

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <Header />
      <main className="max-w-container-max mx-auto pt-8">
        {/* Hero */}
        <section className="px-margin-mobile md:px-gutter pt-12 pb-section-gap grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
            <div className="flex items-center gap-2 mb-6">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-label-sm font-label-sm tracking-widest uppercase">
                {typeLabel}
              </span>
            </div>
            <h1 className="font-headline-xl text-headline-xl mb-6">{displayName}</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-xl leading-relaxed">
              {vendor.bio || "Professional wedding vendor based in Sri Lanka."}
            </p>
            <div className="flex flex-wrap gap-4 items-center mb-10">
              {vendor.location && (
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined">location_on</span>
                  <span>{vendor.location}</span>
                </div>
              )}
              {vendor.experience && (
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined">photo_camera</span>
                  <span>{vendor.experience} Years Experience</span>
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="bg-inverse-surface text-inverse-on-surface px-10 py-5 rounded-full text-body-md font-bold soft-shadow hover:scale-[0.98] transition-transform"
              >
                Request Booking
              </button>
              {vendor.phone && (
                <a
                  href={`https://wa.me/${vendor.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-primary text-primary px-10 py-5 rounded-full text-body-md font-bold hover:bg-primary/5 transition-colors text-center"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <div className="aspect-[4/4] relative rounded-xl overflow-hidden soft-shadow max-w-sm w-full bg-primary-container flex items-center justify-center">
              {vendor.profileImage ? (
                <img alt={displayName} className="w-full h-full object-cover" src={vendor.profileImage} />
              ) : (
                <span className="font-headline-xl text-on-primary-container font-bold text-6xl">
                  {displayName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Specialties */}
        {vendor.specialties && vendor.specialties.length > 0 && (
          <section className="px-margin-mobile md:px-gutter py-section-gap border-t border-surface-container">
            <h2 className="font-headline-lg text-headline-lg mb-6">Specialties</h2>
            <div className="flex flex-wrap gap-3">
              {vendor.specialties.map((s, i) => (
                <span key={i} className="px-4 py-2 bg-primary/10 text-primary rounded-full font-label-sm text-label-sm uppercase tracking-widest">
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Floating Bar */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl">
        <div className="bg-inverse-surface text-inverse-on-surface p-4 rounded-full flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-4 pl-4 overflow-hidden">
            <div className="w-10 h-10 rounded-full bg-primary-container flex-shrink-0 flex items-center justify-center">
              <span className="font-bold text-on-primary-container text-sm">
                {displayName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
              </span>
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-sm leading-tight">{displayName}</p>
              <p className="text-white/60 text-xs">{typeLabel}</p>
            </div>
          </div>
          <div className="flex gap-2">
            {vendor.phone && (
              <a
                href={`https://wa.me/${vendor.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white p-3 rounded-full flex items-center gap-2 hover:scale-105 transition-transform"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.523.904 3.125 1.381 4.767 1.382h.001c5.454 0 9.893-4.439 9.896-9.895.002-2.646-1.03-5.132-2.903-7.005s-4.36-2.907-7.006-2.907c-5.453 0-9.892 4.439-9.895 9.896-.001 1.761.464 3.479 1.345 4.966l-1.045 3.82 3.837-1.007zm10.741-7.147c-.29-.145-1.718-.848-1.983-.944-.266-.096-.459-.145-.653.145-.193.291-.748.944-.917 1.138-.17.193-.339.217-.629.072-.29-.145-1.223-.45-2.33-1.439-.86-.767-1.441-1.715-1.61-2.005-.169-.29-.018-.447.127-.591.13-.13.29-.339.435-.508.145-.17.193-.29.29-.483.097-.193.048-.363-.024-.508-.073-.145-.653-1.573-.895-2.153-.235-.567-.475-.489-.653-.497-.17-.008-.363-.009-.556-.009-.193 0-.508.072-.773.362-.266.291-1.015.992-1.015 2.418s1.039 2.801 1.185 3.018c.145.193 2.044 3.122 4.951 4.383.691.3 1.232.48 1.653.613.695.22 1.328.189 1.829.114.558-.083 1.718-.702 1.961-1.378.242-.677.242-1.256.17-1.378-.073-.122-.266-.193-.556-.339z"/>
                </svg>
                <span className="font-bold text-sm hidden sm:inline">WhatsApp</span>
              </a>
            )}
            <button
              onClick={() => setIsBookingOpen(true)}
              className="bg-primary text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-surface-tint transition-colors"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        vendorId={vendor._id}
        vendorName={displayName}
        vendorType={typeLabel}
        vendorImage={vendor.profileImage || ""}
      />

      <Footer />
    </div>
  );
}