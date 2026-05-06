"use client";

import React from "react";

export default function BookingsPage() {
  return (
    <>
      <header className="mb-8 mt-6 md:mt-12 md:mt-20">
        <h2 className="font-headline-xl text-headline-xl text-primary mb-2 leading-tight">Your Bookings</h2>
        <p className="text-secondary font-body-md text-sm md:text-body-lg">Manage your vendor reservations and upcoming appointments.</p>
      </header>

      <div className="space-y-6 overflow-x-auto">
        <div className="flex items-center justify-between border-b border-outline-variant pb-4 overflow-x-auto">
          <div className="flex gap-6 font-label-sm tracking-widest uppercase min-w-max">
            <button className="text-primary border-b-2 border-primary pb-2">Upcoming</button>
            <button className="text-secondary hover:text-primary transition-colors pb-2">Past</button>
            <button className="text-secondary hover:text-primary transition-colors pb-2">Cancelled</button>
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-6">
          {/* Confirmed Booking */}
          <div className="bg-surface rounded-xl p-6 border border-outline-variant flex flex-col md:flex-row items-start md:items-center gap-6 group hover:shadow-sm transition-shadow">
            <div className="w-full md:w-32 aspect-video md:aspect-square rounded-lg overflow-hidden flex-shrink-0">
               <img alt="Vendor" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uigSmQUnGDlUqRmKnSXd38WgNaUG9_mwgmUFF4sajg2-eJOjOTz5IhDOVoCZSv1nYmT89Xj2XkpjyOlrAX65XJHXMFNwc0J9n94rm50_evF4bNcz9jbect_mym9Icqryf484so55Xp2v9RKfejoQkZRCq3W-IkBuevlZ8DWdIoAso119zRCrkK0Vs04YOmqsBG4q3wGbLBzcnhCQRh8NOmp2SklDdAiQq1xrRWNfMu2upUuO7vDCA9PTMdrVJ9nGBgobVcCSpvv5B0" />
            </div>
            
            <div className="flex-1 space-y-2 w-full">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-headline-md text-headline-md text-on-surface">Aura Studios</h3>
                  <p className="text-secondary font-body-md text-sm">Photography • Editorial Gold Package</p>
                </div>
                <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Confirmed</span>
              </div>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-[11px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                  Oct 24, 2024
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-[11px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[16px]">schedule</span>
                  08:00 AM - 08:00 PM
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-[11px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[16px]">location_on</span>
                  Galle Fort
                </div>
              </div>
            </div>

            <div className="flex flex-row md:flex-col gap-3 w-full md:w-auto border-t md:border-t-0 md:border-l border-outline-variant pt-4 md:pt-0 md:pl-6">
               <button className="flex-1 md:flex-none border border-primary text-primary px-6 py-2 font-label-sm text-[11px] uppercase tracking-widest hover:bg-primary hover:text-white transition-colors">Details</button>
               <button className="flex-1 md:flex-none border border-outline text-secondary px-6 py-2 font-label-sm text-[11px] uppercase tracking-widest hover:border-primary hover:text-primary transition-colors">Message</button>
            </div>
          </div>

          {/* Pending Booking */}
          <div className="bg-surface rounded-xl p-6 border border-outline-variant flex flex-col md:flex-row items-start md:items-center gap-6 group hover:shadow-sm transition-shadow">
            <div className="w-full md:w-32 aspect-video md:aspect-square rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-high flex items-center justify-center">
               <span className="material-symbols-outlined text-outline text-4xl">image</span>
            </div>
            
            <div className="flex-1 space-y-2 w-full">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-headline-md text-headline-md text-on-surface">Luminary Collective</h3>
                  <p className="text-secondary font-body-md text-sm">Videography • Fine Art Collection</p>
                </div>
                <span className="bg-surface-container-highest text-on-surface-variant px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Pending</span>
              </div>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-[11px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                  Dec 12, 2024
                </div>
                 <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-[11px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[16px]">schedule</span>
                  TBD
                </div>
              </div>
            </div>

             <div className="flex flex-row md:flex-col gap-3 w-full md:w-auto border-t md:border-t-0 md:border-l border-outline-variant pt-4 md:pt-0 md:pl-6">
               <button className="flex-1 md:flex-none border border-primary text-primary px-6 py-2 font-label-sm text-[11px] uppercase tracking-widest hover:bg-primary hover:text-white transition-colors">Details</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
