"use client";

import React from "react";

export default function UserDashboardPage() {
  return (
    <>
      {/* Top App Bar */}
      <header className="flex justify-between items-center w-full h-20 md:h-32">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary">Your Journey</h2>
          <p className="font-body-md text-secondary">A curated overview of your wedding dreams.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant transition-colors">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <div className="w-12 h-12 rounded-full overflow-hidden bg-primary-container border-2 border-primary-container">
            <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uhKYuPxht6N-0x3F5OAAtrsjR2gf1qNx4H_Oq42hUoem4-ExbDfYO8WQTp9jbsJVpjgSVZBLJTU5Own0icxOBylvVw7Jky2-vODwQe9eycCC_zJL7rtJG7aiBnWj3CZ4kXHINOR6zC7SI142LDvPXQmbcwcY7slzOSy6o4K5qCab1Z_Bxf6y7NXS8Czli30-pXB81QlRCCO55a2adShwkXv8RXIme9AZe-cEhFDvRAqA9pRH2qq-tudcRJ4AQhfgyoOwMMBOOvDkQ" />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Planning Progress */}
        <section className="lg:col-span-12 mb-8">
          <div className="bg-surface-container-high rounded-xl p-8 soft-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <span className="material-symbols-outlined text-[120px]">auto_awesome</span>
            </div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-md">
                <h3 className="font-headline-md text-headline-md text-primary mb-2">Planning Progress</h3>
                <div className="w-full bg-surface-variant h-2 rounded-full mt-4 mb-2">
                  <div className="bg-primary h-2 rounded-full w-[65%]"></div>
                </div>
                <span className="font-label-sm text-label-sm text-secondary">65% OF TASKS COMPLETED</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-3 bg-surface p-4 rounded-lg soft-shadow">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span className="font-body-md">Book Vendor</span>
                </div>
                <div className="flex items-center gap-3 bg-surface p-4 rounded-lg soft-shadow opacity-60">
                  <span className="material-symbols-outlined text-outline">radio_button_unchecked</span>
                  <span className="font-body-md">Finalize Venue</span>
                </div>
                <div className="flex items-center gap-3 bg-surface p-4 rounded-lg soft-shadow opacity-60">
                  <span className="material-symbols-outlined text-outline">radio_button_unchecked</span>
                  <span className="font-body-md">Engagement Shoot</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Left Column: Bookings & Messages */}
        <div className="lg:col-span-7 space-y-12">
          {/* Bookings */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-headline-md text-headline-md text-primary">Your Bookings</h3>
              <button className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors">VIEW ALL</button>
            </div>
            <div className="space-y-4">
              <div className="bg-surface rounded-lg p-6 border border-outline-variant hover:border-primary transition-colors flex items-center gap-6 group cursor-pointer">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-surface-variant flex-shrink-0">
                  <img alt="Vendor" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uigSmQUnGDlUqRmKnSXd38WgNaUG9_mwgmUFF4sajg2-eJOjOTz5IhDOVoCZSv1nYmT89Xj2XkpjyOlrAX65XJHXMFNwc0J9n94rm50_evF4bNcz9jbect_mym9Icqryf484so55Xp2v9RKfejoQkZRCq3W-IkBuevlZ8DWdIoAso119zRCrkK0Vs04YOmqsBG4q3wGbLBzcnhCQRh8NOmp2SklDdAiQq1xrRWNfMu2upUuO7vDCA9PTMdrVJ9nGBgobVcCSpvv5B0" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-headline-md text-body-lg">Aura Studios</h4>
                    <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Confirmed</span>
                  </div>
                  <p className="font-body-md text-secondary text-sm">October 24, 2024 • Editorial Gold Package</p>
                </div>
                <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">chevron_right</span>
              </div>

              <div className="bg-surface rounded-lg p-6 border border-outline-variant hover:border-primary transition-colors flex items-center gap-6 group cursor-pointer">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-surface-variant flex-shrink-0">
                  <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                    <span className="material-symbols-outlined text-outline">image</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-headline-md text-body-lg">Luminary Collective</h4>
                    <span className="bg-surface-container-highest text-on-surface-variant px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Pending</span>
                  </div>
                  <p className="font-body-md text-secondary text-sm">December 12, 2024 • Fine Art Collection</p>
                </div>
                <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">chevron_right</span>
              </div>
            </div>
          </section>

          {/* Recent Messages */}
          <section>
            <h3 className="font-headline-md text-headline-md text-primary mb-6">Recent Conversations</h3>
            <div className="bg-surface-container-low rounded-xl p-2 space-y-1">
              <div className="flex items-center gap-4 p-4 hover:bg-surface transition-colors cursor-pointer rounded-lg">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <img alt="Studio" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uhKYuPxht6N-0x3F5OAAtrsjR2gf1qNx4H_Oq42hUoem4-ExbDfYO8WQTp9jbsJVpjgSVZBLJTU5Own0icxOBylvVw7Jky2-vODwQe9eycCC_zJL7rtJG7aiBnWj3CZ4kXHINOR6zC7SI142LDvPXQmbcwcY7slzOSy6o4K5qCab1Z_Bxf6y7NXS8Czli30-pXB81QlRCCO55a2adShwkXv8RXIme9AZe-cEhFDvRAqA9pRH2qq-tudcRJ4AQhfgyoOwMMBOOvDkQ" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <span className="font-body-md font-semibold">Aura Studios</span>
                    <span className="font-label-sm text-label-sm text-outline">10:42 AM</span>
                  </div>
                  <p className="text-sm text-secondary truncate">We&apos;ve sent the moodboard for your engagement shoot...</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 hover:bg-surface transition-colors cursor-pointer rounded-lg">
                <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center flex-shrink-0">
                  <span className="font-headline-md text-on-tertiary-container text-lg">L</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <span className="font-body-md font-semibold">Luminary Collective</span>
                    <span className="font-label-sm text-label-sm text-outline">Yesterday</span>
                  </div>
                  <p className="text-sm text-secondary truncate">Regarding the venue lighting requirements...</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Saved Creatives */}
        <div className="lg:col-span-5">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-headline-md text-headline-md text-primary">Saved Creatives</h3>
              <button className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors">VIEW ALL</button>
            </div>
            <div className="space-y-6">
              <div className="group cursor-pointer">
                <div className="aspect-[4/5] relative overflow-hidden mb-4 rounded-sm bg-surface-container">
                  <img alt="Aura Studios Work" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida/ADBb0uigSmQUnGDlUqRmKnSXd38WgNaUG9_mwgmUFF4sajg2-eJOjOTz5IhDOVoCZSv1nYmT89Xj2XkpjyOlrAX65XJHXMFNwc0J9n94rm50_evF4bNcz9jbect_mym9Icqryf484so55Xp2v9RKfejoQkZRCq3W-IkBuevlZ8DWdIoAso119zRCrkK0Vs04YOmqsBG4q3wGbLBzcnhCQRh8NOmp2SklDdAiQq1xrRWNfMu2upUuO7vDCA9PTMdrVJ9nGBgobVcCSpvv5B0" />
                  <div className="absolute top-4 right-4">
                    <button className="w-10 h-10 bg-surface/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <h4 className="font-headline-md text-body-lg">Aura Studios</h4>
                    <p className="font-label-sm text-label-sm text-secondary">GALLE, SRI LANKA</p>
                  </div>
                  <span className="bg-surface-container px-3 py-1 rounded-full text-[10px] font-semibold text-secondary">FINE ART</span>
                </div>
              </div>

              <div className="group cursor-pointer">
                <div className="aspect-[4/3] relative overflow-hidden mb-4 rounded-sm bg-surface-container">
                  <img alt="Luminary Collective Work" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida/ADBb0uhKYuPxht6N-0x3F5OAAtrsjR2gf1qNx4H_Oq42hUoem4-ExbDfYO8WQTp9jbsJVpjgSVZBLJTU5Own0icxOBylvVw7Jky2-vODwQe9eycCC_zJL7rtJG7aiBnWj3CZ4kXHINOR6zC7SI142LDvPXQmbcwcY7slzOSy6o4K5qCab1Z_Bxf6y7NXS8Czli30-pXB81QlRCCO55a2adShwkXv8RXIme9AZe-cEhFDvRAqA9pRH2qq-tudcRJ4AQhfgyoOwMMBOOvDkQ" />
                  <div className="absolute top-4 right-4">
                    <button className="w-10 h-10 bg-surface/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <h4 className="font-headline-md text-body-lg">Luminary Collective</h4>
                    <p className="font-label-sm text-label-sm text-secondary">COLOMBO, SRI LANKA</p>
                  </div>
                  <span className="bg-surface-container px-3 py-1 rounded-full text-[10px] font-semibold text-secondary">DOCUMENTARY</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
