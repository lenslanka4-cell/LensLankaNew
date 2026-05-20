"use client";

import React from "react";

export default function UserProfilePage() {
  return (
    <>
      {/* Header Section */}
      <header className="mb-8 mt-6 md:mt-12 text-center md:text-start">
        {/* <h2 className="font-headline-xl text-headline-xl text-primary mb-2 leading-tight">Account Settings</h2>
        <p className="text-secondary font-body-md text-sm md:text-body-lg">Refine your personal bridal journey and preferences.</p> */}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Form Sections */}
        <div className="lg:col-span-8 space-y-12">
          {/* 1. Profile Header & Avatar */}
          <section>
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-8 p-6 md:p-8 bg-surface-container shadow-sm rounded-xl">
              <div className="relative group">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-sm">
                  <img alt="Profile Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uhKYuPxht6N-0x3F5OAAtrsjR2gf1qNx4H_Oq42hUoem4-ExbDfYO8WQTp9jbsJVpjgSVZBLJTU5Own0icxOBylvVw7Jky2-vODwQe9eycCC_zJL7rtJG7aiBnWj3CZ4kXHINOR6zC7SI142LDvPXQmbcwcY7slzOSy6o4K5qCab1Z_Bxf6y7NXS8Czli30-pXB81QlRCCO55a2adShwkXv8RXIme9AZe-cEhFDvRAqA9pRH2qq-tudcRJ4AQhfgyoOwMMBOOvDkQ" />
                </div>
                <button className="absolute bottom-0 right-0 bg-primary text-white p-1.5 md:p-2 rounded-full shadow-lg hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[16px] md:text-[18px]">photo_camera</span>
                </button>
              </div>
              <div className="text-center md:text-left">
                <h3 className="font-headline-md text-headline-md text-on-surface">Elena Gilbert</h3>
                <p className="text-secondary font-body-md text-sm md:text-body-md">Member since November 2023</p>
                <div className="mt-4 flex gap-4 justify-center md:justify-start">
                  <button className="font-label-sm text-label-sm text-primary uppercase hover:underline">Change Photo</button>
                  <button className="font-label-sm text-label-sm text-error uppercase hover:underline">Remove</button>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Personal Information */}
          <section className="space-y-8">
            <div className="border-b border-outline-variant pb-4">
              <h4 className="font-headline-md text-headline-md text-on-surface">Personal Information</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="font-label-sm text-label-sm text-secondary block uppercase">Full Name</label>
                <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-body-md font-body-md transition-colors outline-none" type="text" defaultValue="Elena Gilbert" />
              </div>
              <div className="space-y-2">
                <label className="font-label-sm text-label-sm text-secondary block uppercase">Email Address</label>
                <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-body-md font-body-md transition-colors outline-none" type="email" defaultValue="elena.gilbert@example.com" />
              </div>
              <div className="space-y-2">
                <label className="font-label-sm text-label-sm text-secondary block uppercase">Phone Number</label>
                <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-body-md font-body-md transition-colors outline-none" type="tel" defaultValue="+94 77 123 4567" />
              </div>
              <div className="space-y-2">
                <label className="font-label-sm text-label-sm text-secondary block uppercase">Wedding Date</label>
                <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-body-md font-body-md transition-colors outline-none" type="date" defaultValue="2025-06-15" />
              </div>
            </div>
          </section>

          {/* 3. Account Settings */}
          <section className="space-y-8">
            <div className="border-b border-outline-variant pb-4">
              <h4 className="font-headline-md text-headline-md text-on-surface">Account & Security</h4>
            </div>
            <div className="space-y-10">
              {/* Password Change */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div className="space-y-1">
                  <p className="font-body-lg text-body-lg text-on-surface">Password</p>
                  <p className="text-secondary font-body-md text-body-md">Last changed 4 months ago</p>
                </div>
                <button className="font-label-sm text-label-sm text-primary border border-primary px-6 py-2 uppercase hover:bg-primary hover:text-white transition-all self-start">Update Password</button>
              </div>

              {/* Notifications */}
              <div className="space-y-6">
                <p className="font-body-lg text-body-lg text-on-surface">Notifications</p>
                <div className="space-y-4">
                  <label className="flex items-center gap-4 cursor-pointer">
                    <input defaultChecked className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary/20 accent-primary" type="checkbox" />
                    <span className="font-body-md text-body-md text-on-surface-variant">Email alerts for new messages from vendors</span>
                  </label>
                  <label className="flex items-center gap-4 cursor-pointer">
                    <input defaultChecked className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary/20 accent-primary" type="checkbox" />
                    <span className="font-body-md text-body-md text-on-surface-variant">Wedding checklist reminders and deadline alerts</span>
                  </label>
                  <label className="flex items-center gap-4 cursor-pointer">
                    <input className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary/20 accent-primary" type="checkbox" />
                    <span className="font-body-md text-body-md text-on-surface-variant">Promotional offers and luxury bridal curation news</span>
                  </label>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Action Buttons */}
          <div className="pt-12 flex flex-col sm:flex-row items-center justify-end gap-6 border-t border-outline-variant">
            <button className="font-label-sm text-label-sm text-secondary uppercase hover:text-primary transition-colors">Discard Changes</button>
            <button className="bg-[#1e1b18] text-[#fff8f5] px-10 py-4 font-label-sm text-label-sm uppercase tracking-widest hover:bg-on-surface-variant shadow-lg transition-all active:scale-95 w-full sm:w-auto">Save Changes</button>
          </div>
        </div>

        {/* Right Column: Contextual Card */}
        <aside className="lg:col-span-4 space-y-8 mt-12 lg:mt-0">
          <div className="bg-surface-container-high p-8 rounded-xl shadow-sm">
            <div className="aspect-[1.31] mb-6 overflow-hidden rounded-lg">
              <img alt="Wedding Inspiration" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uigSmQUnGDlUqRmKnSXd38WgNaUG9_mwgmUFF4sajg2-eJOjOTz5IhDOVoCZSv1nYmT89Xj2XkpjyOlrAX65XJHXMFNwc0J9n94rm50_evF4bNcz9jbect_mym9Icqryf484so55Xp2v9RKfejoQkZRCq3W-IkBuevlZ8DWdIoAso119zRCrkK0Vs04YOmqsBG4q3wGbLBzcnhCQRh8NOmp2SklDdAiQq1xrRWNfMu2upUuO7vDCA9PTMdrVJ9nGBgobVcCSpvv5B0" />
            </div>
            <h5 className="font-headline-md text-headline-md text-primary mb-3">Your Wedding Timeline</h5>
            <div className="space-y-4">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
                <div>
                  <p className="font-label-sm text-label-sm text-secondary uppercase">June 15, 2025</p>
                  <p className="font-body-md text-body-md">248 days remaining until the big day</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>done_all</span>
                <div>
                  <p className="font-label-sm text-label-sm text-secondary uppercase">Progress</p>
                  <p className="font-body-md text-body-md">45% of your checklist complete</p>
                </div>
              </div>
            </div>
            <button className="mt-8 w-full border border-primary text-primary py-3 font-label-sm text-label-sm uppercase hover:bg-primary hover:text-white transition-all">View Checklist</button>
          </div>
          <div className="p-8 bg-surface-container-lowest border border-outline-variant rounded-xl">
            <p className="font-headline-md text-headline-md text-on-surface mb-4 italic">Need help?</p>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">Our concierge team is available to assist with your personal information or vendor bookings.</p>
            <a className="flex items-center gap-2 text-primary font-label-sm text-label-sm uppercase group cursor-pointer">
              Contact Concierge
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
