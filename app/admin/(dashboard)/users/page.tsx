"use client";

import React from "react";

export default function UsersPage() {
  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6 md:mb-10">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">User Management</h2>
          <p className="font-body-md text-on-surface-variant mt-1 opacity-70">Oversee your curated community of couples and elite vendors.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-3 border border-outline-variant text-on-surface-variant font-label-sm text-label-sm rounded-lg hover:bg-surface-container transition-colors active:scale-95">
            <span className="material-symbols-outlined text-[18px]">ios_share</span>
            EXPORT DATA
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-inverse-surface text-inverse-on-surface font-label-sm text-label-sm rounded-lg hover:opacity-90 transition-all shadow-sm active:scale-95">
            <span className="material-symbols-outlined text-[18px]">add</span>
            ADD NEW USER
          </button>
        </div>
      </div>

      {/* Metrics Bar */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_24px_rgba(119,86,83,0.03)] flex flex-col gap-1 border border-surface-variant/30">
          <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Total Users</span>
          <div className="flex items-end justify-between">
            <p className="font-headline-md text-headline-md text-on-surface">12,842</p>
            <span className="text-primary text-[12px] font-bold">+12% <span className="material-symbols-outlined text-[14px] align-middle">trending_up</span></span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_24px_rgba(119,86,83,0.03)] flex flex-col gap-1 border border-surface-variant/30">
          <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Active Today</span>
          <div className="flex items-end justify-between">
            <p className="font-headline-md text-headline-md text-on-surface">1,204</p>
            <span className="text-on-surface-variant text-[12px] opacity-60">Avg. 1.4k</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_24px_rgba(119,86,83,0.03)] flex flex-col gap-1 border border-surface-variant/30">
          <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Premium Status</span>
          <div className="flex items-end justify-between">
            <p className="font-headline-md text-headline-md text-on-surface">3,450</p>
            <span className="text-primary text-[12px] font-bold">28% conversion</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_4px_24px_rgba(119,86,83,0.03)] flex flex-col gap-1 border border-surface-variant/30">
          <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Banned Accounts</span>
          <div className="flex items-end justify-between">
            <p className="font-headline-md text-headline-md text-on-surface">86</p>
            <span className="text-error text-[12px]">-4.2%</span>
          </div>
        </div>
      </section>

      {/* Table Actions Filter */}
      <div className="bg-surface-container-lowest p-3 md:p-4 rounded-t-xl border-x border-t border-surface-variant/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1 max-w-full sm:max-w-md w-full relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
          <input className="w-full pl-12 pr-4 py-2 bg-surface-container-low border border-surface-variant/30 rounded-lg focus:ring-1 ring-primary/30 focus:border-primary/30 outline-none text-body-md" placeholder="Search users by name or email..." type="text"/>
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
              <span className="material-symbols-outlined text-[18px]">sort</span>
              Sort: Newest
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
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Profile</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Email / Phone</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Type</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Status</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Registration</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">Last Active</th>
              <th className="px-4 md:px-6 py-3 md:py-4 font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-variant/20">
            {/* User Row 1 */}
            <tr className="hover:bg-surface-container-low/30 transition-colors group">
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex items-center gap-3">
                  <img className="w-10 h-10 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwnBU4CJB6FItgFG_ePEEvpdcOFnQe1K8-YIc_RDimkqU8kJk-ubFvCjNSnZGk0YAQ0Qz3XPy9N897JzbYCMUA4roOBRAxG7R1X4kI1XhBkfcpVFXTDur3mKDWqWNQvQEE3x9OZuswSr-26mWjYWSKT0yH3_3A6yEPO9n-OYTwCsO6vOdCl2saAjnq6xjVSTY7wNH8MMiE0FC2vNbryvlg5HbpaDznDM5hep-boxn5vYTXbapHT0zqSB4b-eTy-lELlrSUmM4sr0QD" alt="Amara Sterling" />
                  <div>
                    <p className="font-headline-md text-[16px] text-on-surface">Amara Sterling</p>
                    <p className="font-label-sm text-[10px] text-primary uppercase tracking-tighter">Premium Couple</p>
                  </div>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <p className="text-body-md text-on-surface">amara.s@aura.com</p>
                <p className="text-[12px] text-on-surface-variant opacity-60">+44 7700 900077</p>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="bg-surface-container-highest px-3 py-1 rounded-full text-[12px] font-medium text-tertiary">Couple</span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="flex items-center gap-1.5 text-[#2e7d32] bg-[#e8f5e9] px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2e7d32]"></span>
                  Active
                </span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-body-md text-on-surface-variant">Oct 12, 2023</td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-body-md text-on-surface-variant">2 mins ago</td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-right">
                <div className="flex justify-end gap-1 ">
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors" title="Message"><span className="material-symbols-outlined text-[20px]">chat_bubble_outline</span></button>
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors" title="Edit"><span className="material-symbols-outlined text-[20px]">edit</span></button>
                  <button className="p-2 hover:bg-error/10 rounded-lg text-error transition-colors" title="Ban"><span className="material-symbols-outlined text-[20px]">block</span></button>
                </div>
              </td>
            </tr>

            {/* User Row 2 */}
            <tr className="hover:bg-surface-container-low/30 transition-colors group">
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex items-center gap-3">
                  <img className="w-10 h-10 rounded-full object-cover grayscale-[30%]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwJ-rLouaNEQRf0AU8TnTSAA6i-vcIpdOBbMsR0ycCwyOx3YG34I0brVR2XjWd9dxjHJHdwSwtGP2Mz_eP_eoy95TpmE8BGWS0ByZQjUGFMmUzZk6rwt7ackzw5b65vTDfuzJ9KRMa_8zrc6bHBZKst7TND7d8VEoLCacRVLY-As2w1_GgNaPEXtNOCOIdEUSAxMY9TDwqTHPtfS7guaJDeyyfkDQWMRO6Pv7aB5nO6-3OD46KM6eyQ6y3KQFAmf8pIecVoCJEpu10" alt="Julian Thorne" />
                  <div>
                    <p className="font-headline-md text-[16px] text-on-surface">Julian Thorne</p>
                    <p className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-tighter opacity-60">Elite Vendor</p>
                  </div>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <p className="text-body-md text-on-surface">julian@thornephotography.co</p>
                <p className="text-[12px] text-on-surface-variant opacity-60">+1 (555) 012-3456</p>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="bg-tertiary-container/20 px-3 py-1 rounded-full text-[12px] font-medium text-tertiary">Vendor</span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="flex items-center gap-1.5 text-[#d32f2f] bg-[#ffebee] px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d32f2f]"></span>
                  Banned
                </span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-body-md text-on-surface-variant">Jan 04, 2024</td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-body-md text-on-surface-variant">3 days ago</td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-right">
                <div className="flex justify-end gap-1 ">
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors"><span className="material-symbols-outlined text-[20px]">settings_backup_restore</span></button>
                  <button className="p-2 hover:bg-error/10 rounded-lg text-error transition-colors"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                </div>
              </td>
            </tr>

            {/* User Row 3 */}
            <tr className="hover:bg-surface-container-low/30 transition-colors group">
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex items-center gap-3">
                  <img className="w-10 h-10 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKPmnb8eY8nry1LVgqbflkX8pYMahRdXhcontBNpp7HoTIwcrlsGq0Zr_Vz1t4Bjw01XPQPHf9sKXp3-klIX8tDEW_jxe8EhDLfnvdGAgDpBKJ-_Hr6pL3j7PkgiH5hzcUzJ4FStOcnVREnOOY9t4XXu4CLw4-BhPeW3EoKALtrQGRBhOLR0-__7qUkcQjmJpjzoNM8Sr9eS4OzPz7xUJ7wIhKOtASPyeJziTelBzeKBRjgaBZomvV2MAVjkiTgEjYG6SSWV9Swx39" alt="Elena Rossi" />
                  <div>
                    <p className="font-headline-md text-[16px] text-on-surface">Elena Rossi</p>
                    <p className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-tighter opacity-60">Guest User</p>
                  </div>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <p className="text-body-md text-on-surface">elena.rossi@me.com</p>
                <p className="text-[12px] text-on-surface-variant opacity-60">+39 345 678 9012</p>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="bg-surface-container-highest px-3 py-1 rounded-full text-[12px] font-medium text-tertiary">Couple</span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="flex items-center gap-1.5 text-[#ed6c02] bg-[#fff3e0] px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ed6c02]"></span>
                  Pending
                </span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-body-md text-on-surface-variant">Feb 18, 2024</td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-body-md text-on-surface-variant">Just now</td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-right">
                <div className="flex justify-end gap-1 ">
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors"><span className="material-symbols-outlined text-[20px]">how_to_reg</span></button>
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors"><span className="material-symbols-outlined text-[20px]">chat_bubble_outline</span></button>
                  <button className="p-2 hover:bg-error/10 rounded-lg text-error transition-colors"><span className="material-symbols-outlined text-[20px]">block</span></button>
                </div>
              </td>
            </tr>

            {/* User Row 4 */}
            <tr className="hover:bg-surface-container-low/30 transition-colors group border-b-0">
              <td className="px-3 md:px-6 py-3 md:py-5">
                <div className="flex items-center gap-3">
                  <img className="w-10 h-10 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9KQOGVFPtZF05iRWbyX49ATKPDL1UVckhPxEo06azrLWywZxmmtHYeDn86bXuf10Akh_eVGzT8uMxP5c3ASKNtNFcClJrCijzCjGIion4POW4gIW7IWwi_OpcFQHHP-iE8xnLZtQKPxv8vBKV2X4theKOOsK5ilNwj0QvA4qZ5cwkzOkwvDQNRfYc-d0cejh4ToJkKXY_JfRhGkK2HUTMtDpwIUoDsosmnMth0saE_2a1o38MwyDvwY40Ax1Fq2v1k7iRIyzYaYTT" alt="Marcus Chen" />
                  <div>
                    <p className="font-headline-md text-[16px] text-on-surface">Marcus Chen</p>
                    <p className="font-label-sm text-[10px] text-primary uppercase tracking-tighter">Premium Vendor</p>
                  </div>
                </div>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <p className="text-body-md text-on-surface">marcus@everlastingevents.com</p>
                <p className="text-[12px] text-on-surface-variant opacity-60">+65 9123 4567</p>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="bg-tertiary-container/20 px-3 py-1 rounded-full text-[12px] font-medium text-tertiary">Vendor</span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5">
                <span className="flex items-center gap-1.5 text-[#2e7d32] bg-[#e8f5e9] px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2e7d32]"></span>
                  Active
                </span>
              </td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-body-md text-on-surface-variant">Nov 22, 2023</td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-body-md text-on-surface-variant">1 hour ago</td>
              <td className="px-3 md:px-6 py-3 md:py-5 text-right">
                <div className="flex justify-end gap-1 ">
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors"><span className="material-symbols-outlined text-[20px]">chat_bubble_outline</span></button>
                  <button className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant transition-colors"><span className="material-symbols-outlined text-[20px]">edit</span></button>
                  <button className="p-2 hover:bg-error/10 rounded-lg text-error transition-colors"><span className="material-symbols-outlined text-[20px]">block</span></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="bg-surface-container-low p-3 md:p-4 rounded-b-xl border-x border-b border-surface-variant/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-body-md text-on-surface-variant opacity-70 text-sm sm:text-base">Showing 1-10 of 12,842 users</span>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-surface rounded-lg text-on-surface-variant disabled:opacity-30 disabled:cursor-not-allowed">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <div className="flex gap-1">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-on-primary font-bold">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface transition-colors text-on-surface-variant">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface transition-colors text-on-surface-variant">3</button>
            <span className="w-10 h-10 flex items-center justify-center text-on-surface-variant opacity-50">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface transition-colors text-on-surface-variant">1,284</button>
          </div>
          <button className="p-2 hover:bg-surface rounded-lg text-on-surface-variant">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}
