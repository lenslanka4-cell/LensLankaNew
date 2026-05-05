import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function VendorsSortingPage() {
  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-primary-fixed-dim selection:text-on-primary-fixed flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-container-max mx-auto flex gap-gutter px-margin-mobile md:px-gutter w-full mt-8 mb-16">
        {/* SideNavBar (Filters) */}
        <aside className="hidden lg:flex flex-col p-8 gap-unit sticky top-24 h-[calc(100vh-100px)] bg-surface-container-low dark:bg-surface-container shadow-sm w-80 shrink-0">
          <div className="mb-6">
            <h2 className="font-headline-md text-headline-md text-on-surface">Filters</h2>
            <p className="text-on-surface-variant font-body-md opacity-70">Refine your search</p>
          </div>
          
          <div className="flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
            {/* Location */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Location</label>
              <select className="w-full bg-transparent border border-outline-variant p-3 font-body-md rounded-lg focus:ring-primary focus:border-primary outline-none transition-all">
                <option>All Districts</option>
                <option>Colombo</option>
                <option>Kandy</option>
                <option>Galle</option>
                <option>Negombo</option>
              </select>
            </div>
            
            {/* Budget */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Budget (Rs)</label>
              <input className="w-full h-1 bg-outline-variant rounded-lg appearance-none cursor-pointer accent-primary" max="1000000" min="50000" step="10000" type="range" />
              <div className="flex justify-between text-xs text-on-surface-variant mt-2">
                <span>50k</span>
                <span>1M+</span>
              </div>
            </div>
            
            {/* Wedding Type */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Wedding Type</label>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="w-5 h-5 border-outline-variant text-primary focus:ring-primary" name="type" type="radio" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Indoor</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-5 h-5 border-outline-variant text-primary focus:ring-primary" name="type" type="radio" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Outdoor</span>
                </label>
              </div>
            </div>
            
            {/* Photography Style */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Photography Style</label>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Traditional</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Cinematic</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Candid</span>
                </label>
              </div>
            </div>
            
            {/* Services */}
            <div>
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Services</label>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Photography</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Videography</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-5 h-5 rounded-sm border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">Drone</span>
                </label>
              </div>
            </div>
            
            {/* Availability */}
            <div className="mb-8">
              <label className="block font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Availability</label>
              <input className="w-full bg-transparent border border-outline-variant p-3 font-body-md rounded-lg focus:ring-primary focus:border-primary outline-none transition-all" type="date" />
            </div>
          </div>
          
          <button className="mt-auto w-full bg-primary text-on-primary py-4 rounded-full font-label-sm uppercase tracking-widest hover:bg-tertiary transition-all duration-300 shadow-sm active:scale-95">
            Apply Filters
          </button>
        </aside>

        {/* Main Content Area */}
        <section className="flex-1 overflow-x-hidden pt-8">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h1 className="font-headline-xl text-headline-xl text-on-surface mb-2">Find Your Photographer</h1>
              <p className="text-on-surface-variant font-body-lg italic">128 exquisite storytellers found for your wedding</p>
            </div>
            <div className="flex items-center gap-4 text-on-surface-variant font-label-sm">
              <span>Sort by:</span>
              <button className="flex items-center gap-1 font-bold text-primary uppercase tracking-widest">
                Recommended <span className="material-symbols-outlined text-[18px]">keyboard_arrow_down</span>
              </button>
            </div>
          </header>

          {/* Photographer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="group relative bg-surface-container-lowest overflow-hidden transition-all duration-500 hover:-translate-y-2">
              <div className="aspect-[4/5] overflow-hidden">
                <img alt="Stunning portfolio" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida/ADBb0uigSmQUnGDlUqRmKnSXd38WgNaUG9_mwgmUFF4sajg2-eJOjOTz5IhDOVoCZSv1nYmT89Xj2XkpjyOlrAX65XJHXMFNwc0J9n94rm50_evF4bNcz9jbect_mym9Icqryf484so55Xp2v9RKfejoQkZRCq3W-IkBuevlZ8DWdIoAso119zRCrkK0Vs04YOmqsBG4q3wGbLBzcnhCQRh8NOmp2SklDdAiQq1xrRWNfMu2upUuO7vDCA9PTMdrVJ9nGBgobVcCSpvv5B0" />
                <div className="absolute top-4 right-4 bg-surface/90 px-3 py-1 backdrop-blur-sm">
                  <span className="font-label-sm text-[10px] uppercase tracking-widest text-primary">Featured</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Amara Studio</h3>
                  <div className="flex items-center gap-1 text-primary">
                    <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="font-label-sm">4.9 (42)</span>
                  </div>
                </div>
                <p className="font-body-md text-on-surface-variant mb-6">Colombo, Sri Lanka</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Fine Art</span>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Cinematic</span>
                </div>
                <Link href="/photographer" className="block text-center w-full border border-primary text-primary py-3 rounded-none font-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300">
                  View Profile
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative bg-surface-container-lowest overflow-hidden transition-all duration-500 hover:-translate-y-2">
              <div className="aspect-[4/5] overflow-hidden bg-surface-variant">
                <img alt="Wedding Detail" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUgJ9sLr9jFNeZCSkNFN6P38waor2Prp9sMlUfR7WKdJL6BeCx4SxNcrRX-eqX45C-80u3zZ97sdI2YdrTSGXmYWvdSJ_gtkEZ37EAg7WKv98GzLcWsyhczCgWW01SvDlFaGoycnU1OMeR11Hx2lxXqIppVo2sPTiG7BiURyUTgkrMh3JfLbmx_4pR0o2fdElYsHht9_DDzduZDpLPSdQicoN-I127HoXHKAjzNpIkMGHSDoOXbi7DSyctC-EgSI8vtYdP4jVnXZI4" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Lumina Stories</h3>
                  <div className="flex items-center gap-1 text-primary">
                    <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="font-label-sm">5.0 (28)</span>
                  </div>
                </div>
                <p className="font-body-md text-on-surface-variant mb-6">Kandy, Sri Lanka</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Documentary</span>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Film</span>
                </div>
                <Link href="/photographer" className="block text-center w-full border border-primary text-primary py-3 rounded-none font-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300">
                  View Profile
                </Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative bg-surface-container-lowest overflow-hidden transition-all duration-500 hover:-translate-y-2">
              <div className="aspect-[4/5] overflow-hidden bg-surface-variant">
                <img alt="Editorial Portrait" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSMkK0I8_Ot17kMJ7O6DVB1aDU3V4q4K7o9hR6KPchBQWFikrhR509raeKxB4HWpuI-FLo3xlQK6KSWyDw_WUI7VmcWXVrvA1PceAAsiqXqsDqbeF0v7p6k7ONjhSFfl72mQfJHmM3GfBjeNvU-TSDzFzuUSAHprxVqOUPdGnppZLR_pwZJFdBIsy8gWAZ1xzi8aBViEBGeUvlwrnqm47FG43wM8jwqFLsw6VuVBooi_FXE11RRzBAE_AZsXGkTTqCgGZjbedqvgTz" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Elysian Frames</h3>
                  <div className="flex items-center gap-1 text-primary">
                    <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="font-label-sm">4.8 (56)</span>
                  </div>
                </div>
                <p className="font-body-md text-on-surface-variant mb-6">Galle, Sri Lanka</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Editorial</span>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Portrait</span>
                </div>
                <Link href="/photographer" className="block text-center w-full border border-primary text-primary py-3 rounded-none font-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300">
                  View Profile
                </Link>
              </div>
            </div>

            {/* Card 4 */}
            <div className="group relative bg-surface-container-lowest overflow-hidden transition-all duration-500 hover:-translate-y-2">
              <div className="aspect-[4/5] overflow-hidden bg-surface-variant">
                <img alt="Outdoor Wedding" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAM_jmuXM1TnnpwmDqa5Jkhpb9OeWUeBGcwhTxcI_LlMSEr7NCheSZ5vgMZgKLKIhMQyQ1PZg249hmdLcm9oLpk7bql6_tyPdr7SFIH6_8Ksad7Qqzdm0n40_IEOczgLKa_qhLs99iGXPV4rbeLlo2pS9itaKAttC_Udxxlngl_t4VfGtBONKfN2ryaw0vmP7Rp36gXW5DTbX34BBABvJIATb4OcR9hfU54vfoZCwAXl_5Lz5QR3mk7ju_das06AOjBYhLS8RmhATF" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Coastline Visuals</h3>
                  <div className="flex items-center gap-1 text-primary">
                    <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="font-label-sm">4.7 (31)</span>
                  </div>
                </div>
                <p className="font-body-md text-on-surface-variant mb-6">Negombo, Sri Lanka</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Candid</span>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Drone</span>
                </div>
                <Link href="/photographer" className="block text-center w-full border border-primary text-primary py-3 rounded-none font-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300">
                  View Profile
                </Link>
              </div>
            </div>

            {/* Card 5 */}
            <div className="group relative bg-surface-container-lowest overflow-hidden transition-all duration-500 hover:-translate-y-2">
              <div className="aspect-[4/5] overflow-hidden bg-surface-variant">
                <img alt="Ceremony Moment" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnQCUqqQ34l53LEqjCDv8Z-xMrVtnLFIQRrVr7CrmJlN9LIKFVdd23Ot6uR4niXcNmAc5FG_agIDFtTiVj014R5sdbiKST515Acjk-2aMWk0Zui8oXInc_wCNuVX-3Vjj75xNXzeg4T4CjKW6gpiR_6MQ4vI2mWihQd13EifYVm3NLH5gRtfG0hcbpVQbcsWoPAqSRDGXbdVhfTQWwZzDxMdnrlx2C9mc44ds01gjxP_dQkxH9VK37FAG4Mv_Mjgub46QAGwUa5KRr" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Heritage Arts</h3>
                  <div className="flex items-center gap-1 text-primary">
                    <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="font-label-sm">4.9 (67)</span>
                  </div>
                </div>
                <p className="font-body-md text-on-surface-variant mb-6">Kandy, Sri Lanka</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Traditional</span>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Luxury</span>
                </div>
                <Link href="/photographer" className="block text-center w-full border border-primary text-primary py-3 rounded-none font-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300">
                  View Profile
                </Link>
              </div>
            </div>

            {/* Card 6 */}
            <div className="group relative bg-surface-container-lowest overflow-hidden transition-all duration-500 hover:-translate-y-2">
              <div className="aspect-[4/5] overflow-hidden bg-surface-variant">
                <img alt="Celebration" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4CTvyIsGz-yzkz7Y-k8TXRIMDTzLgCx9DVj2tei4pCxqW6cCr-6FZed96AAuomgXccTCzy3P-5ziFNIshI3Ad_9LrGNTVqw6nZ3WwQqlu_fbnsHZyLfnLCxcemVB958GW9fjyW0KwYwoXOZfcSHW2zWxe7IJWFmjgEDfr400rmlTSf6Q75_ixNwPw6coZW7-TOrS1sTmeb90ettRgMEaL1vcF3PkXELVloo9tdUQ1V5_sR62qzJXal79FzQHTvjUcRebcGa_gGrRh" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Soul Capture</h3>
                  <div className="flex items-center gap-1 text-primary">
                    <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="font-label-sm">4.6 (19)</span>
                  </div>
                </div>
                <p className="font-body-md text-on-surface-variant mb-6">Colombo, Sri Lanka</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Candid</span>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-label-sm uppercase tracking-widest">Lifestyle</span>
                </div>
                <Link href="/photographer" className="block text-center w-full border border-primary text-primary py-3 rounded-none font-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300">
                  View Profile
                </Link>
              </div>
            </div>

          </div>

          {/* Pagination */}
          <div className="mt-20 flex justify-center items-center gap-4">
            <button className="w-12 h-12 flex items-center justify-center rounded-full border border-outline-variant hover:border-primary text-secondary transition-all">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-12 h-12 flex items-center justify-center rounded-full bg-primary text-on-primary font-bold">1</button>
            <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-variant text-on-surface transition-all">2</button>
            <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-variant text-on-surface transition-all">3</button>
            <span className="text-on-surface-variant">...</span>
            <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-variant text-on-surface transition-all">12</button>
            <button className="w-12 h-12 flex items-center justify-center rounded-full border border-outline-variant hover:border-primary text-secondary transition-all">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
