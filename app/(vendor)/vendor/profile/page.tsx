"use client";

import React, { useRef, useState, useEffect } from "react";
import { useProfilePicture } from "@/Hooks/useProfilePicture";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api"; // your axios instance

/* ── Shared form state type ── */
type VendorForm = {
  studioName: string;
  yearsOfExperience: string;
  bio: string;
  vendorCategory: string;
  specialties: string[];
};

const SPECIALTIES_OPTIONS = ["Candid", "Fine Art", "Traditional", "Documentary", "Vintage", "Cinematic"];

export default function VendorProfilePage() {
  const { user, token } = useAuth();

  // ── Shared form state (lifted up so PublishCard can read it) ──
  const [form, setForm] = useState<VendorForm>({
    studioName: "",
    yearsOfExperience: "",
    bio: "",
    vendorCategory: "Photographer",
    specialties: [],
  });

  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
  const [saveMessage, setSaveMessage] = useState("");
  const [loadingProfile, setLoadingProfile] = useState(true);

  // ── Load existing vendor data on mount ──
  useEffect(() => {
    if (!user?.id) return;

    const loadProfile = async () => {
      try {
        const response = await api.get(`/api/users/${user.id}`);
        const u = response.data.user;
        setForm({
          studioName:        u.studioName        ?? "",
          yearsOfExperience: u.yearsOfExperience ? String(u.yearsOfExperience) : "",
          bio:               u.bio               ?? "",
          vendorCategory:    u.vendorCategory    ?? "Photographer",
          specialties:       u.specialties       ?? [],
        });
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setLoadingProfile(false);
      }
    };

    loadProfile();
  }, [user?.id]);

  // ── Save Progress / Publish ──
  const handleSave = async (isPublishing = false) => {
    if (!user?.id) return;
    isPublishing ? setPublishing(true) : setSaving(true);
    setSaveStatus("idle");

    try {
      await api.put(`/api/users/${user.id}`, {
        studioName: form.studioName,
        yearsOfExperience: Number(form.yearsOfExperience),
        bio: form.bio,
        vendorCategory: form.vendorCategory,
        specialties: form.specialties,
        ...(isPublishing && { isPublished: true }),
      });

      setSaveStatus("success");
      setSaveMessage(isPublishing ? "Profile published successfully!" : "Progress saved successfully!");
    } catch (err: any) {
      setSaveStatus("error");
      setSaveMessage(err.response?.data?.message || "Save failed. Please try again.");
    } finally {
      setSaving(false);
      setPublishing(false);
      setTimeout(() => setSaveStatus("idle"), 3000);
    }
  };

  if (loadingProfile) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="flex flex-col items-center gap-4 text-secondary">
          <span className="material-symbols-outlined text-4xl animate-spin">progress_activity</span>
          <p className="text-body-md">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-12 pb-12 mt-6 md:mt-12 text-center md:text-start">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Form Canvas */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            <StudioIdentitySection form={form} setForm={setForm} user={user} token={token} />
            <SpecialtiesSection form={form} setForm={setForm} />
            <PortfolioSection />
            <PackageBuilderSection />
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-8">
            <div className="sticky top-28 flex flex-col gap-8">
              <CalendarWidget />
              <PublishCard
                onSave={() => handleSave(false)}
                onPublish={() => handleSave(true)}
                saving={saving}
                publishing={publishing}
                saveStatus={saveStatus}
                saveMessage={saveMessage}
              />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

/* ── Section 1: Studio Identity ── */
function StudioIdentitySection({
  form, setForm, user, token
}: {
  form: VendorForm;
  setForm: React.Dispatch<React.SetStateAction<VendorForm>>;
  user: any;
  token: string | null;
}) {
  const { previewUrl, status, error, fileInputRef, handleFileChange, handleRemove } = useProfilePicture(user?.id ?? "", token);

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
              <div
                className="w-24 h-24 rounded-full border-2 border-dashed border-outline-variant flex items-center justify-center bg-surface-container-low overflow-hidden group hover:border-primary transition-all cursor-pointer relative"
                onClick={() => fileInputRef.current?.click()}
              >
                {previewUrl ? (
                  <>
                    <img src={previewUrl} alt="Profile preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-full">
                      <span className="material-symbols-outlined text-white text-[20px]">edit</span>
                    </div>
                  </>
                ) : (
                  <span className="material-symbols-outlined text-outline group-hover:text-primary">person</span>
                )}
              </div>
              <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFileChange} />
              <div className="flex flex-col gap-2">
                <button className="flex items-center gap-2 text-primary font-label-sm text-label-sm border border-primary px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-all uppercase tracking-widest disabled:opacity-50" type="button" disabled={status === "uploading"} onClick={() => fileInputRef.current?.click()}>
                  <span className="material-symbols-outlined text-[18px]">upload</span>
                  {status === "uploading" ? "Uploading..." : previewUrl ? "Change Photo" : "Upload Photo"}
                </button>
                {previewUrl && (
                  <button className="flex items-center gap-2 text-error font-label-sm text-label-sm border border-error/40 px-4 py-2 rounded-full hover:bg-error hover:text-white transition-all uppercase tracking-widest disabled:opacity-50" type="button" disabled={status === "uploading"} onClick={handleRemove}>
                    <span className="material-symbols-outlined text-[18px]">delete</span>Remove
                  </button>
                )}
                {error ? <p className="text-[10px] text-error">{error}</p> : status === "success" ? <p className="text-[10px] text-primary">Photo uploaded successfully.</p> : <p className="text-[10px] text-secondary">Min. 400x400px. JPG, PNG, or WEBP.</p>}
              </div>
            </div>
          </div>

          {/* Vendor Category */}
          <div className="flex flex-col gap-4">
            <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Vendor Category</label>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shadow-sm border border-outline-variant/30">
                <span className="material-symbols-outlined text-4xl">photo_camera</span>
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <select
                  className="bg-surface-container-low border border-outline-variant/30 rounded px-4 py-3 focus:border-primary outline-none w-full text-body-md"
                  value={form.vendorCategory}
                  onChange={e => setForm(f => ({ ...f, vendorCategory: e.target.value }))}
                >
                  <option value="Photographer">Photographer</option>
                  <option value="Makeup Artist">Makeup Artist</option>
                  <option value="DJ Artist">DJ Artist</option>
                  <option value="Decorator">Decorator</option>
                  <option value="Wedding Venue">Wedding Venue</option>
                  <option value="Event Planner">Event Planner</option>
                </select>
                <p className="text-[10px] text-secondary">Your category determines the icon displayed on your vendor card.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Name */}
        <div className="flex flex-col gap-2">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Studio Name</label>
          <input
            className="bg-surface-container-low border border-outline-variant/30 rounded px-4 py-3 focus:border-primary outline-none text-body-md"
            placeholder="e.g. Celestial Frames"
            type="text"
            value={form.studioName}
            onChange={e => setForm(f => ({ ...f, studioName: e.target.value }))}
          />
        </div>

        {/* Years of Experience */}
        <div className="flex flex-col gap-2">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Years of Experience</label>
          <input
            className="bg-surface-container-low border border-outline-variant/30 rounded px-4 py-3 focus:border-primary outline-none text-body-md"
            placeholder="e.g. 8"
            type="number"
            value={form.yearsOfExperience}
            onChange={e => setForm(f => ({ ...f, yearsOfExperience: e.target.value }))}
          />
        </div>

        {/* Bio */}
        <div className="md:col-span-2 flex flex-col gap-2">
          <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Studio Biography</label>
          <textarea
            className="bg-surface-container-low border border-outline-variant/30 rounded px-4 py-3 focus:border-primary outline-none text-body-md resize-none min-h-[160px]"
            placeholder="Tell couples about your unique approach and artistic philosophy..."
            value={form.bio}
            onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
          />
        </div>
      </div>
    </section>
  );
}

