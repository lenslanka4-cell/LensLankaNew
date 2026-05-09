"use client";

import React from "react";

export default function VendorMessagesPage() {
  return (
    <>
      <header className="mb-6 mt-6 md:mt-15 ">
        {/* <h2 className="font-headline-xl text-headline-xl text-primary mb-2 leading-tight">Studio Inbox</h2>
        <p className="text-secondary font-body-md text-sm md:text-body-lg">Communicate with couples and manage inquiries.</p> */}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 bg-surface border border-outline-variant rounded-xl overflow-hidden h-[calc(100vh-140px)] md:min-h-[600px]">
        {/* Chat List */}
        <div className="md:col-span-4 md:border-r border-r-0 md:border-b border-outline-variant flex flex-col h-full bg-surface-container-lowest">
          <div className="p-3 md:p-4 border-b border-outline-variant">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">search</span>
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 bg-surface-container border border-outline-variant rounded-full text-sm outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {/* Contact 1 - Active */}
            <div className="p-4 border-b border-outline-variant bg-surface-container-low cursor-pointer hover:bg-surface-variant transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <img alt="Dilini Perera" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uhKYuPxht6N-0x3F5OAAtrsjR2gf1qNx4H_Oq42hUoem4-ExbDfYO8WQTp9jbsJVpjgSVZBLJTU5Own0icxOBylvVw7Jky2-vODwQe9eycCC_zJL7rtJG7aiBnWj3CZ4kXHINOR6zC7SI142LDvPXQmbcwcY7slzOSy6o4K5qCab1Z_Bxf6y7NXS8Czli30-pXB81QlRCCO55a2adShwkXv8RXIme9AZe-cEhFDvRAqA9pRH2qq-tudcRJ4AQhfgyoOwMMBOOvDkQ" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-on-surface truncate">Dilini Perera</span>
                    <span className="text-[10px] text-secondary">2h ago</span>
                  </div>
                  <p className="text-sm text-on-surface-variant truncate font-medium">We loved your portfolio! Are you...</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-primary"></div>
              </div>
            </div>

            {/* Contact 2 */}
            <div className="p-4 border-b border-outline-variant cursor-pointer hover:bg-surface-variant transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center flex-shrink-0">
                  <span className="font-headline-md text-on-tertiary-container text-lg">A</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-on-surface truncate">Arjuna Wijesinghe</span>
                    <span className="text-[10px] text-secondary">Yesterday</span>
                  </div>
                  <p className="text-sm text-secondary truncate">Thanks for the quote. We&apos;ll discuss...</p>
                </div>
              </div>
            </div>

            {/* Contact 3 */}
            <div className="p-4 border-b border-outline-variant cursor-pointer hover:bg-surface-variant transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0">
                  <span className="font-headline-md text-on-primary-container text-lg">R</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-on-surface truncate">Ruwani Fernando</span>
                    <span className="text-[10px] text-secondary">Oct 28</span>
                  </div>
                  <p className="text-sm text-secondary truncate">Sent over the reference mood board...</p>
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
                <img alt="Dilini Perera" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uhKYuPxht6N-0x3F5OAAtrsjR2gf1qNx4H_Oq42hUoem4-ExbDfYO8WQTp9jbsJVpjgSVZBLJTU5Own0icxOBylvVw7Jky2-vODwQe9eycCC_zJL7rtJG7aiBnWj3CZ4kXHINOR6zC7SI142LDvPXQmbcwcY7slzOSy6o4K5qCab1Z_Bxf6y7NXS8Czli30-pXB81QlRCCO55a2adShwkXv8RXIme9AZe-cEhFDvRAqA9pRH2qq-tudcRJ4AQhfgyoOwMMBOOvDkQ" />
              </div>
              <div>
                <h3 className="font-bold text-on-surface">Dilini Perera</h3>
                <p className="text-[11px] text-secondary uppercase tracking-widest">Wedding inquiry • Dec 2025</p>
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

            {/* Incoming message (from couple) */}
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 mt-auto">
                <img alt="Dilini" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uhKYuPxht6N-0x3F5OAAtrsjR2gf1qNx4H_Oq42hUoem4-ExbDfYO8WQTp9jbsJVpjgSVZBLJTU5Own0icxOBylvVw7Jky2-vODwQe9eycCC_zJL7rtJG7aiBnWj3CZ4kXHINOR6zC7SI142LDvPXQmbcwcY7slzOSy6o4K5qCab1Z_Bxf6y7NXS8Czli30-pXB81QlRCCO55a2adShwkXv8RXIme9AZe-cEhFDvRAqA9pRH2qq-tudcRJ4AQhfgyoOwMMBOOvDkQ" />
              </div>
              <div className="bg-surface-container-high text-on-surface p-4 rounded-t-xl rounded-br-xl max-w-[80%] shadow-sm">
                <p>Hi Aura Studios! We loved your portfolio. Are you available for a wedding in Galle next December? We&apos;re looking for a fine art style coverage.</p>
                <span className="text-[10px] text-secondary mt-2 block">10:15 AM</span>
              </div>
            </div>

            {/* Outgoing message (from studio) */}
            <div className="flex gap-4 justify-end">
              <div className="bg-primary text-white p-4 rounded-t-xl rounded-bl-xl max-w-[80%] shadow-sm">
                <p>Hello Dilini! Thank you so much for reaching out. We&apos;d love to discuss your vision for the day. December in Galle is one of our favorite seasons to shoot!</p>
                <span className="text-[10px] opacity-70 mt-2 block text-right">10:42 AM</span>
              </div>
            </div>

            {/* Outgoing message */}
            <div className="flex gap-4 justify-end">
              <div className="bg-primary text-white p-4 rounded-t-xl rounded-bl-xl max-w-[80%] shadow-sm">
                <p>Could you share more details about the venue and the number of guests? That will help us put together a tailored package for you.</p>
                <span className="text-[10px] opacity-70 mt-2 block text-right">10:43 AM</span>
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
    </>
  );
}
