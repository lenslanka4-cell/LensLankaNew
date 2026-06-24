"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

interface Package {
  value: string;
  label: string;
  description: string;
  price: string;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  vendorId: string;
  vendorName: string;
  vendorType: string;
  vendorImage?: string;
  packages?: Package[];
}

const defaultPackages: Package[] = [
  { value: "full", label: "Full Day Coverage", description: "12 hours of coverage, 2 photographers, premium album.", price: "RS. 450,000" },
  { value: "half", label: "Half Day", description: "6 hours of coverage, 1 photographer, digital gallery.", price: "RS. 220,000" },
  { value: "pre", label: "Pre-shoot Package", description: "3 hour outdoor session, 30 edited high-res images.", price: "RS. 85,000" },
];

export default function BookingModal({
  isOpen,
  onClose,
  vendorId,
  vendorName,
  vendorType,
  vendorImage = "",
  packages = defaultPackages,
}: BookingModalProps) {
  const { user, token } = useAuth();
  const router = useRouter();

  const [selectedPackage, setSelectedPackage] = useState(packages[0].value);
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const selectedPkg = packages.find((p) => p.value === selectedPackage);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!user || !token) {
      router.push("/login");
      return;
    }

    if (!date) {
      setError("Please select a wedding date.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          vendor: vendorId,
          vendorName,
          vendorType,
          vendorImage,
          packageName: selectedPkg?.label ?? selectedPackage,
          date,
          notes,
          status: "pending",
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to send booking request.");
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setError("");
    setDate("");
    setNotes("");
    setSelectedPackage(packages[0].value);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-inverse-surface/60 backdrop-blur-sm" onClick={handleClose} />

      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface-container-lowest shadow-2xl animate-in fade-in">
        {/* Header */}
        <div className="sticky top-0 bg-surface-container-lowest z-10 border-b border-outline-variant/30 px-6 md:px-8 py-5 md:py-6 flex justify-between items-center">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Request a Booking</h2>
          <button onClick={handleClose} className="text-on-surface-variant hover:text-primary transition-colors p-2 -mr-2">
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
        </div>

        <div className="p-6 md:p-8">
          {/* Success State */}
          {success ? (
            <div className="flex flex-col items-center justify-center py-16 gap-6 text-center">
              <span className="material-symbols-outlined text-6xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              <div>
                <h3 className="font-headline-md text-on-surface mb-2">Booking Request Sent!</h3>
                <p className="text-on-surface-variant font-body-md">
                  Your request has been sent to <strong>{vendorName}</strong>. They will get back to you shortly.
                </p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => router.push("/bookings")}
                  className="bg-primary text-on-primary px-8 py-3 font-label-sm text-[11px] uppercase tracking-widest"
                >
                  View My Bookings
                </button>
                <button
                  onClick={handleClose}
                  className="border border-outline text-secondary px-8 py-3 font-label-sm text-[11px] uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form className="space-y-8 md:space-y-10" onSubmit={handleSubmit}>
              {/* Not logged in warning */}
              {!user && (
                <div className="bg-error-container text-on-error-container px-4 py-3 text-sm font-body-md">
                  You need to <a href="/login" className="underline font-bold">sign in</a> to request a booking.
                </div>
              )}

              {/* Wedding Date */}
              <div className="space-y-3">
                <label className="font-label-sm text-label-sm text-on-surface-variant tracking-[0.2em] uppercase">
                  Wedding Date
                </label>
                <div className="relative">
                  <input
                    className="w-full bg-surface-container-low border-outline-variant border py-3 md:py-4 px-4 md:px-6 font-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                  <span className="material-symbols-outlined absolute right-4 md:right-6 top-1/2 -translate-y-1/2 text-primary pointer-events-none">
                    calendar_month
                  </span>
                </div>
              </div>

              {/* Package Selection */}
              <div className="space-y-3">
                <label className="font-label-sm text-label-sm text-on-surface-variant tracking-[0.2em] uppercase">
                  Select Package
                </label>
                <div className="grid grid-cols-1 gap-3 md:gap-4">
                  {packages.map((pkg) => (
                    <label
                      key={pkg.value}
                      className={`relative flex items-center p-4 md:p-6 border cursor-pointer transition-all bg-surface hover:bg-surface-container-low ${
                        selectedPackage === pkg.value ? "border-primary" : "border-outline-variant hover:border-primary-container"
                      }`}
                    >
                      <input
                        checked={selectedPackage === pkg.value}
                        onChange={() => setSelectedPackage(pkg.value)}
                        className="h-4 w-4 md:h-5 md:w-5 text-primary focus:ring-primary border-outline-variant"
                        name="package"
                        type="radio"
                        value={pkg.value}
                      />
                      <div className="ml-4 md:ml-6 flex-1">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-2">
                          <div>
                            <span className="font-headline-md text-on-surface block">{pkg.label}</span>
                            <p className="text-on-surface-variant font-body-md mt-1">{pkg.description}</p>
                          </div>
                          <span className="font-label-sm text-label-sm text-primary whitespace-nowrap sm:ml-4">{pkg.price}</span>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Special Requests */}
              <div className="space-y-3">
                <label className="font-label-sm text-label-sm text-on-surface-variant tracking-[0.2em] uppercase">
                  Special Requests &amp; Notes
                </label>
                <textarea
                  className="w-full bg-surface-container-low border-outline-variant border py-3 md:py-4 px-4 md:px-6 font-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none min-h-[100px] md:min-h-[120px]"
                  placeholder="Tell us about your vision, specific locations, or any cultural traditions..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              {/* Error */}
              {error && (
                <p className="text-error text-sm font-body-md">{error}</p>
              )}

              {/* Footer */}
              <div className="pt-6 border-t border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
                <div className="flex items-center gap-3 text-on-surface-variant/70">
                  <span className="material-symbols-outlined text-[20px]">verified</span>
                  <p className="font-label-sm text-[11px] uppercase tracking-wider">Quality Guarantee Protected</p>
                </div>
                <button
                  className="w-full md:w-auto bg-primary text-on-primary px-10 md:px-12 py-4 md:py-5 font-label-sm text-label-sm uppercase tracking-[0.2em] shadow-xl hover:bg-on-primary-container transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={loading || !user}
                >
                  {loading ? "Sending..." : "Send Booking Request"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}