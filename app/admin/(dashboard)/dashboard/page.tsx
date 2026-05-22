"use client";

import React from "react";

export default function DashboardPage() {
  return (
    <div className="space-y-gutter w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Platform Overview</h2>
          <p className="font-body-md text-on-surface-variant">Real-time metrics for your creative studio network.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-surface border border-outline-variant text-on-surface font-body-md text-sm rounded-lg hover:bg-surface-container-low transition-colors">Export Data</button>
          <button className="px-4 py-2 bg-on-surface text-surface font-body-md text-sm rounded-lg hover:opacity-90 transition-opacity">View Live Site</button>
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-gutter">
        <div className="glass-card p-6 rounded-xl flex flex-col justify-between hover:shadow-[0_8px_30px_rgb(119,86,83,0.06)] transition-all">
          <span className="font-label-sm text-on-surface-variant">TOTAL USERS</span>
          <div className="mt-4 flex items-end gap-2">
            <span className="font-headline-md text-3xl text-on-surface">12.4k</span>
            <span className="text-xs text-primary font-bold mb-1">+4.2%</span>
          </div>
        </div>
        <div className="glass-card p-6 rounded-xl flex flex-col justify-between hover:shadow-[0_8px_30px_rgb(119,86,83,0.06)] transition-all">
<<<<<<< HEAD
          <span className="font-label-sm text-on-surface-variant">PHOTOGRAPHERS</span>
=======
          <span className="font-label-sm text-on-surface-variant">VENDORS</span>
>>>>>>> frontend
          <div className="mt-4 flex items-end gap-2">
            <span className="font-headline-md text-3xl text-on-surface">842</span>
            <span className="text-xs text-primary font-bold mb-1">+1.5%</span>
          </div>
        </div>
        <div className="glass-card p-6 rounded-xl flex flex-col justify-between hover:shadow-[0_8px_30px_rgb(119,86,83,0.06)] transition-all">
          <span className="font-label-sm text-on-surface-variant">TOTAL BOOKINGS</span>
          <div className="mt-4 flex items-end gap-2">
            <span className="font-headline-md text-3xl text-on-surface">3.8k</span>
            <span className="text-xs text-primary font-bold mb-1">+12%</span>
          </div>
        </div>
        <div className="glass-card p-6 rounded-xl flex flex-col justify-between hover:shadow-[0_8px_30px_rgb(119,86,83,0.06)] transition-all">
          <span className="font-label-sm text-on-surface-variant">TOTAL REVENUE</span>
          <div className="mt-4 flex items-end gap-2">
            <span className="font-headline-md text-3xl text-on-surface">$1.2M</span>
            <span className="text-xs text-primary font-bold mb-1">+8.4%</span>
          </div>
        </div>
        <div className="glass-card p-6 rounded-xl border-l-4 border-primary bg-primary-container/10 flex flex-col justify-between">
          <span className="font-label-sm text-primary">PENDING REQUESTS</span>
          <div className="mt-4 flex items-end gap-2">
            <span className="font-headline-md text-3xl text-on-primary-container">48</span>
            <span className="material-symbols-outlined text-primary">bolt</span>
          </div>
        </div>
      </div>

      {/* Analytics Chart */}
      <div className="glass-card p-4 md:p-6 lg:p-8 rounded-xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 md:mb-10">
          <h3 className="font-headline-md text-xl">Monthly Activity Growth</h3>
          <div className="flex gap-2 bg-surface-container rounded-lg p-1">
            <button className="px-3 py-1 text-xs font-bold bg-white rounded shadow-sm text-on-surface">Activity</button>
            <button className="px-3 py-1 text-xs font-bold text-on-surface-variant hover:text-on-surface">Revenue</button>
          </div>
        </div>
        <div className="h-48 md:h-64 flex items-end gap-4 w-full px-2">
          <div className="flex-grow flex items-end gap-2 h-full">
            {/* Simplified bar representation for minimalist UI */}
            <div className="flex-1 bg-surface-container-highest hover:bg-primary-container transition-colors rounded-t-lg h-[40%]"></div>
            <div className="flex-1 bg-surface-container-highest hover:bg-primary-container transition-colors rounded-t-lg h-[55%]"></div>
            <div className="flex-1 bg-surface-container-highest hover:bg-primary-container transition-colors rounded-t-lg h-[45%]"></div>
            <div className="flex-1 bg-surface-container-highest hover:bg-primary-container transition-colors rounded-t-lg h-[70%]"></div>
            <div className="flex-1 bg-surface-container-highest hover:bg-primary-container transition-colors rounded-t-lg h-[60%]"></div>
            <div className="flex-1 bg-primary-container rounded-t-lg h-[85%] relative group">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[10px] px-2 py-1 rounded hidden group-hover:block">$142k</div>
            </div>
            <div className="flex-1 bg-surface-container-highest hover:bg-primary-container transition-colors rounded-t-lg h-[75%]"></div>
            <div className="flex-1 bg-surface-container-highest hover:bg-primary-container transition-colors rounded-t-lg h-[90%]"></div>
            <div className="flex-1 bg-surface-container-highest hover:bg-primary-container transition-colors rounded-t-lg h-[65%]"></div>
            <div className="flex-1 bg-surface-container-highest hover:bg-primary-container transition-colors rounded-t-lg h-[80%]"></div>
          </div>
        </div>
        <div className="flex justify-between mt-4 px-2 text-[10px] font-label-sm text-on-surface-variant opacity-60">
          <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span><span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span>
        </div>
      </div>

      {/* Middle Row: Recent Bookings & Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Recent Bookings Table */}
        <div className="lg:col-span-2 glass-card rounded-xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-outline-variant flex justify-between items-center">
            <h3 className="font-headline-md text-xl">Recent Bookings</h3>
            <button className="text-sm font-bold text-primary hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface-container-low font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">Client</th>
<<<<<<< HEAD
                  <th className="px-6 py-4">Photographer</th>
=======
                  <th className="px-6 py-4">Vendor</th>
>>>>>>> frontend
                  <th className="px-6 py-4">Event Date</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                <tr className="hover:bg-surface-container/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-body-md text-sm font-bold">Eleanor &amp; James</span>
                      <span className="text-xs text-on-surface-variant">Wedding Photography</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-body-md text-sm">Aiden Thorne</td>
                  <td className="px-6 py-4 font-body-md text-sm">Oct 12, 2024</td>
                  <td className="px-6 py-4 font-body-md text-sm">$4,200</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 text-[10px] font-bold bg-[#e1f5fe] text-[#01579b] rounded-full">Confirmed</span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-body-md text-sm font-bold">Sophia Martinez</span>
                      <span className="text-xs text-on-surface-variant">Engagement Shoot</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-body-md text-sm">Elena Rossi</td>
                  <td className="px-6 py-4 font-body-md text-sm">Nov 04, 2024</td>
                  <td className="px-6 py-4 font-body-md text-sm">$1,500</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 text-[10px] font-bold bg-[#fff9c4] text-[#f57f17] rounded-full">Pending</span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-body-md text-sm font-bold">Liam &amp; Noah</span>
                      <span className="text-xs text-on-surface-variant">Full Day Coverage</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-body-md text-sm">Marcus Grey</td>
                  <td className="px-6 py-4 font-body-md text-sm">Dec 15, 2024</td>
                  <td className="px-6 py-4 font-body-md text-sm">$6,800</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 text-[10px] font-bold bg-error-container text-on-error-container rounded-full">Cancelled</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activities Feed */}
        <div className="glass-card rounded-xl p-6 flex flex-col">
          <h3 className="font-headline-md text-xl mb-6">Recent Activities</h3>
          <div className="space-y-6 flex-grow">
            <div className="flex gap-4">
              <div className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
              <div>
<<<<<<< HEAD
                <p className="text-sm text-on-surface"><strong>New Application:</strong> Clara Vance applied as a Luxury Photographer.</p>
=======
                <p className="text-sm text-on-surface"><strong>New Application:</strong> Clara Vance applied as a Luxury Vendor.</p>
>>>>>>> frontend
                <p className="text-[10px] font-label-sm text-on-surface-variant mt-1">2 MINUTES AGO</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="mt-1 w-2 h-2 rounded-full bg-on-surface-variant flex-shrink-0"></div>
              <div>
                <p className="text-sm text-on-surface"><strong>Payment Processed:</strong> $4,200 payout to Aiden Thorne.</p>
                <p className="text-[10px] font-label-sm text-on-surface-variant mt-1">1 HOUR AGO</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
              <div>
                <p className="text-sm text-on-surface"><strong>Portfolio Updated:</strong> Elena Rossi added 12 new images to 'Editorial Bloom'.</p>
                <p className="text-[10px] font-label-sm text-on-surface-variant mt-1">4 HOURS AGO</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="mt-1 w-2 h-2 rounded-full bg-error flex-shrink-0"></div>
              <div>
                <p className="text-sm text-on-surface"><strong>System Alert:</strong> API Rate limit reached for Instagram integration.</p>
                <p className="text-[10px] font-label-sm text-on-surface-variant mt-1">12 HOURS AGO</p>
              </div>
            </div>
          </div>
          <button className="mt-6 py-3 w-full border border-outline-variant rounded-lg text-sm font-bold text-on-surface hover:bg-surface-container-high transition-colors">Show More Activity</button>
        </div>
      </div>

      {/* Notifications Panel */}
      <div className="glass-card rounded-xl overflow-hidden mb-12">
        <div className="px-6 py-4 bg-surface-container-high flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">campaign</span>
            <h3 className="font-headline-md text-lg">System Alerts</h3>
          </div>
          <span className="bg-primary text-on-primary text-[10px] font-bold px-2 py-0.5 rounded">3 NEW</span>
        </div>
        <div className="divide-y divide-outline-variant/30">
          <div className="p-4 md:p-6 flex flex-col md:flex-row items-start justify-between gap-4 bg-primary-container/5">
            <div className="flex gap-4 w-full md:w-auto">
              <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-primary">verified_user</span>
              </div>
              <div>
<<<<<<< HEAD
                <p className="font-body-md text-sm font-bold text-on-surface">Photographer Background Checks Pending</p>
=======
                <p className="font-body-md text-sm font-bold text-on-surface">Vendor Background Checks Pending</p>
>>>>>>> frontend
                <p className="text-sm text-on-surface-variant">There are 15 new vendor applications awaiting mandatory background verification checks.</p>
              </div>
            </div>
            <button className="text-xs font-bold text-primary px-3 py-1 border border-primary/20 rounded hover:bg-primary/5 transition-colors whitespace-nowrap">REVIEW NOW</button>
          </div>
          <div className="p-4 md:p-6 flex flex-col md:flex-row items-start justify-between gap-4">
            <div className="flex gap-4 w-full md:w-auto">
              <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-on-surface-variant">cloud_sync</span>
              </div>
              <div>
                <p className="font-body-md text-sm font-bold text-on-surface">Scheduled Maintenance: Studio Portal</p>
                <p className="text-sm text-on-surface-variant">System maintenance is scheduled for Sunday, October 20th, from 02:00 to 04:00 UTC.</p>
              </div>
            </div>
            <button className="text-xs font-bold text-on-surface-variant px-3 py-1 border border-outline-variant rounded hover:bg-surface-container-low transition-colors whitespace-nowrap">DISMISS</button>
          </div>
        </div>
      </div>
    </div>
  );
}
