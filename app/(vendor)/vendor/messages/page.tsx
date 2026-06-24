"use client";

import React from "react";

export default function MessagesPage() {
  return (
    <>
      <header className="mb-6 mt-6 md:mt-15 ">
        {/* <h2 className="font-headline-xl text-headline-xl text-primary mb-2 leading-tight">Messages</h2>
        <p className="text-secondary font-body-md text-sm md:text-body-lg">Communicate directly with your chosen creatives.</p> */}
      </header>

      {/* Wrapper with relative positioning for overlay */}
      <div className="relative">

        {/* Coming Soon Overlay */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-xl bg-surface/80 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4 text-center px-6">
            <span className="material-symbols-outlined text-primary" style={{ fontSize: '56px' }}>chat</span>
            <h2 className="text-2xl font-bold text-on-surface">Messaging Coming Soon</h2>
            <p className="text-secondary text-sm max-w-xs">
              The messaging feature is currently under development. You&apos;ll soon be able to communicate directly with your chosen creatives.
            </p>
            <div className="flex items-center gap-2 mt-2 bg-primary-container text-on-primary-container text-xs font-medium px-4 py-2 rounded-full">
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>schedule</span>
              We&apos;re working on it!
            </div>
          </div>
        </div>

        {/* Blurred background UI */}
        <div className="pointer-events-none select-none">
          <div className="grid grid-cols-1 md:grid-cols-12 bg-surface border border-outline-variant rounded-xl overflow-hidden h-[calc(100vh-140px)] md:min-h-[600px]">
            {/* Chat List */}
            <div className={`md:col-span-4 md:border-r border-r-0 md:border-b border-outline-variant flex flex-col h-full bg-surface-container-lowest ${"block"}`}>
              <div className="p-3 md:p-4 border-b border-outline-variant">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">search</span>
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full pl-10 pr-4 py-2 bg-surface-container border border-outline-variant rounded-full text-sm outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                <div className="p-4 border-b border-outline-variant bg-surface-container-low cursor-pointer hover:bg-surface-variant transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <img alt="Aura Studios" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-on-surface truncate">Aura Studios</span>
                        <span className="text-[10px] text-secondary">10:42 AM</span>
                      </div>
                      <p className="text-sm text-on-surface-variant truncate font-medium">We&apos;ve sent the moodboard...</p>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                </div>

                <div className="p-4 border-b border-outline-variant cursor-pointer hover:bg-surface-variant transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center flex-shrink-0">
                      <span className="font-headline-md text-on-tertiary-container text-lg">L</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-on-surface truncate">Luminary Collective</span>
                        <span className="text-[10px] text-secondary">Yesterday</span>
                      </div>
                      <p className="text-sm text-secondary truncate">Regarding the venue lighting...</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex md:col-span-8 flex-col h-full bg-surface md:min-h-[600px]">
              {/* Chat Header */}
              <div className="p-3 md:p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
                <div className="flex items-center gap-3">
                  <button className="md:hidden text-on-surface mr-1">
                    <span className="material-symbols-outlined">arrow_back</span>
                  </button>
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <img alt="Aura Studios" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80" />
                  </div>
                  <div>
                    <h3 className="font-bold text-on-surface">Aura Studios</h3>
                    <p className="text-[11px] text-secondary uppercase tracking-widest">Usually responds in 1 hour</p>
                  </div>
                </div>
                <button className="text-primary hover:text-on-surface transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="text-center">
                  <span className="text-[11px] text-secondary uppercase tracking-widest bg-surface-container px-3 py-1 rounded-full">Today</span>
                </div>

                <div className="flex gap-4 justify-end">
                  <div className="bg-primary text-white p-4 rounded-t-xl rounded-bl-xl max-w-[80%] shadow-sm">
                    <p>Hi team! We were wondering if you had any updates on the moodboard for our pre-shoot?</p>
                    <span className="text-[10px] opacity-70 mt-2 block text-right">09:15 AM</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 mt-auto">
                    <img alt="Aura Studios" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" />
                  </div>
                  <div className="bg-surface-container-high text-on-surface p-4 rounded-t-xl rounded-br-xl max-w-[80%] shadow-sm">
                    <p>Hello Elena! Yes, we have been working on it. We&apos;ve sent the moodboard for your engagement shoot to your email just now. Let us know your thoughts!</p>
                    <span className="text-[10px] text-secondary mt-2 block">10:42 AM</span>
                  </div>
                </div>
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-outline-variant bg-surface-container-lowest">
                <div className="flex items-center gap-2">
                  <button className="p-2 text-secondary hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">attach_file</span>
                  </button>
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="flex-1 bg-surface-container border border-outline-variant rounded-full px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
                  />
                  <button className="p-3 bg-primary text-white rounded-full hover:bg-surface-tint transition-colors shadow-sm flex items-center justify-center">
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>send</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}