/* ── Section 2: Specialties & Style ── */
function SpecialtiesSection({ form, setForm }: { form: VendorForm; setForm: React.Dispatch<React.SetStateAction<VendorForm>> }) {
  const toggle = (label: string) =>
    setForm(f => ({
      ...f,
      specialties: f.specialties.includes(label) ? f.specialties.filter(s => s !== label) : [...f.specialties, label],
    }));

  return (
    <section className="bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-shadow border border-surface-container" id="specialties">
      <div className="flex items-center gap-3 mb-10">
        <span className="font-headline-md text-headline-md text-primary">02. Specialties &amp; Style</span>
      </div>
      <div className="flex flex-wrap gap-4">
        {SPECIALTIES_OPTIONS.map(label => (
          <button
            key={label}
            type="button"
            onClick={() => toggle(label)}
            className={`px-8 py-4 rounded-full border text-body-md transition-all ${
              form.specialties.includes(label)
                ? "bg-primary-container text-on-primary-container border-primary-container"
                : "border-outline-variant hover:bg-surface-variant"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}

/* ── Section 3: Portfolio ── */
type PortfolioItem = { id: number; url: string; alt: string; featured: boolean; tall?: boolean };
const INITIAL_PORTFOLIO: PortfolioItem[] = [
  { id: 1, url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80", alt: "Wedding Portrait", featured: false },
  { id: 2, url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80", alt: "Beach Wedding", featured: true, tall: true },
  { id: 3, url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80", alt: "Wedding Venue", featured: false },
];

function PortfolioSection() {
  const [items, setItems] = useState<PortfolioItem[]>(INITIAL_PORTFOLIO);
  const [nextId, setNextId] = useState(INITIAL_PORTFOLIO.length + 1);
  const [lightbox, setLightbox] = useState<PortfolioItem | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const MAX_ITEMS = 9;

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    const toAdd = files.slice(0, MAX_ITEMS - items.length);
    if (toAdd.some(f => !["image/jpeg", "image/png", "image/webp"].includes(f.type))) { setUploadError("Only JPG, PNG, or WEBP files are allowed."); return; }
    if (toAdd.some(f => f.size > 10 * 1024 * 1024)) { setUploadError("Each file must be under 10 MB."); return; }
    setUploadError(null);
    let id = nextId;
    setItems(prev => [...prev, ...toAdd.map(f => ({ id: id++, url: URL.createObjectURL(f), alt: f.name.replace(/\.[^.]+$/, ""), featured: false }))]);
    setNextId(id);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <>
      <section className="bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-shadow border border-surface-container" id="portfolio">
        <div className="flex items-center justify-between mb-3">
          <span className="font-headline-md text-headline-md text-primary">03. Portfolio Masonry</span>
          <button className="flex items-center gap-2 text-primary font-label-sm text-label-sm border border-primary px-6 py-2.5 rounded-full hover:bg-primary hover:text-white transition-all uppercase tracking-widest disabled:opacity-40" type="button" disabled={items.length >= MAX_ITEMS} onClick={() => fileInputRef.current?.click()}>
            <span className="material-symbols-outlined text-[20px]">add_a_photo</span> Upload New
          </button>
        </div>
        <div className="flex items-center justify-between mb-8">
          <p className="text-[11px] text-secondary">{items.length}/{MAX_ITEMS} photos uploaded</p>
          {uploadError && <p className="text-[11px] text-error">{uploadError}</p>}
        </div>
        <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" multiple className="hidden" onChange={handleUpload} />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {items.map(item => (
            <div key={item.id} className={`relative group overflow-hidden rounded-xl bg-surface-container-highest ${item.tall ? "aspect-[3/4] md:row-span-2" : "aspect-square"}`}>
              <img src={item.url} alt={item.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              {item.featured && <div className="absolute top-3 left-3 bg-primary text-white text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-widest flex items-center gap-1 z-10"><span className="material-symbols-outlined text-[12px]">star</span>Featured</div>}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 z-10">
                <button className="bg-white p-3 rounded-full hover:bg-error transition-all shadow-lg" type="button" onClick={() => setItems(p => p.filter(i => i.id !== item.id))}><span className="material-symbols-outlined text-error text-[20px]">delete</span></button>
                <button className={`p-3 rounded-full transition-all shadow-lg ${item.featured ? "bg-primary" : "bg-white hover:bg-primary"}`} type="button" onClick={() => setItems(p => p.map(i => i.id === item.id ? { ...i, featured: !i.featured } : i))}><span className={`material-symbols-outlined text-[20px] ${item.featured ? "text-white" : "text-primary"}`}>{item.featured ? "star" : "star_border"}</span></button>
                <button className="bg-white p-3 rounded-full hover:bg-primary transition-all shadow-lg" type="button" onClick={() => setLightbox(item)}><span className="material-symbols-outlined text-primary text-[20px]">open_in_full</span></button>
              </div>
            </div>
          ))}
          {items.length < MAX_ITEMS && (
            <div className="border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center gap-4 aspect-square group hover:border-primary hover:bg-primary/5 transition-all cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary">add</span>
              <span className="text-label-sm font-label-sm text-outline group-hover:text-primary uppercase tracking-widest text-center px-2">Add Photo</span>
            </div>
          )}
        </div>
      </section>
      {lightbox && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6" onClick={() => setLightbox(null)}>
          <div className="relative max-w-3xl w-full" onClick={e => e.stopPropagation()}>
            <img src={lightbox.url} alt={lightbox.alt} className="w-full max-h-[85vh] object-contain rounded-xl shadow-2xl" />
            <button className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-sm" onClick={() => setLightbox(null)}><span className="material-symbols-outlined">close</span></button>
            <p className="text-white/70 text-sm text-center mt-4 uppercase tracking-widest">{lightbox.alt}</p>
          </div>
        </div>
      )}
    </>
  );
}

/* ── Section 4: Package Builder ── */
type PackageItem = { id: number; name: string; inclusions: string; price: string };
const INITIAL_PACKAGES: PackageItem[] = [
  { id: 1, name: "Signature Wedding Story", inclusions: "10 Hours coverage, 2 Photographers, High-res digital gallery, Premium album (40 pages).", price: "250,000" },
  { id: 2, name: "Essentials Package", inclusions: "", price: "150,000" },
];

function PackageBuilderSection() {
  const [packages, setPackages] = useState<PackageItem[]>(INITIAL_PACKAGES);
  const [nextId, setNextId] = useState(INITIAL_PACKAGES.length + 1);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const MAX_PACKAGES = 6;
  const fmt = (v: string) => v.replace(/\D/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return (
    <section className="bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-shadow border border-surface-container" id="pricing">
      <div className="flex items-center justify-between mb-3">
        <span className="font-headline-md text-headline-md text-primary">04. Package Builder</span>
        <button className="text-primary font-label-sm text-label-sm flex items-center gap-2 hover:opacity-70 uppercase tracking-widest disabled:opacity-30" type="button" disabled={packages.length >= MAX_PACKAGES} onClick={() => { setPackages(p => [...p, { id: nextId, name: "", inclusions: "", price: "" }]); setNextId(n => n + 1); }}>
          <span className="material-symbols-outlined text-xl">add</span> Add Package
        </button>
      </div>
      <p className="text-[11px] text-secondary mb-8">{packages.length}/{MAX_PACKAGES} packages</p>
      {packages.length === 0 && (
        <div className="border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center gap-4 py-16 cursor-pointer hover:border-primary hover:bg-primary/5 group" onClick={() => { setPackages([{ id: nextId, name: "", inclusions: "", price: "" }]); setNextId(n => n + 1); }}>
          <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary">add_box</span>
          <span className="text-label-sm font-label-sm text-outline group-hover:text-primary uppercase tracking-widest">Create your first package</span>
        </div>
      )}
      <div className="space-y-8">
        {packages.map((pkg, index) => (
          <div key={pkg.id} className="bg-surface-container-low/50 p-6 md:p-8 rounded-xl border border-outline-variant/30 relative group/card">
            <div className="absolute top-5 right-5 flex items-center gap-2 opacity-0 group-hover/card:opacity-100 transition-opacity">
              <button className="p-1.5 rounded-lg text-outline hover:text-primary hover:bg-primary/10" type="button" disabled={packages.length >= MAX_PACKAGES} onClick={() => { setPackages(p => [...p, { ...pkg, id: nextId, name: pkg.name + " (Copy)" }]); setNextId(n => n + 1); }}>
                <span className="material-symbols-outlined text-[20px]">content_copy</span>
              </button>
              {deleteConfirm === pkg.id ? (
                <div className="flex items-center gap-2 bg-error-container px-3 py-1.5 rounded-lg">
                  <span className="text-[11px] text-on-error-container font-medium">Remove?</span>
                  <button className="text-[11px] text-error font-semibold hover:underline" type="button" onClick={() => { setPackages(p => p.filter(x => x.id !== pkg.id)); setDeleteConfirm(null); }}>Yes</button>
                  <button className="text-[11px] text-on-surface-variant hover:underline" type="button" onClick={() => setDeleteConfirm(null)}>No</button>
                </div>
              ) : (
                <button className="p-1.5 rounded-lg text-outline hover:text-error hover:bg-error/10" type="button" onClick={() => setDeleteConfirm(pkg.id)}>
                  <span className="material-symbols-outlined text-[20px]">delete</span>
                </button>
              )}
            </div>
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-[11px] font-bold mb-6">{index + 1}</span>
            <div className="grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest">Package Name</label>
                  <input className="bg-transparent border-b border-outline-variant/50 focus:border-primary p-0 py-2 text-headline-md font-medium outline-none placeholder:text-outline-variant" type="text" placeholder="e.g. Signature Wedding Story" value={pkg.name} onChange={e => setPackages(p => p.map(x => x.id === pkg.id ? { ...x, name: e.target.value } : x))} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest">Inclusions</label>
                  <textarea className="bg-transparent border-b border-outline-variant/50 focus:border-primary p-0 py-2 text-body-md resize-none outline-none placeholder:text-outline-variant" rows={2} placeholder="e.g. 10 Hours coverage..." value={pkg.inclusions} onChange={e => setPackages(p => p.map(x => x.id === pkg.id ? { ...x, inclusions: e.target.value } : x))} />
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-2">
                <label className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest">Base Price (LKR)</label>
                <div className="flex items-end gap-3 h-full pb-2">
                  <span className="text-headline-md font-medium text-secondary shrink-0">LKR</span>
                  <input className="bg-transparent border-b border-outline-variant/50 focus:border-primary p-0 py-1 text-headline-md font-medium w-full text-right outline-none placeholder:text-outline-variant" type="text" inputMode="numeric" placeholder="0" value={pkg.price} onChange={e => setPackages(p => p.map(x => x.id === pkg.id ? { ...x, price: fmt(e.target.value) } : x))} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {packages.length > 0 && packages.length < MAX_PACKAGES && (
        <button className="mt-8 w-full border-2 border-dashed border-outline-variant rounded-xl py-5 flex items-center justify-center gap-3 text-outline hover:border-primary hover:text-primary hover:bg-primary/5 uppercase tracking-widest text-label-sm font-label-sm group" type="button" onClick={() => { setPackages(p => [...p, { id: nextId, name: "", inclusions: "", price: "" }]); setNextId(n => n + 1); }}>
          <span className="material-symbols-outlined text-xl">add</span> Add another package
        </button>
      )}
    </section>
  );
}

/* ── Calendar Widget ── */
function CalendarWidget() {
  const days = [27, 28, 29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
  const bookedDays = [2, 12, 13];
  const today = 6;
  return (
    <section className="bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-shadow border border-surface-container">
      <div className="flex items-center justify-between mb-8">
        <span className="font-headline-md text-headline-md text-primary">Calendar</span>
        <div className="flex gap-4">
          <button className="material-symbols-outlined text-on-surface-variant hover:text-primary">chevron_left</button>
          <button className="material-symbols-outlined text-on-surface-variant hover:text-primary">chevron_right</button>
        </div>
      </div>
      <div className="text-center font-label-sm text-label-sm tracking-[0.2em] mb-8 text-secondary">NOVEMBER 2024</div>
      <div className="grid grid-cols-7 gap-1 text-center text-label-sm mb-4 font-semibold text-outline">
        <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
      </div>
      <div className="grid grid-cols-7 gap-y-3">
        {days.map((d, i) => {
          let cls = "aspect-square flex items-center justify-center text-body-md rounded-full cursor-pointer transition-colors ";
          if (d > 20) cls += "text-outline-variant";
          else if (bookedDays.includes(d)) cls += "bg-error-container text-on-error-container";
          else if (d === today) cls += "bg-primary-container text-on-primary-container";
          else cls += "hover:bg-surface-container-high";
          return <div key={i} className={cls}>{d}</div>;
        })}
      </div>
      <div className="mt-10 flex flex-col gap-3 pt-6 border-t border-surface-container">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3"><span className="w-2.5 h-2.5 rounded-full bg-error-container ring-1 ring-error/20"></span><span className="text-label-sm font-label-sm text-secondary uppercase tracking-widest">Booked</span></div>
          <span className="text-label-sm font-label-sm text-outline">12 DATES</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3"><span className="w-2.5 h-2.5 rounded-full border border-outline-variant bg-white"></span><span className="text-label-sm font-label-sm text-secondary uppercase tracking-widest">Available</span></div>
          <span className="text-label-sm font-label-sm text-outline">18 DATES</span>
        </div>
      </div>
    </section>
  );
}

/* ── Publish Card ── */
function PublishCard({ onSave, onPublish, saving, publishing, saveStatus, saveMessage }: {
  onSave: () => void;
  onPublish: () => void;
  saving: boolean;
  publishing: boolean;
  saveStatus: "idle" | "success" | "error";
  saveMessage: string;
}) {
  return (
    <div className="bg-inverse-surface p-8 rounded-xl text-white space-y-8 shadow-2xl">
      <div className="space-y-3">
        <h3 className="font-headline-md text-headline-md text-inverse-on-surface">Ready to Publish?</h3>
        <p className="font-body-md text-surface-variant">Your profile is 85% complete. Add a profile video to reach the top 10% of local studios.</p>
        <div className="w-full bg-white/10 h-1.5 rounded-full mt-4 overflow-hidden">
          <div className="bg-primary h-full w-[85%] rounded-full"></div>
        </div>
      </div>

      {/* Status feedback */}
      {saveStatus !== "idle" && (
        <p className={`text-[12px] font-medium text-center ${saveStatus === "success" ? "text-primary" : "text-error"}`}>
          {saveMessage}
        </p>
      )}

      <div className="flex flex-col gap-4">
        <button
          className="w-full bg-primary text-white py-5 rounded-lg font-label-sm text-label-sm tracking-[0.2em] hover:brightness-110 transition-all uppercase font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={onPublish}
          disabled={saving || publishing}
        >
          {publishing ? "Publishing..." : "Publish Profile"}
        </button>
        <button
          className="w-full border border-surface-variant/30 text-surface-variant py-5 rounded-lg font-label-sm text-label-sm tracking-[0.2em] hover:bg-white/5 transition-all uppercase font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={onSave}
          disabled={saving || publishing}
        >
          {saving ? "Saving..." : "Save Progress"}
        </button>
      </div>
    </div>
  );
}