"use client";

import React from "react";

export default function VendorDashboardPage() {
  return (
    <>
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center w-full mb-6 md:mb-8 mt-6 md:mt-0 md:h-20 gap-4">
        <div className="flex flex-col">
          <p className="font-label-sm text-label-sm text-primary uppercase tracking-widest">Dashboard</p>
          <h2 className="font-headline-md text-headline-md text-on-surface">Welcome back, Aura Studios</h2>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-surface-container rounded-full">
            <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Account Status: Active</span>
          </div>
          <div className="flex gap-4">
            <button className="material-symbols-outlined text-secondary hover:text-primary transition-colors">notifications</button>
            <button className="material-symbols-outlined text-secondary hover:text-primary transition-colors">account_circle</button>
          </div>
        </div>
      </header>

      {/* Analytics Overview */}
      <section className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-low p-6 md:p-8 rounded-xl soft-shadow flex flex-col justify-between">
          <div>
            <p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-2">Total Earnings</p>
            <h3 className="font-headline-lg text-headline-lg text-on-surface">LKR 842,500</h3>
          </div>
          <div className="mt-6 flex items-center gap-2 text-green-600">
            <span className="material-symbols-outlined text-[18px]">trending_up</span>
            <span className="font-label-sm text-label-sm">+12% from last month</span>
          </div>
        </div>
        <div className="bg-surface-container-low p-6 md:p-8 rounded-xl soft-shadow flex flex-col justify-between">
          <div>
            <p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-2">Profile Views</p>
            <h3 className="font-headline-lg text-headline-lg text-on-surface">1,284</h3>
          </div>
          <div className="mt-6 flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-[18px]">visibility</span>
            <span className="font-label-sm text-label-sm">High interest this week</span>
          </div>
        </div>
        <div className="bg-surface-container-low p-6 md:p-8 rounded-xl soft-shadow flex flex-col justify-between">
          <div>
            <p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-2">Average Rating</p>
            <div className="flex items-center gap-2">
              <h3 className="font-headline-lg text-headline-lg text-on-surface">4.9</h3>
              <div className="flex text-primary">
                {[1, 2, 3, 4].map((i) => (
                  <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
              </div>
            </div>
          </div>
          <p className="mt-6 font-label-sm text-label-sm text-secondary">Based on 48 verified reviews</p>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2 space-y-12">
          {/* Pending Inquiries */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h4 className="font-headline-md text-headline-md text-on-surface">Pending Inquiries</h4>
              <button className="text-primary font-label-sm text-label-sm uppercase hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InquiryCard
                name="Amara & Dinith"
                date="Dec 14, 2024 • Colombo"
                status="New Request"
                statusClass="bg-tertiary-fixed text-on-tertiary-fixed-variant"
                action="Review Request"
                actionClass="bg-primary text-on-primary hover:bg-on-primary-fixed-variant"
                hasAvatar
              />
              <InquiryCard
                name="Sashini & Kevin"
                date="Jan 08, 2025 • Kandy"
                status="Awaiting Reply"
                statusClass="bg-surface-container text-on-surface-variant"
                action="Resume Chat"
                actionClass="bg-surface-container-highest text-on-surface hover:bg-outline-variant"
              />
            </div>
          </section>

          {/* Confirmed Schedule */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h4 className="font-headline-md text-headline-md text-on-surface">Confirmed Schedule</h4>
              <div className="flex gap-2">
                <button className="p-2 border border-outline-variant rounded-full text-secondary hover:text-primary transition-colors"><span className="material-symbols-outlined">chevron_left</span></button>
                <button className="p-2 border border-outline-variant rounded-full text-secondary hover:text-primary transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
              </div>
            </div>
            <div className="space-y-4">
              <ScheduleItem month="Nov" day="22" title="The Grand Wedding of Ishani & Roshan" details="Kingsbury Hotel, Colombo • 09:00 AM Call Time" daysToGo="12 Days to go" />
              <ScheduleItem month="Dec" day="05" title="Pre-wedding Shoot: Malin & Thara" details="Galle Fort • Sunset Session" daysToGo="25 Days to go" />
            </div>
          </section>
        </div>

        {/* Right Column */}
        <aside className="space-y-8">
          <RecentInquiriesSidebar />
          <PromoBanner />
        </aside>
      </div>
    </>
  );
}

function InquiryCard({ name, date, status, statusClass, action, actionClass, hasAvatar }: {
  name: string; date: string; status: string; statusClass: string; action: string; actionClass: string; hasAvatar?: boolean;
}) {
  return (
    <div className="group bg-surface-container-lowest p-6 rounded-xl soft-shadow hover:shadow-lg transition-all duration-300 border border-transparent hover:border-outline-variant">
      <div className="flex justify-between items-start mb-6">
        {hasAvatar ? (
          <div className="w-12 h-12 bg-primary-container rounded-full overflow-hidden">
            <img className="w-full h-full object-cover" alt="Couple" src="https://lh3.googleusercontent.com/aida/ADBb0uigSmQUnGDlUqRmKnSXd38WgNaUG9_mwgmUFF4sajg2-eJOjOTz5IhDOVoCZSv1nYmT89Xj2XkpjyOlrAX65XJHXMFNwc0J9n94rm50_evF4bNcz9jbect_mym9Icqryf484so55Xp2v9RKfejoQkZRCq3W-IkBuevlZ8DWdIoAso119zRCrkK0Vs04YOmqsBG4q3wGbLBzcnhCQRh8NOmp2SklDdAiQq1xrRWNfMu2upUuO7vDCA9PTMdrVJ9nGBgobVcCSpvv5B0" />
          </div>
        ) : (
          <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-secondary">person</span>
          </div>
        )}
        <span className={`px-3 py-1 font-label-sm text-[10px] rounded-full uppercase tracking-tighter ${statusClass}`}>{status}</span>
      </div>
      <h5 className="font-headline-md text-body-lg text-on-surface mb-1">{name}</h5>
      <p className="font-body-md text-label-sm text-secondary mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-[16px]">calendar_today</span>{date}
      </p>
      <button className={`w-full py-3 font-label-sm text-label-sm uppercase tracking-widest rounded-sm transition-colors ${actionClass}`}>{action}</button>
    </div>
  );
}

function ScheduleItem({ month, day, title, details, daysToGo }: {
  month: string; day: string; title: string; details: string; daysToGo: string;
}) {
  return (
    <div className="flex items-center gap-4 md:gap-6 bg-surface-container p-4 md:p-6 rounded-xl">
      <div className="text-center min-w-[50px] md:min-w-[60px]">
        <p className="font-label-sm text-label-sm text-primary uppercase">{month}</p>
        <p className="font-headline-lg text-headline-lg text-on-surface leading-none">{day}</p>
      </div>
      <div className="h-10 w-[1px] bg-outline-variant hidden md:block"></div>
      <div className="flex-grow min-w-0">
        <h5 className="font-headline-md text-body-lg text-on-surface truncate">{title}</h5>
        <p className="font-body-md text-label-sm text-secondary truncate">{details}</p>
      </div>
      <div className="hidden md:block text-right shrink-0">
        <p className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-lowest px-4 py-2 rounded-full inline-block">{daysToGo}</p>
      </div>
      <button className="material-symbols-outlined text-secondary hover:text-primary shrink-0">more_vert</button>
    </div>
  );
}

function RecentInquiriesSidebar() {
  const messages = [
    { name: "Dilini Perera", time: "2h ago", text: "\"Hi Aura Studios! We loved your portfolio. Are you available for a wedding in Galle next year?\"", bold: true },
    { name: "Arjuna Wijesinghe", time: "Yesterday", text: "\"Thanks for the quote. We'll discuss and get back to you soon.\"", bold: false },
    { name: "Ruwani Fernando", time: "Oct 28", text: "\"Sent over the reference mood board for our pre-shoot session.\"", bold: false },
  ];
  return (
    <div className="bg-surface-container-low rounded-xl overflow-hidden soft-shadow">
      <div className="p-6 border-b border-outline-variant bg-surface-container-high">
        <h4 className="font-headline-md text-headline-md text-on-surface">Recent Inquiries</h4>
      </div>
      <div className="divide-y divide-outline-variant">
        {messages.map((m, i) => (
          <div key={i} className={`p-6 hover:bg-surface-variant transition-colors cursor-pointer ${i === 0 ? "bg-surface-container-lowest" : ""}`}>
            <div className="flex justify-between items-start mb-2">
              <span className={`font-body-md text-body-md text-on-surface ${m.bold ? "font-bold" : "font-medium"}`}>{m.name}</span>
              <span className="font-label-sm text-[10px] text-secondary">{m.time}</span>
            </div>
            <p className={`text-label-sm line-clamp-2 ${i === 0 ? "text-on-surface-variant" : "text-secondary"}`}>{m.text}</p>
          </div>
        ))}
      </div>
      <div className="p-4 bg-surface-container-lowest text-center">
        <button className="text-primary font-label-sm text-label-sm uppercase tracking-widest hover:underline">Open Inbox</button>
      </div>
    </div>
  );
}

function PromoBanner() {
  return (
    <div className="relative h-64 rounded-xl overflow-hidden group">
      <img className="w-full h-full object-cover" alt="Promote Studio" src="https://lh3.googleusercontent.com/aida/ADBb0uhKYuPxht6N-0x3F5OAAtrsjR2gf1qNx4H_Oq42hUoem4-ExbDfYO8WQTp9jbsJVpjgSVZBLJTU5Own0icxOBylvVw7Jky2-vODwQe9eycCC_zJL7rtJG7aiBnWj3CZ4kXHINOR6zC7SI142LDvPXQmbcwcY7slzOSy6o4K5qCab1Z_Bxf6y7NXS8Czli30-pXB81QlRCCO55a2adShwkXv8RXIme9AZe-cEhFDvRAqA9pRH2qq-tudcRJ4AQhfgyoOwMMBOOvDkQ" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
        <p className="font-label-sm text-label-sm text-white/70 uppercase tracking-[0.2em] mb-2">Promote Studio</p>
        <h5 className="font-headline-md text-white mb-4">Reach 5x more couples with Premium Spotlight.</h5>
        <button className="bg-white text-on-surface font-label-sm text-label-sm py-2 px-6 rounded-sm uppercase tracking-widest hover:bg-primary hover:text-white transition-colors self-start">Learn More</button>
      </div>
    </div>
  );
}
