"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

type Booking = {
  _id: string;
  vendorName: string;
  vendorType: string;
  packageName: string;
  vendorImage: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
};

type Tab = "upcoming" | "past" | "cancelled";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function BookingsPage() {
  const { token } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("upcoming");

  useEffect(() => {
    if (!token) return;
    const fetchBookings = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`${API_URL}/api/bookings`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch bookings");
        const data = await res.json();
        setBookings(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBookings();
  }, [token]);

  const now = new Date();

  const filtered = bookings.filter((b) => {
    const bookingDate = b.date ? new Date(b.date) : null;
    if (activeTab === "cancelled") return b.status === "cancelled";
    if (activeTab === "past") return b.status !== "cancelled" && bookingDate && bookingDate < now;
    // upcoming
    return b.status !== "cancelled" && (!bookingDate || bookingDate >= now);
  });

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "TBD";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric",
    });
  };

  const statusStyles: Record<string, string> = {
    confirmed: "bg-primary-container text-on-primary-container",
    pending: "bg-surface-container-highest text-on-surface-variant",
    cancelled: "bg-error-container text-on-error-container",
    completed: "bg-surface-container text-on-surface-variant",
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: "upcoming", label: "Upcoming" },
    { key: "past", label: "Past" },
    { key: "cancelled", label: "Cancelled" },
  ];

  return (
    <>
      <header className="mb-8 mt-6 md:mt-12" />

      <div className="space-y-6 overflow-x-auto">
        {/* Tabs */}
        <div className="flex items-center justify-between border-b border-outline-variant pb-4 overflow-x-auto">
          <div className="flex gap-6 font-label-sm tracking-widest uppercase min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`pb-2 transition-colors ${
                  activeTab === tab.key
                    ? "text-primary border-b-2 border-primary"
                    : "text-secondary hover:text-primary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* States */}
        {!token && (
          <p className="text-center text-secondary py-16 font-body-md">Please log in to view your bookings.</p>
        )}

        {token && isLoading && (
          <div className="flex justify-center py-20">
            <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
          </div>
        )}

        {token && !isLoading && error && (
          <p className="text-center text-error py-16 font-body-md">{error}</p>
        )}

        {token && !isLoading && !error && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <span className="material-symbols-outlined text-5xl text-outline">event_busy</span>
            <p className="font-headline-md text-on-surface-variant">No {activeTab} bookings</p>
            <p className="text-secondary font-body-md text-sm">Your {activeTab} bookings will appear here.</p>
          </div>
        )}

        {/* Bookings List */}
        {token && !isLoading && !error && filtered.length > 0 && (
          <div className="space-y-6">
            {filtered.map((booking) => (
              <div
                key={booking._id}
                className="bg-surface rounded-xl p-6 border border-outline-variant flex flex-col md:flex-row items-start md:items-center gap-6 hover:shadow-sm transition-shadow"
              >
                {/* Image */}
                <div className="w-full md:w-32 aspect-video md:aspect-square rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-high">
                  {booking.vendorImage ? (
                    <img
                      src={booking.vendorImage}
                      alt={booking.vendorName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-outline text-4xl">image</span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 space-y-2 w-full">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-headline-md text-headline-md text-on-surface">{booking.vendorName}</h3>
                      <p className="text-secondary font-body-md text-sm">
                        {booking.vendorType}{booking.packageName ? ` • ${booking.packageName}` : ""}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${statusStyles[booking.status]}`}>
                      {booking.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-2">
                    <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-[11px] uppercase tracking-wider">
                      <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                      {formatDate(booking.date)}
                    </div>
                    {(booking.startTime || booking.endTime) && (
                      <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-[11px] uppercase tracking-wider">
                        <span className="material-symbols-outlined text-[16px]">schedule</span>
                        {booking.startTime && booking.endTime
                          ? `${booking.startTime} - ${booking.endTime}`
                          : booking.startTime || "TBD"}
                      </div>
                    )}
                    {booking.location && (
                      <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-[11px] uppercase tracking-wider">
                        <span className="material-symbols-outlined text-[16px]">location_on</span>
                        {booking.location}
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-row md:flex-col gap-3 w-full md:w-auto border-t md:border-t-0 md:border-l border-outline-variant pt-4 md:pt-0 md:pl-6">
                  <button className="flex-1 md:flex-none border border-primary text-primary px-6 py-2 font-label-sm text-[11px] uppercase tracking-widest hover:bg-primary hover:text-white transition-colors">
                    Details
                  </button>
                  {booking.status === "confirmed" && (
                    <button className="flex-1 md:flex-none border border-outline text-secondary px-6 py-2 font-label-sm text-[11px] uppercase tracking-widest hover:border-primary hover:text-primary transition-colors">
                      Message
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}