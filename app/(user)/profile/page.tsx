"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export default function CustomerProfilePage() {
  const { user, token } = useAuth();

  const [firstName, setFirstName] = useState(user?.firstName ?? "");
  const [lastName, setLastName] = useState(user?.lastName ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState("");

  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [saveError, setSaveError] = useState<string | null>(null);

  async function handleSave() {
    if (!user || !token) return;
    setSaveStatus("saving");
    setSaveError(null);

    try {
      const res = await fetch(`${API_URL}/api/users/${user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ firstName, lastName, email, phone }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message ?? "Save failed.");
      }

      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 2500);
    } catch (err: any) {
      setSaveError(err.message ?? "Something went wrong while saving.");
      setSaveStatus("error");
    }
  }

  return (
    <div className="flex flex-col gap-12 pb-12 mt-6 md:mt-12">
      <section className="max-w-2xl">
        <h1 className="font-headline-lg text-headline-lg text-on-surface mb-2">My Profile</h1>
        <p className="text-body-md font-body-md text-on-surface-variant">
          Manage your personal details and contact information.
        </p>
      </section>

      <section className="bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-shadow border border-surface-container max-w-2xl">
        <div className="flex items-center gap-6 mb-10">
          <div className="w-20 h-20 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-headline-md text-headline-md">
            {firstName?.[0]?.toUpperCase() ?? "U"}
            {lastName?.[0]?.toUpperCase() ?? ""}
          </div>
          <div>
            <p className="font-headline-md text-headline-md text-on-surface">
              {firstName} {lastName}
            </p>
            <p className="text-body-sm font-body-sm text-on-surface-variant">Customer Account</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
              First Name
            </label>
            <input
              className="bg-surface-container-low border border-outline-variant/30 rounded px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-body-md outline-none"
              type="text"
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
              Last Name
            </label>
            <input
              className="bg-surface-container-low border border-outline-variant/30 rounded px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-body-md outline-none"
              type="text"
              value={lastName}
              onChange={e => setLastName(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
              Email
            </label>
            <input
              className="bg-surface-container-low border border-outline-variant/30 rounded px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-body-md outline-none"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
              Phone Number
            </label>
            <input
              className="bg-surface-container-low border border-outline-variant/30 rounded px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-body-md outline-none"
              type="tel"
              placeholder="e.g. 077 123 4567"
              value={phone}
              onChange={e => setPhone(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-4 mt-10">
          <button
            className="bg-primary text-white px-8 py-3 rounded-lg font-label-sm text-label-sm tracking-[0.15em] uppercase hover:brightness-110 transition-all disabled:opacity-50"
            type="button"
            disabled={saveStatus === "saving"}
            onClick={handleSave}
          >
            {saveStatus === "saving" ? "Saving…" : "Save Changes"}
          </button>

          {saveStatus === "saved" && (
            <span className="text-green-600 text-body-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              Saved
            </span>
          )}
          {saveStatus === "error" && (
            <span className="text-error text-body-sm">{saveError}</span>
          )}
        </div>
      </section>
    </div>
  );
}