"use client";

import React from "react";

export default function VendorProfilePage() {
  return (
    <>
      {/* Header for Notifications */}
      {/* <header className="h-16 md:h-20 flex justify-end items-center w-full">
        <div className="flex items-center gap-4">
          <button className="material-symbols-outlined text-primary p-2 hover:bg-surface-container rounded-full transition-colors">notifications</button>
          <button className="material-symbols-outlined text-primary p-2 hover:bg-surface-container rounded-full transition-colors">account_circle</button>
        </div>
      </header> */}

      <div className="flex flex-col gap-12 pb-12 mt-6 md:mt-12 text-center md:text-start">
        {/* Hero Title */}
        {/* <section className="max-w-4xl">
          <h1 className="font-headline-xl text-headline-xl text-on-surface mb-4">Complete Your Studio Profile</h1>
          <p className="text-body-lg font-body-lg text-on-surface-variant">Curate your digital storefront to attract couples looking for timeless, premium wedding photography across Sri Lanka.</p>
        </section> */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Form Canvas */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            <StudioIdentitySection />
            <SpecialtiesSection />
            <PortfolioSection />
            <PackageBuilderSection />
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-8">
            <div className="sticky top-28 flex flex-col gap-8">
              <CalendarWidget />
              <PublishCard />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

/* ── Section 1: Studio Identity ── */
function StudioIdentitySection() {
  return (
    <section className="bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-shadow border border-surface-container" id="identity">
      <div className="flex items-center gap-3 mb-10">
        <span className="font-headline-md text-headline-md text-primary">01. Studio Identity</span>
      </div>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="md:col-span-2 grid md:grid-cols-2 gap-10 mb-4">
          {/* Profile Image Upload */}
          <div className="flex flex-col gap-4">
            <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Vendor Profile Image</label>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full border-2 border-dashed border-outline-variant flex items-center justify-center bg-surface-container-low group hover:border-primary transition-all">
                <span className="material-symbols-outlined text-outline group-hover:text-primary">person</span>
              </div>
              <div className="flex flex-col gap-2">
                <button className="flex items-center gap-2 text-primary font-label-sm text-label-sm border border-primary px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-all uppercase tracking-widest" type="button">
                  <span className="material-symbols-outlined text-[18px]">upload</span>
                  Upload Photo
                </button>
                <p className="text-[10px] text-secondary">Min. 400x400px. JPG or PNG.</p>
              </div>
            </div>
          </div>
<<<<<<< HEAD
          {/* Logo Upload */}
          <div className="flex flex-col gap-4">
            <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Studio Logo</label>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-lg border-2 border-dashed border-outline-variant flex items-center justify-center bg-surface-container-low group hover:border-primary transition-all">
                <span className="material-symbols-outlined text-outline group-hover:text-primary">branding_watermark</span>
              </div>
              <div className="flex flex-col gap-2">
                <button className="flex items-center gap-2 text-primary font-label-sm text-label-sm border border-primary px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-all uppercase tracking-widest" type="button">
                  <span className="material-symbols-outlined text-[18px]">upload</span>
                  Upload Logo
                </button>
                <p className="text-[10px] text-secondary">Transparent PNG preferred.</p>
=======
          {/* Vendor Category Select */}
          <div className="flex flex-col gap-4">
            <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Vendor Category</label>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shadow-sm border border-outline-variant/30">
                <span className="material-symbols-outlined text-4xl">photo_camera</span>
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <select className="bg-surface-container-low border border-outline-variant/30 rounded px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-body-md outline-none w-full">
                  <option value="Photographer">Photographer</option>
                  <option value="Makeup Artist">Makeup Artist</option>
                  <option value="DJ Artist">DJ Artist</option>
                  <option value="Decorator">Decorator</option>
                  <option value="Wedding Venue">Wedding Venue</option>
                  <option value="Event Planner">Event Planner</option>
                </select>
                <p className="text-[10px] text-secondary">Your category determines the icon displayed on your vendor card.</p>
>>>>>>> frontend
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Studio Name</label>
          <input className="bg-surface-container-low border border-outline-variant/30 rounded px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-body-md outline-none" placeholder="e.g. Celestial Frames" type="text" defaultValue="Aura Studios" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Years of Experience</label>
          <input className="bg-surface-container-low border border-outline-variant/30 rounded px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-body-md outline-none" placeholder="e.g. 8" type="number" defaultValue="8" />
        </div>
        <div className="md:col-span-2 flex flex-col gap-2">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Studio Biography</label>
          <textarea className="bg-surface-container-low border border-outline-variant/30 rounded px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-body-md resize-none min-h-[160px] outline-none" placeholder="Tell couples about your unique approach and artistic philosophy..." defaultValue="At Aura Studios, we believe every wedding tells a story that deserves to be told with elegance and truth. Based in Colombo, we specialize in high-end editorial wedding photography..." />
        </div>
      </div>
    </section>
  );
}

/* ── Section 2: Specialties & Style ── */
function SpecialtiesSection() {
  const styles = [
    { label: "Candid", checked: false },
    { label: "Fine Art", checked: true },
    { label: "Traditional", checked: false },
    { label: "Documentary", checked: true },
    { label: "Vintage", checked: false },
    { label: "Cinematic", checked: false },
  ];
  return (
    <section className="bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-shadow border border-surface-container" id="specialties">
      <div className="flex items-center gap-3 mb-10">
        <span className="font-headline-md text-headline-md text-primary">02. Specialties &amp; Style</span>
      </div>
      <div className="flex flex-wrap gap-4">
        {styles.map((s) => (
          <label key={s.label} className="group cursor-pointer">
            <input className="hidden peer" type="checkbox" defaultChecked={s.checked} />
            <span className="px-8 py-4 rounded-full border border-outline-variant text-body-md peer-checked:bg-primary-container peer-checked:text-on-primary-container peer-checked:border-primary-container transition-all group-hover:bg-surface-variant block">
              {s.label}
            </span>
          </label>
        ))}
      </div>
    </section>
  );
}

/* ── Section 3: Portfolio ── */
function PortfolioSection() {
  return (
    <section className="bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-shadow border border-surface-container" id="portfolio">
      <div className="flex items-center justify-between mb-10">
        <span className="font-headline-md text-headline-md text-primary">03. Portfolio Masonry</span>
        <button className="flex items-center gap-2 text-primary font-label-sm text-label-sm border border-primary px-6 py-2.5 rounded-full hover:bg-primary hover:text-white transition-all uppercase tracking-widest">
          <span className="material-symbols-outlined text-[20px]">add_a_photo</span>
          Upload New
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {/* Image 1 */}
        <div className="relative group aspect-square overflow-hidden rounded-xl bg-surface-container-highest">
          <img alt="Wedding Portrait" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80" />
          <PortfolioOverlay />
        </div>
        {/* Image 2 - tall */}
        <div className="relative group aspect-[3/4] md:row-span-2 overflow-hidden rounded-xl bg-surface-container-highest">
          <img alt="Beach Wedding" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80" />
          <PortfolioOverlay />
        </div>
        {/* Video Preview */}
        <div className="relative group aspect-square overflow-hidden rounded-xl bg-surface-container-highest flex items-center justify-center">
          <img alt="Video" className="absolute inset-0 w-full h-full object-cover blur-[2px] opacity-60" src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80" />
          <span className="material-symbols-outlined text-white text-6xl relative z-10 drop-shadow-lg">play_circle</span>
        </div>
        {/* Add Highlight */}
        <div className="border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center gap-4 aspect-square group hover:border-primary hover:bg-primary/5 transition-all cursor-pointer">
          <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary transition-all">add</span>
          <span className="text-label-sm font-label-sm text-outline group-hover:text-primary transition-all uppercase tracking-widest">Add Highlight</span>
        </div>
        {/* Empty Placeholder */}
        <div className="relative aspect-square overflow-hidden rounded-xl bg-surface-container-highest">
          <div className="w-full h-full bg-surface-container flex items-center justify-center">
            <span className="material-symbols-outlined text-outline-variant text-5xl">image</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function PortfolioOverlay() {
  return (
    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
      <button className="bg-white p-3 rounded-full hover:bg-primary hover:text-white transition-all">
        <span className="material-symbols-outlined text-primary hover:text-white">delete</span>
      </button>
      <button className="bg-white p-3 rounded-full hover:bg-primary hover:text-white transition-all">
        <span className="material-symbols-outlined text-primary hover:text-white">star</span>
      </button>
    </div>
  );
}

/* ── Section 4: Package Builder ── */
function PackageBuilderSection() {
  return (
    <section className="bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-shadow border border-surface-container" id="pricing">
      <div className="flex items-center justify-between mb-10">
        <span className="font-headline-md text-headline-md text-primary">04. Package Builder</span>
        <button className="text-primary font-label-sm text-label-sm flex items-center gap-2 hover:opacity-70 transition-all uppercase tracking-widest">
          <span className="material-symbols-outlined text-xl">add</span> Add Package
        </button>
      </div>
      <div className="space-y-8">
        {/* Package 1 */}
        <div className="bg-surface-container-low/50 p-6 md:p-8 rounded-xl border border-outline-variant/30 relative">
          <button className="absolute top-6 right-6 material-symbols-outlined text-outline hover:text-error transition-colors">close</button>
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest">Package Name</label>
                <input className="bg-transparent border-b border-outline-variant/50 focus:border-primary transition-all p-0 py-2 text-headline-md font-medium outline-none" type="text" defaultValue="Signature Wedding Story" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest">Inclusions</label>
                <textarea className="bg-transparent border-b border-outline-variant/50 focus:border-primary transition-all p-0 py-2 text-body-md resize-none outline-none" rows={2} defaultValue="10 Hours coverage, 2 Photographers, High-res digital gallery, Premium album (40 pages)." />
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest">Base Price (LKR)</label>
              <div className="flex items-end gap-3 h-full pb-2">
                <span className="text-headline-md font-medium text-secondary">LKR</span>
                <input className="bg-transparent border-b border-outline-variant/50 focus:border-primary transition-all p-0 py-1 text-headline-md font-medium w-full text-right outline-none" type="text" defaultValue="250,000" />
              </div>
            </div>
          </div>
        </div>
        {/* Package 2 (inactive) */}
        <div className="bg-surface-container-low/20 p-6 md:p-8 rounded-xl border border-dashed border-outline-variant/30 opacity-60 hover:opacity-100 transition-opacity">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest">Package Name</label>
                <input className="bg-transparent border-b border-outline-variant/50 focus:border-primary transition-all p-0 py-2 text-headline-md font-medium outline-none" type="text" defaultValue="Essentials Package" />
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest">Base Price (LKR)</label>
              <div className="flex items-end gap-3 h-full pb-2">
                <span className="text-headline-md font-medium text-secondary">LKR</span>
                <input className="bg-transparent border-b border-outline-variant/50 focus:border-primary transition-all p-0 py-1 text-headline-md font-medium w-full text-right outline-none" type="text" defaultValue="150,000" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Calendar Widget ── */
function CalendarWidget() {
  const days = [27, 28, 29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
  const bookedDays = [2, 12, 13];
  const today = 6;

  return (
    <section className="bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-shadow border border-surface-container" id="calendar">
      <div className="flex items-center justify-between mb-8">
        <span className="font-headline-md text-headline-md text-primary">Calendar</span>
        <div className="flex gap-4">
          <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">chevron_left</button>
          <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">chevron_right</button>
        </div>
      </div>
      <div className="text-center font-label-sm text-label-sm tracking-[0.2em] mb-8 text-secondary">NOVEMBER 2024</div>
      <div className="grid grid-cols-7 gap-1 text-center text-label-sm mb-4 font-semibold text-outline">
        <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
      </div>
      <div className="grid grid-cols-7 gap-y-3">
        {days.map((d, i) => {
          const isGray = d > 20;
          const isBooked = bookedDays.includes(d);
          const isToday = d === today;
          let cls = "aspect-square flex items-center justify-center text-body-md rounded-full cursor-pointer transition-colors ";
          if (isGray) cls += "text-outline-variant";
          else if (isBooked) cls += "bg-error-container text-on-error-container";
          else if (isToday) cls += "bg-primary-container text-on-primary-container";
          else cls += "hover:bg-surface-container-high";
          return <div key={i} className={cls}>{d}</div>;
        })}
      </div>
      <div className="mt-10 flex flex-col gap-3 pt-6 border-t border-surface-container">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-error-container ring-1 ring-error/20"></span>
            <span className="text-label-sm font-label-sm text-secondary uppercase tracking-widest">Booked</span>
          </div>
          <span className="text-label-sm font-label-sm text-outline">12 DATES</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full border border-outline-variant bg-white"></span>
            <span className="text-label-sm font-label-sm text-secondary uppercase tracking-widest">Available</span>
          </div>
          <span className="text-label-sm font-label-sm text-outline">18 DATES</span>
        </div>
      </div>
    </section>
  );
}

/* ── Publish Card ── */
function PublishCard() {
  return (
    <div className="bg-inverse-surface p-8 rounded-xl text-white space-y-8 shadow-2xl">
      <div className="space-y-3">
        <h3 className="font-headline-md text-headline-md text-inverse-on-surface">Ready to Publish?</h3>
        <p className="font-body-md text-surface-variant">Your profile is 85% complete. Add a profile video to reach the top 10% of local studios.</p>
        <div className="w-full bg-white/10 h-1.5 rounded-full mt-4 overflow-hidden">
          <div className="bg-primary h-full w-[85%] rounded-full"></div>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <button className="w-full bg-primary text-white py-5 rounded-lg font-label-sm text-label-sm tracking-[0.2em] hover:brightness-110 transition-all uppercase font-semibold">Publish Profile</button>
        <button className="w-full border border-surface-variant/30 text-surface-variant py-5 rounded-lg font-label-sm text-label-sm tracking-[0.2em] hover:bg-white/5 transition-all uppercase font-semibold">Save Progress</button>
      </div>
    </div>
  );
}
