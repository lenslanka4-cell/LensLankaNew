"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const API_URL = "http://localhost:4000";

type Booking = {
  _id: string;
  user: { firstName: string; lastName: string } | string;
  packageName: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
};

const statusStyles: Record<string, string> = {
  confirmed: "bg-primary-container text-on-primary-container",
  pending: "bg-surface-container-highest text-on-surface-variant",
  cancelled: "bg-error-container text-on-error-container",
  completed: "bg-surface-container text-on-surface-variant",
};

export default function VendorDashboardPage() {
  const { user, token } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const displayName = user ? `${user.firstName} ${user.lastName}`.trim() : "Vendor";

  useEffect(() => {
    if (!token) return;
    fetch(`${API_URL}/api/bookings/vendor`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((data) => setBookings(Array.isArray(data) ? data.slice(0, 2) : []))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, [token]);

  const formatDate = (d: string) =>
    d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "TBD";

  const getClientName = (b: Booking) =>
    typeof b.user === "object" ? `${b.user.firstName} ${b.user.lastName}` : "Client";

  return (
    <>
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center w-full mb-6 md:mb-8 mt-6 md:mt-0 md:h-20 gap-4">
        <div className="flex flex-col">
          <p className="font-label-sm text-label-sm text-primary uppercase tracking-widest">Dashboard</p>
          <h2 className="font-headline-md text-headline-md text-on-surface">Welcome back, {displayName}</h2>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-surface-container rounded-full">
            <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Account Status: Active</span>
          </div>
          <div className="flex gap-4">
            <button className="material-symbols-outlined text-secondary hover:text-primary transition-colors">notifications</button>
          </div>
        </div>
      </header>

      {/* Analytics — static for now, wire up when analytics API is ready */}
      <section className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-low p-6 md:p-8 rounded-xl soft-shadow flex flex-col justify-between">
          <div>
            <p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-2">Total Bookings</p>
            <h3 className="font-headline-lg text-headline-lg text-on-surface">{bookings.length}</h3>
          </div>
          <div className="mt-6 flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-[18px]">event_available</span>
            <span className="font-label-sm text-label-sm">Active bookings</span>
          </div>
        </div>
        <div className="bg-surface-container-low p-6 md:p-8 rounded-xl soft-shadow flex flex-col justify-between">
          <div>
            <p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-2">Profile Views</p>
            <h3 className="font-headline-lg text-headline-lg text-on-surface">—</h3>
          </div>
          <div className="mt-6 flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-[18px]">visibility</span>
            <span className="font-label-sm text-label-sm">Analytics coming soon</span>
          </div>
        </div>
        <div className="bg-surface-container-low p-6 md:p-8 rounded-xl soft-shadow flex flex-col justify-between">
          <div>
            <p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-2">Average Rating</p>
            <h3 className="font-headline-lg text-headline-lg text-on-surface">—</h3>
          </div>
          <p className="mt-6 font-label-sm text-label-sm text-secondary">Reviews coming soon</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2 space-y-12">
          {/* Upcoming Bookings */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h4 className="font-headline-md text-headline-md text-on-surface">Upcoming Bookings</h4>
              <Link href="/vendor/bookings" className="text-primary font-label-sm text-label-sm uppercase hover:underline">View All</Link>
            </div>

            {loading ? (
              <div className="flex justify-center py-10">
                <span className="material-symbols-outlined animate-spin text-primary text-3xl">progress_activity</span>
              </div>
            ) : bookings.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 gap-3 text-center bg-surface rounded-lg border border-outline-variant">
                <span className="material-symbols-outlined text-4xl text-outline">event_busy</span>
                <p className="text-secondary font-body-md text-sm">No upcoming bookings yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((b) => (
                  <div key={b._id} className="flex items-center gap-4 md:gap-6 bg-surface-container p-4 md:p-6 rounded-xl border border-outline-variant">
                    <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-bold text-on-primary-container text-sm">
                        {getClientName(b).split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="font-headline-md text-body-lg text-on-surface truncate">{getClientName(b)}</h5>
                      <p className="font-body-md text-label-sm text-secondary truncate">
                        {b.packageName} • {formatDate(b.date)}
                        {b.location ? ` • ${b.location}` : ""}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shrink-0 ${statusStyles[b.status]}`}>
                      {b.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="space-y-8">
          <PromoBanner />
        </aside>
      </div>
    </>
  );
}

function PromoBanner() {
  return (
    <div className="relative h-64 rounded-xl overflow-hidden group">
      <img className="w-full h-full object-cover" alt="Promote Studio" src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
        <p className="font-label-sm text-label-sm text-white/70 uppercase tracking-[0.2em] mb-2">Promote Studio</p>
        <h5 className="font-headline-md text-white mb-4">Reach 5x more couples with Premium Spotlight.</h5>
        <Link href="/vendor/packages" className="bg-white text-on-surface font-label-sm text-label-sm py-2 px-6 rounded-sm uppercase tracking-widest hover:bg-primary hover:text-white transition-colors self-start">
          Upgrade Plan
        </Link>
      </div>
    </div>
  );
}