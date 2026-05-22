"use client";

import React from "react";

export default function AdminVendorsPage() {
  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6 md:mb-10">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Vendor Management</h2>
          <p className="font-body-md text-on-surface-variant mt-1 opacity-70">Oversee your curated network of luxury photography and wedding professionals.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-3 border border-error-container bg-error-container/20 text-error font-label-sm text-label-sm rounded-lg hover:bg-error-container/40 transition-colors active:scale-95">
            <span className="material-symbols-outlined text-[18px]">priority_high</span>
            PENDING APPROVALS (12)
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-inverse-surface text-inverse-on-surface font-label-sm text-label-sm rounded-lg hover:opacity-90 transition-all shadow-sm active:scale-95">
            <span className="material-symbols-outlined text-[18px]">add</span>
            ADD NEW VENDOR
          </button>
        </div>
      </div>

      {/* Metrics Bar */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_24px_rgba(119,86,83,0.03)] flex flex-col gap-1 border border-surface-variant/30">
          <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Total Vendors</span>
          <div className="flex items-end justify-between">
            <p className="font-headline-md text-headline-md text-on-surface">248</p>
            <span className="text-primary text-[12px] font-bold">+4% <span className="material-symbols-outlined text-[14px] align-middle">trending_up</span></span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_24px_rgba(119,86,83,0.03)] flex flex-col gap-1 border border-surface-variant/30">
          <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Verified Vendors</span>
          <div className="flex items-end justify-between">
            <p className="font-headline-md text-headline-md text-on-surface">192</p>
            <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_24px_rgba(119,86,83,0.03)] flex flex-col gap-1 border border-surface-variant/30">
          <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Pending Approvals</span>
          <div className="flex items-end justify-between">
            <p className="font-headline-md text-headline-md text-error">12</p>
            <span className="material-symbols-outlined text-error text-[20px]">notification_important</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_24px_rgba(119,86,83,0.03)] flex flex-col gap-1 border border-surface-variant/30">
          <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Top Rated Vendors</span>
          <div className="flex items-end justify-between">
            <p className="font-headline-md text-headline-md text-on-surface">46</p>
            <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          </div>
        </div>
      </section>

      {/* Table Actions Filter */}
      <div className="bg-surface-container-lowest p-3 md:p-4 rounded-t-xl border-x border-t border-surface-variant/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1 max-w-full sm:max-w-md w-full relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
          <input className="w-full pl-12 pr-4 py-2 bg-surface-container-low border border-surface-variant/30 rounded-lg focus:ring-1 ring-primary/30 focus:border-primary/30 outline-none text-body-md" placeholder="Search vendors by business name..." type="text"/>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative group flex-1 sm:flex-none">
            <button className="flex items-center gap-2 px-4 py-2 bg-surface border border-surface-variant/30 rounded-lg font-body-md text-on-surface-variant hover:bg-surface-container transition-colors w-full sm:w-auto">
              <span className="material-symbols-outlined text-[18px]">filter_list</span>
              Filter: Category
              <span className="material-symbols-outlined text-[18px]">expand_more</span>
            </button>
          </div>
          <div className="relative group flex-1 sm:flex-none">
            <button className="flex items-center gap-2 px-4 py-2 bg-surface border border-surface-variant/30 rounded-lg font-body-md text-on-surface-variant hover:bg-surface-container transition-colors w-full sm:w-auto">
              <span className="material-symbols-outlined text-[18px]">sort</span>
              Sort: Rating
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
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Business</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Contact</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Category</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Status</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Rating</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-variant/20">
            {/* Row 1 */}
            <tr className="hover:bg-surface-container-low/30 transition-colors group">
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex items-center gap-3">
<<<<<<< HEAD
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-variant">
                    <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80" alt="Serendib Studios" />
=======
                  <div className="w-10 h-10 rounded-lg bg-surface-variant flex items-center justify-center text-on-surface-variant">
                    <span className="material-symbols-outlined text-xl">photo_camera</span>
>>>>>>> frontend
                  </div>
                  <div>
                    <p className="font-headline-md text-[16px] text-on-surface">Serendib Studios</p>
                    <p className="font-label-sm text-[10px] text-on-surface-variant opacity-60">Colombo, LK</p>
                  </div>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <p className="text-body-md text-on-surface">Arjun Perera</p>
                <p className="text-[12px] text-on-surface-variant opacity-60">arjun@serendib.com</p>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="bg-surface-container-highest px-3 py-1 rounded-full text-[12px] font-medium text-tertiary">Photography</span>
                <p className="text-[10px] text-primary font-bold uppercase mt-1">Premium Plan</p>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="flex items-center gap-1.5 text-[#2e7d32] bg-[#e8f5e9] px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2e7d32]"></span>
                  Verified
                </span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-primary text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="font-bold text-on-surface text-body-md">4.9</span>
                  <span className="text-on-surface-variant text-[12px] opacity-60">(124)</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-right">
                <div className="flex justify-end gap-1 ">
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors" title="View Portfolio"><span className="material-symbols-outlined text-[20px]">image</span></button>
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors" title="Settings"><span className="material-symbols-outlined text-[20px]">settings</span></button>
                  <button className="p-2 hover:bg-error/10 rounded-lg text-error transition-colors" title="Suspend"><span className="material-symbols-outlined text-[20px]">block</span></button>
                </div>
              </td>
            </tr>

            {/* Row 2 */}
            <tr className="hover:bg-surface-container-low/30 transition-colors group">
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex items-center gap-3">
<<<<<<< HEAD
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-variant">
                    <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1532712938736-5e153c559817?auto=format&fit=crop&w=800&q=80" alt="Lumina Cinema" />
