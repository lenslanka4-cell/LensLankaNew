"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

const API_URL = "http://localhost:4000";

type Booking = {
  _id: string;
  user: { firstName: string; lastName: string; email?: string } | string;
  vendorType: string;
  packageName: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  notes: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
};

type Tab = "upcoming" | "past" | "cancelled";

const statusStyles: Record<string, string> = {
  confirmed: "bg-primary-container text-on-primary-container",
  pending: "bg-surface-container-highest text-on-surface-variant",
  cancelled: "bg-error-container text-on-error-container",
  completed: "bg-surface-container text-on-surface-variant",
};

function BookingDetailModal({
  booking,
  onClose,
  onStatusChange,
}: {
  booking: Booking;
  onClose: () => void;
  onStatusChange: (id: string, status: string) => void;
}) {
  const { token } = useAuth();
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  const clientName =
    typeof booking.user === "object"
      ? `${booking.user.firstName} ${booking.user.lastName}`
      : "Client";

  const clientEmail =
    typeof booking.user === "object" ? booking.user.email || "" : "";

  const formatDate = (d: string) =>
    d
      ? new Date(d).toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        })
      : "TBD";

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  const handleStatus = async (newStatus: string) => {
    setUpdating(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/bookings/${booking._id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      onStatusChange(booking._id, newStatus);
    } catch {
      setError("Failed to update booking status.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8">
      <div className="absolute inset-0 bg-inverse-surface/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface-container-lowest shadow-2xl rounded-xl">
        {/* Header */}
        <div className="sticky top-0 bg-surface-container-lowest z-10 border-b border-outline-variant px-6 py-5 flex justify-between items-center">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Booking Details</h2>
          <button onClick={onClose} className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Client Info */}
          <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-xl">
            <div className="w-14 h-14 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0">
              <span className="font-bold text-on-primary-container text-lg">{getInitials(clientName)}</span>
            </div>
            <div>
              <h3 className="font-headline-md text-on-surface">{clientName}</h3>
              {clientEmail && (
                <p className="text-secondary font-body-md text-sm">{clientEmail}</p>
              )}
            </div>
            <span className={`ml-auto px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${statusStyles[booking.status]}`}>
              {booking.status}
            </span>
          </div>

          {/* Booking Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <p className="font-label-sm text-[11px] text-secondary uppercase tracking-widest">Package</p>
              <p className="font-body-md text-on-surface">{booking.packageName || "—"}</p>
            </div>
            <div className="space-y-1">
              <p className="font-label-sm text-[11px] text-secondary uppercase tracking-widest">Service Type</p>
              <p className="font-body-md text-on-surface">{booking.vendorType || "—"}</p>
            </div>
            <div className="space-y-1">
              <p className="font-label-sm text-[11px] text-secondary uppercase tracking-widest">Date</p>
              <p className="font-body-md text-on-surface">{formatDate(booking.date)}</p>
            </div>
            <div className="space-y-1">
              <p className="font-label-sm text-[11px] text-secondary uppercase tracking-widest">Time</p>
              <p className="font-body-md text-on-surface">
                {booking.startTime && booking.endTime
                  ? `${booking.startTime} - ${booking.endTime}`
                  : "TBD"}
              </p>
            </div>
            {booking.location && (
              <div className="space-y-1 md:col-span-2">
                <p className="font-label-sm text-[11px] text-secondary uppercase tracking-widest">Location</p>
                <p className="font-body-md text-on-surface">{booking.location}</p>
              </div>
            )}
            {booking.notes && (
              <div className="space-y-1 md:col-span-2">
                <p className="font-label-sm text-[11px] text-secondary uppercase tracking-widest">Notes from Client</p>
                <p className="font-body-md text-on-surface bg-surface-container-low p-4 rounded-lg">{booking.notes}</p>
              </div>
            )}
          </div>

          {/* Status Actions */}
          {booking.status === "pending" && (
            <div className="border-t border-outline-variant pt-6">
              <p className="font-label-sm text-[11px] text-secondary uppercase tracking-widest mb-4">Update Status</p>
              {error && <p className="text-error text-sm mb-3">{error}</p>}
              <div className="flex gap-3">
                <button
                  onClick={() => handleStatus("confirmed")}
                  disabled={updating}
                  className="flex-1 bg-primary text-on-primary py-3 font-label-sm text-[11px] uppercase tracking-widest hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  {updating ? "Updating..." : "Confirm Booking"}
                </button>
                <button
                  onClick={() => handleStatus("cancelled")}
                  disabled={updating}
                  className="flex-1 border border-error text-error py-3 font-label-sm text-[11px] uppercase tracking-widest hover:bg-error hover:text-white transition-colors disabled:opacity-50"
                >
                  Decline
                </button>
              </div>
            </div>
          )}

          {booking.status === "confirmed" && (
            <div className="border-t border-outline-variant pt-6">
              <p className="font-label-sm text-[11px] text-secondary uppercase tracking-widest mb-4">Update Status</p>
              <div className="flex gap-3">
                <button
                  onClick={() => handleStatus("completed")}
                  disabled={updating}
                  className="flex-1 bg-primary text-on-primary py-3 font-label-sm text-[11px] uppercase tracking-widest hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  {updating ? "Updating..." : "Mark as Completed"}
                </button>
                <button
                  onClick={() => handleStatus("cancelled")}
                  disabled={updating}
                  className="flex-1 border border-error text-error py-3 font-label-sm text-[11px] uppercase tracking-widest hover:bg-error hover:text-white transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function VendorBookingsPage() {
  const { token } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("upcoming");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (!token) return;
    fetch(`${API_URL}/api/bookings/vendor`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((data) => setBookings(Array.isArray(data) ? data : []))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, [token]);

  const handleStatusChange = (id: string, status: string) => {
    setBookings((prev) =>
      prev.map((b) => (b._id === id ? { ...b, status: status as Booking["status"] } : b))
    );
    setSelectedBooking((prev) =>
      prev?._id === id ? { ...prev, status: status as Booking["status"] } : prev
    );
  };

  const now = new Date();
  const filtered = bookings.filter((b) => {
    const d = b.date ? new Date(b.date) : null;
    if (activeTab === "cancelled") return b.status === "cancelled";
    if (activeTab === "past") return b.status !== "cancelled" && d && d < now;
    return b.status !== "cancelled" && (!d || d >= now);
  });

  const formatDate = (d: string) =>
    d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "TBD";

  const getClientName = (b: Booking) =>
    typeof b.user === "object" ? `${b.user.firstName} ${b.user.lastName}` : "Client";

  const getInitials = (name: string) =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  const tabs: { key: Tab; label: string }[] = [
    { key: "upcoming", label: "Upcoming" },
    { key: "past", label: "Past" },
    { key: "cancelled", label: "Cancelled" },
  ];

  return (
    <>
      <header className="mb-8 mt-6 md:mt-12" />

      <div className="space-y-6 overflow-x-auto">
        <div className="flex items-center justify-between border-b border-outline-variant pb-4 overflow-x-auto">
          <div className="flex gap-6 font-label-sm tracking-widest uppercase min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`pb-2 transition-colors ${activeTab === tab.key ? "text-primary border-b-2 border-primary" : "text-secondary hover:text-primary"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <span className="material-symbols-outlined text-5xl text-outline">event_busy</span>
            <p className="font-headline-md text-on-surface-variant">No {activeTab} bookings</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filtered.map((booking) => (
              <div key={booking._id} className="bg-surface rounded-xl p-6 border border-outline-variant flex flex-col md:flex-row items-start md:items-center gap-6 hover:shadow-sm transition-shadow">
                <div className="w-full md:w-32 aspect-video md:aspect-square rounded-lg overflow-hidden flex-shrink-0 bg-primary-container flex items-center justify-center">
                  <span className="font-headline-lg text-on-primary-container font-bold text-2xl">
                    {getInitials(getClientName(booking))}
                  </span>
                </div>

                <div className="flex-1 space-y-2 w-full">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-headline-md text-headline-md text-on-surface">{getClientName(booking)}</h3>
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
                    {booking.location && (
                      <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-[11px] uppercase tracking-wider">
                        <span className="material-symbols-outlined text-[16px]">location_on</span>
                        {booking.location}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-row md:flex-col gap-3 w-full md:w-auto border-t md:border-t-0 md:border-l border-outline-variant pt-4 md:pt-0 md:pl-6">
                  <button
                    onClick={() => setSelectedBooking(booking)}
                    className="flex-1 md:flex-none border border-primary text-primary px-6 py-2 font-label-sm text-[11px] uppercase tracking-widest hover:bg-primary hover:text-white transition-colors"
                  >
                    Details
                  </button>
                  <button className="flex-1 md:flex-none border border-outline text-secondary px-6 py-2 font-label-sm text-[11px] uppercase tracking-widest hover:border-primary hover:text-primary transition-colors">
                    Message Client
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedBooking && (
        <BookingDetailModal
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </>
  );
}