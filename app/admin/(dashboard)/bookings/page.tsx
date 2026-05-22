"use client";

import React from "react";

export default function BookingsPage() {
  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6 md:mb-10">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Booking Management</h2>
          <p className="font-body-md text-on-surface-variant mt-1 opacity-70">Oversee and resolve booking operations across your studio network.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-3 border border-outline-variant text-on-surface-variant font-label-sm text-label-sm rounded-lg hover:bg-surface-container transition-colors active:scale-95">
            <span className="material-symbols-outlined text-[18px]">calendar_today</span>
            CALENDAR VIEW
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-inverse-surface text-inverse-on-surface font-label-sm text-label-sm rounded-lg hover:opacity-90 transition-all shadow-sm active:scale-95">
            <span className="material-symbols-outlined text-[18px]">add</span>
            MANUAL BOOKING
          </button>
        </div>
      </div>

      {/* Metrics Bar */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_24px_rgba(119,86,83,0.03)] flex flex-col gap-1 border border-surface-variant/30">
          <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Total Bookings (YTD)</span>
          <div className="flex items-end justify-between">
            <p className="font-headline-md text-headline-md text-on-surface">3,842</p>
            <span className="text-primary text-[12px] font-bold">+18% <span className="material-symbols-outlined text-[14px] align-middle">trending_up</span></span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_24px_rgba(119,86,83,0.03)] flex flex-col gap-1 border border-surface-variant/30">
          <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Pending Confirmation</span>
          <div className="flex items-end justify-between">
            <p className="font-headline-md text-headline-md text-primary">46</p>
            <span className="material-symbols-outlined text-primary text-[20px]">hourglass_empty</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_24px_rgba(119,86,83,0.03)] flex flex-col gap-1 border border-surface-variant/30">
          <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Disputed / Issues</span>
          <div className="flex items-end justify-between">
            <p className="font-headline-md text-headline-md text-error">3</p>
            <span className="material-symbols-outlined text-error text-[20px]">warning</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_24px_rgba(119,86,83,0.03)] flex flex-col gap-1 border border-surface-variant/30">
          <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Completion Rate</span>
          <div className="flex items-end justify-between">
            <p className="font-headline-md text-headline-md text-on-surface">94%</p>
            <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>task_alt</span>
          </div>
        </div>
      </section>

      {/* Table Actions Filter */}
      <div className="bg-surface-container-lowest p-3 md:p-4 rounded-t-xl border-x border-t border-surface-variant/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1 max-w-full sm:max-w-md w-full relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
          <input className="w-full pl-12 pr-4 py-2 bg-surface-container-low border border-surface-variant/30 rounded-lg focus:ring-1 ring-primary/30 focus:border-primary/30 outline-none text-body-md" placeholder="Search by booking ID or client..." type="text"/>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative group flex-1 sm:flex-none">
            <button className="flex items-center gap-2 px-4 py-2 bg-surface border border-surface-variant/30 rounded-lg font-body-md text-on-surface-variant hover:bg-surface-container transition-colors w-full sm:w-auto">
              <span className="material-symbols-outlined text-[18px]">filter_list</span>
              Filter: Status
              <span className="material-symbols-outlined text-[18px]">expand_more</span>
            </button>
          </div>
          <div className="relative group flex-1 sm:flex-none">
            <button className="flex items-center gap-2 px-4 py-2 bg-surface border border-surface-variant/30 rounded-lg font-body-md text-on-surface-variant hover:bg-surface-container transition-colors w-full sm:w-auto">
              <span className="material-symbols-outlined text-[18px]">date_range</span>
              Date Range
              <span className="material-symbols-outlined text-[18px]">expand_more</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Table Body */}
      <div className="bg-surface-container-lowest border border-surface-variant/30 overflow-x-auto shadow-[0_8px_32px_rgba(119,86,83,0.02)]">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead className="bg-surface-container-low border-b border-surface-variant/30">
            <tr>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Booking Info</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Client &amp; Vendor</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Package</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Status</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Payment</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-variant/20">
            {/* Row 1 */}
            <tr className="hover:bg-surface-container-low/30 transition-colors group">
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex flex-col">
                  <span className="font-body-md text-[14px] font-bold text-on-surface">#BK-2409-1A2B</span>
                  <span className="text-[12px] text-on-surface-variant opacity-70 mt-0.5">Oct 12, 2024 • 14:00</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex flex-col">
                  <span className="font-body-md text-[14px] text-on-surface">Eleanor &amp; James</span>
                  <span className="text-[12px] text-primary font-bold mt-0.5">→ Aiden Thorne</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex flex-col">
                  <span className="font-body-md text-[14px] text-on-surface">Premium Wedding</span>
                  <span className="text-[12px] text-on-surface-variant opacity-70 mt-0.5">Full Day Coverage</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="flex items-center gap-1.5 text-[#0277bd] bg-[#e1f5fe] px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0277bd]"></span>
                  Confirmed
                </span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex flex-col">
                  <span className="font-body-md text-[14px] font-bold text-on-surface">$4,200</span>
                  <span className="text-[10px] text-[#2e7d32] uppercase tracking-widest mt-0.5 font-bold">Paid</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-right">
                <div className="flex justify-end gap-1 ">
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors" title="View Details"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors" title="Message Parties"><span className="material-symbols-outlined text-[20px]">chat</span></button>
                </div>
              </td>
            </tr>

            {/* Row 2 */}
            <tr className="hover:bg-surface-container-low/30 transition-colors group bg-error-container/5 border-l-4 border-l-error">
              <td className="px-3 md:px-6 py-3 md:py-5 pl-5">
                <div className="flex flex-col">
                  <span className="font-body-md text-[14px] font-bold text-on-surface">#BK-2409-7X8Y</span>
                  <span className="text-[12px] text-on-surface-variant opacity-70 mt-0.5">Oct 15, 2024 • 09:00</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex flex-col">
                  <span className="font-body-md text-[14px] text-on-surface">Sophia Martinez</span>
                  <span className="text-[12px] text-primary font-bold mt-0.5">→ Elena Rossi</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex flex-col">
                  <span className="font-body-md text-[14px] text-on-surface">Engagement Shoot</span>
                  <span className="text-[12px] text-on-surface-variant opacity-70 mt-0.5">4 Hours Location</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="flex items-center gap-1.5 text-error bg-error-container/30 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide w-fit">
                  <span className="material-symbols-outlined text-[12px]">warning</span>
                  Disputed
                </span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex flex-col">
                  <span className="font-body-md text-[14px] font-bold text-on-surface">$1,500</span>
                  <span className="text-[10px] text-on-surface-variant uppercase tracking-widest mt-0.5 font-bold">50% Deposit</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-right">
                <div className="flex justify-end gap-1 ">
                  <button className="p-2 bg-error text-on-error rounded-lg transition-colors text-[12px] font-bold px-3">RESOLVE</button>
                </div>
              </td>
            </tr>

            {/* Row 3 */}
            <tr className="hover:bg-surface-container-low/30 transition-colors group">
              <td className="px-3 md:px-6 py-3 md:py-5 border-b-0">
                <div className="flex flex-col">
                  <span className="font-body-md text-[14px] font-bold text-on-surface">#BK-2410-9M3N</span>
                  <span className="text-[12px] text-on-surface-variant opacity-70 mt-0.5">Nov 04, 2024 • 10:00</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 border-b-0">
                <div className="flex flex-col">
                  <span className="font-body-md text-[14px] text-on-surface">Liam &amp; Noah</span>
                  <span className="text-[12px] text-primary font-bold mt-0.5">→ Marcus Grey</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 border-b-0">
                <div className="flex flex-col">
                  <span className="font-body-md text-[14px] text-on-surface">Destination Elite</span>
                  <span className="text-[12px] text-on-surface-variant opacity-70 mt-0.5">3 Days Coverage</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 border-b-0">
                <span className="flex items-center gap-1.5 text-[#ed6c02] bg-[#fff3e0] px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ed6c02]"></span>
                  Pending Vendor
                </span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 border-b-0">
                <div className="flex flex-col">
                  <span className="font-body-md text-[14px] font-bold text-on-surface">$8,500</span>
                  <span className="text-[10px] text-[#ed6c02] uppercase tracking-widest mt-0.5 font-bold">Awaiting Escrow</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-right border-b-0">
                <div className="flex justify-end gap-1 ">
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors" title="View Details"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors" title="Remind Vendor"><span className="material-symbols-outlined text-[20px]">notifications_active</span></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="bg-surface-container-low p-3 md:p-4 rounded-b-xl border-x border-b border-surface-variant/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-body-md text-on-surface-variant opacity-70 text-sm sm:text-base">Showing 1 to 3 of 3,842 bookings</span>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-surface rounded-lg text-on-surface-variant disabled:opacity-30 disabled:cursor-not-allowed">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <div className="flex gap-1">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-on-primary font-bold">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface transition-colors text-on-surface-variant">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface transition-colors text-on-surface-variant">3</button>
            <span className="w-10 h-10 flex items-center justify-center text-on-surface-variant opacity-50">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface transition-colors text-on-surface-variant">385</button>
          </div>
          <button className="p-2 hover:bg-surface rounded-lg text-on-surface-variant">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}