=======
                  <div className="w-10 h-10 rounded-lg bg-surface-variant flex items-center justify-center text-on-surface-variant">
                    <span className="material-symbols-outlined text-xl">videocam</span>
>>>>>>> frontend
                  </div>
                  <div>
                    <p className="font-headline-md text-[16px] text-on-surface">Lumina Cinema</p>
                    <p className="font-label-sm text-[10px] text-on-surface-variant opacity-60">Kandy, LK</p>
                  </div>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <p className="text-body-md text-on-surface">Sarah Jansz</p>
                <p className="text-[12px] text-on-surface-variant opacity-60">contact@lumina.lk</p>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="bg-surface-container-highest px-3 py-1 rounded-full text-[12px] font-medium text-tertiary">Videography</span>
                <p className="text-[10px] text-primary font-bold uppercase mt-1">Pro Plan</p>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="flex items-center gap-1.5 text-[#ed6c02] bg-[#fff3e0] px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ed6c02]"></span>
                  Pending
                </span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-primary text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="font-bold text-on-surface text-body-md">4.7</span>
                  <span className="text-on-surface-variant text-[12px] opacity-60">(48)</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-right">
                <div className="flex justify-end gap-1 ">
                  <button className="p-2 hover:bg-[#e8f5e9] rounded-lg text-[#2e7d32] transition-colors" title="Approve"><span className="material-symbols-outlined text-[20px]">check_circle</span></button>
                  <button className="p-2 hover:bg-error/10 rounded-lg text-error transition-colors" title="Reject"><span className="material-symbols-outlined text-[20px]">cancel</span></button>
                </div>
              </td>
            </tr>

            {/* Row 3 */}
            <tr className="hover:bg-surface-container-low/30 transition-colors group">
              <td className="px-3 md:px-6 py-3 md:py-5 border-b-0">
                <div className="flex items-center gap-3">
<<<<<<< HEAD
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-variant">
                    <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1607198179219-c6e7a27eb6df?auto=format&fit=crop&w=800&q=80" alt="Velvet Frames" />
=======
                  <div className="w-10 h-10 rounded-lg bg-surface-variant flex items-center justify-center text-on-surface-variant">
                    <span className="material-symbols-outlined text-xl">photo_camera</span>
>>>>>>> frontend
                  </div>
                  <div>
                    <p className="font-headline-md text-[16px] text-on-surface">Velvet Frames</p>
                    <p className="font-label-sm text-[10px] text-on-surface-variant opacity-60">Galle, LK</p>
                  </div>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 border-b-0">
                <p className="text-body-md text-on-surface">Dilshan Silva</p>
                <p className="text-[12px] text-on-surface-variant opacity-60">dilshan@velvet.com</p>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 border-b-0">
                <span className="bg-surface-container-highest px-3 py-1 rounded-full text-[12px] font-medium text-tertiary">Photography</span>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase mt-1">Basic Plan</p>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 border-b-0">
                <span className="flex items-center gap-1.5 text-[#2e7d32] bg-[#e8f5e9] px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2e7d32]"></span>
                  Verified
                </span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 border-b-0">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-primary text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="font-bold text-on-surface text-body-md">4.5</span>
                  <span className="text-on-surface-variant text-[12px] opacity-60">(32)</span>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-right border-b-0">
                <div className="flex justify-end gap-1 ">
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors" title="View Portfolio"><span className="material-symbols-outlined text-[20px]">image</span></button>
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors" title="Settings"><span className="material-symbols-outlined text-[20px]">settings</span></button>
                  <button className="p-2 hover:bg-error/10 rounded-lg text-error transition-colors" title="Suspend"><span className="material-symbols-outlined text-[20px]">block</span></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="bg-surface-container-low p-3 md:p-4 rounded-b-xl border-x border-b border-surface-variant/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-body-md text-on-surface-variant opacity-70 text-sm sm:text-base">Showing 1 to 3 of 248 vendors</span>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-surface rounded-lg text-on-surface-variant disabled:opacity-30 disabled:cursor-not-allowed">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <div className="flex gap-1">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-on-primary font-bold">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface transition-colors text-on-surface-variant">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface transition-colors text-on-surface-variant">3</button>
            <span className="w-10 h-10 flex items-center justify-center text-on-surface-variant opacity-50">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface transition-colors text-on-surface-variant">83</button>
          </div>
          <button className="p-2 hover:bg-surface rounded-lg text-on-surface-variant">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}
