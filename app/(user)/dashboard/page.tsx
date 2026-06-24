"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

type Booking = {
  _id: string;
  vendorName: string;
  vendorType: string;
  packageName: string;
  date: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
};

type Message = {
  _id: string;
  senderName: string;
  preview: string;
  time: string;
};

const statusStyles: Record<string, string> = {
  confirmed: "bg-primary-container text-on-primary-container",
  pending: "bg-surface-container-highest text-on-surface-variant",
  cancelled: "bg-error-container text-on-error-container",
  completed: "bg-surface-container text-on-surface-variant",
};

const vendorTypeIcon: Record<string, string> = {
  Photography: "photo_camera",
  Videography: "videocam",
  Florist: "local_florist",
  Catering: "restaurant",
  Music: "music_note",
};

export default function UserDashboardPage() {
  const { user, token } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [bookingsLoading, setBookingsLoading] = useState(true);

  const displayName = user ? `${user.firstName} ${user.lastName}`.trim() : "";

  const getInitials = (name: string) =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  useEffect(() => {
    if (!token) return;
    const fetchBookings = async () => {
      try {
        const res = await fetch(`${API_URL}/api/bookings`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        setBookings(data.slice(0, 2)); // show only 2 on dashboard
      } catch {
        setBookings([]);
      } finally {
        setBookingsLoading(false);
      }
    };
    fetchBookings();
  }, [token]);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "TBD";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "long", day: "numeric", year: "numeric",
    });
  };

  return (
    <>
      {/* Top App Bar */}
      <header className="flex justify-between items-start w-full mb-6 md:mb-8 mt-6 md:mt-0 md:h-32">
        <div className="flex-1 pr-4">
          <h2 className="font-headline-lg text-headline-lg text-primary leading-tight">Your Journey</h2>
          <p className="font-body-md text-secondary text-sm md:text-body-md mt-1">A curated overview of your wedding dreams.</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-surface-variant transition-colors">
            <span className="material-symbols-outlined text-[20px] md:text-[24px]">notifications</span>
          </button>
          <Link
            href="/profile"
            className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-primary-container border-2 border-primary-container flex items-center justify-center"
          >
            <span className="font-label-sm text-on-primary-container font-bold text-sm">
              {displayName ? getInitials(displayName) : "?"}
            </span>
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Planning Progress */}
        <section className="lg:col-span-12 mb-6">
          <div className="bg-surface-container-high rounded-xl p-5 md:p-8 soft-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 md:p-8 opacity-10">
              <span className="material-symbols-outlined text-[80px] md:text-[120px]">auto_awesome</span>
            </div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
              <div className="max-w-md">
                <h3 className="font-headline-md text-headline-md text-primary mb-2">Planning Progress</h3>
                <div className="w-full bg-surface-variant h-2 rounded-full mt-3 md:mt-4 mb-2">
                  <div className="bg-primary h-2 rounded-full w-[65%]"></div>
                </div>
                <span className="font-label-sm text-label-sm text-secondary">65% OF TASKS COMPLETED</span>
              </div>
              <div className="flex flex-wrap gap-2 md:gap-3">
                <div className="flex items-center gap-2 md:gap-3 bg-surface p-3 md:p-4 rounded-lg soft-shadow">
                  <span className="material-symbols-outlined text-primary text-[20px] md:text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span className="font-body-md text-sm md:text-body-md">Book Vendor</span>
                </div>
                <div className="flex items-center gap-2 md:gap-3 bg-surface p-3 md:p-4 rounded-lg soft-shadow opacity-60">
                  <span className="material-symbols-outlined text-outline text-[20px] md:text-[24px]">radio_button_unchecked</span>
                  <span className="font-body-md text-sm md:text-body-md">Finalize Venue</span>
                </div>
                <div className="flex items-center gap-2 md:gap-3 bg-surface p-3 md:p-4 rounded-lg soft-shadow opacity-60">
                  <span className="material-symbols-outlined text-outline text-[20px] md:text-[24px]">radio_button_unchecked</span>
                  <span className="font-body-md text-sm md:text-body-md">Engagement Shoot</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Left Column */}
        <div className="lg:col-span-7 space-y-12">
          {/* Bookings */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-headline-md text-headline-md text-primary">Your Bookings</h3>
              <Link href="/bookings" className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors">
                VIEW ALL
              </Link>
            </div>

            {bookingsLoading ? (
              <div className="flex justify-center py-10">
                <span className="material-symbols-outlined animate-spin text-primary text-3xl">progress_activity</span>
              </div>
            ) : bookings.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 gap-3 text-center bg-surface rounded-lg border border-outline-variant">
                <span className="material-symbols-outlined text-4xl text-outline">event_busy</span>
                <p className="text-secondary font-body-md text-sm">No bookings yet.</p>
                <Link href="/vendors" className="font-label-sm text-label-sm text-primary hover:underline uppercase tracking-widest text-[11px]">
                  Browse Vendors
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <Link
                    key={booking._id}
                    href="/bookings"
                    className="bg-surface rounded-lg p-4 md:p-6 border border-outline-variant hover:border-primary transition-colors flex flex-col md:flex-row items-start gap-4 md:gap-6 group cursor-pointer block"
                  >
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-surface-variant flex items-center justify-center flex-shrink-0 text-on-surface-variant">
                      <span className="material-symbols-outlined text-2xl md:text-3xl">
                        {vendorTypeIcon[booking.vendorType] ?? "store"}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-headline-md text-body-lg truncate pr-2">{booking.vendorName}</h4>
                        <span className={`px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[9px] md:text-[10px] font-bold tracking-widest uppercase shrink-0 ml-2 ${statusStyles[booking.status]}`}>
                          {booking.status}
                        </span>
                      </div>
                      <p className="font-body-md text-secondary text-xs md:text-sm">
                        {formatDate(booking.date)}{booking.packageName ? ` • ${booking.packageName}` : ""}
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors self-end md:self-auto">chevron_right</span>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* Recent Messages - kept as UI placeholder until messages API is ready */}
          <section>
            <h3 className="font-headline-md text-headline-md text-primary mb-6">Recent Conversations</h3>
            <div className="bg-surface-container-low rounded-xl p-2 space-y-1">
              <div className="flex flex-col items-center justify-center py-10 gap-3 text-center">
                <span className="material-symbols-outlined text-4xl text-outline">chat_bubble</span>
                <p className="text-secondary font-body-md text-sm">No recent conversations.</p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Saved Creatives - placeholder until favourites API is ready */}
        <div className="lg:col-span-5">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-headline-md text-headline-md text-primary">Saved Creatives</h3>
              <Link href="/favourites" className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors">
                VIEW ALL
              </Link>
            </div>
            <div className="flex flex-col items-center justify-center py-16 gap-3 text-center bg-surface rounded-lg border border-outline-variant">
              <span className="material-symbols-outlined text-4xl text-outline">favorite</span>
              <p className="text-secondary font-body-md text-sm">No saved creatives yet.</p>
              <Link href="/vendors" className="font-label-sm text-label-sm text-primary hover:underline uppercase tracking-widest text-[11px]">
                Browse Vendors
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}