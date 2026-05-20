"use client";

import React from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BookingModal from "@/components/ui/BookingModal";

export default function PhotographerProfilePage() {
  const [isBookingOpen, setIsBookingOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md selection:bg-primary-fixed selection:text-on-primary-fixed">
      <Header />
      
      <main className="max-w-container-max mx-auto pt-8">
        {/* Hero Section */}
        <section className="px-margin-mobile md:px-gutter pt-12 pb-section-gap grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
            <div className="flex items-center gap-2 mb-6">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-label-sm font-label-sm tracking-widest uppercase">Verified Professional</span>
              <div className="flex items-center gap-1 text-primary">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="font-bold">4.9</span>
                <span className="text-on-surface-variant">(124 Reviews)</span>
              </div>
            </div>
            
            <h1 className="font-headline-xl text-headline-xl mb-6">Aura Studios</h1>
            
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-xl leading-relaxed">
              Capturing timeless moments with an editorial edge. Specialized in luxury destination weddings and intimate celebrations across the island, we translate your love story into a visual legacy.
            </p>
            
            <div className="flex flex-wrap gap-4 items-center mb-10">
              <div className="flex items-center gap-2 text-on-surface-variant">
                <span className="material-symbols-outlined">location_on</span>
                <span>Colombo, Sri Lanka &amp; Worldwide</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-outline-variant hidden sm:block"></div>
              <div className="flex items-center gap-2 text-on-surface-variant">
                <span className="material-symbols-outlined">photo_camera</span>
                <span>10+ Years Experience</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => setIsBookingOpen(true)} className="bg-inverse-surface text-inverse-on-surface px-10 py-5 rounded-full text-body-md font-bold soft-shadow hover:scale-[0.98] transition-transform">
                Request Booking
              </button>
              <button className="border border-primary text-primary px-10 py-5 rounded-full text-body-md font-bold hover:bg-primary/5 transition-colors">
                View Rates
              </button>
            </div>
          </div>
          
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <div className="aspect-[4/4] relative rounded-xl overflow-hidden soft-shadow max-w-sm w-full">
              <img alt="Aura Studios lead photographer" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uigSmQUnGDlUqRmKnSXd38WgNaUG9_mwgmUFF4sajg2-eJOjOTz5IhDOVoCZSv1nYmT89Xj2XkpjyOlrAX65XJHXMFNwc0J9n94rm50_evF4bNcz9jbect_mym9Icqryf484so55Xp2v9RKfejoQkZRCq3W-IkBuevlZ8DWdIoAso119zRCrkK0Vs04YOmqsBG4q3wGbLBzcnhCQRh8NOmp2SklDdAiQq1xrRWNfMu2upUuO7vDCA9PTMdrVJ9nGBgobVcCSpvv5B0" />
            </div>
          </div>
        </section>

        {/* Wedding Portfolio Masonry */}
        <section className="px-margin-mobile md:px-gutter py-section-gap border-t border-surface-container">
          <div className="text-center mb-16">
            <span className="text-label-sm font-label-sm tracking-[0.2em] uppercase text-primary mb-4 block">Portfolio</span>
            <h2 className="font-headline-lg text-headline-lg">Wedding Galleries</h2>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {/* Large Vertical */}
            <div className="break-inside-avoid group cursor-pointer">
              <div className="relative rounded-xl overflow-hidden bg-surface-container-high aspect-[2/3]">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGngJwN0y1BtYamdKKj58pfgLw73pfMfwrkpSJcRAyyXCo0Q1gkhtU7Rvl521w7AcJYaoG0empdlkV4tvAUyauStuKGxJ2gOCJrOz7aI_Zm2iQpVaZDrcnRneNiP4d-Oo-vHO5DbGuQva5NvKVm9c11dqyzw_WW2RCCQi9G7J3sCFzVje0TeTIk0nM11Zhz8Hj8faAdYYMQM87FlycAL6J3645DlyJf00huBYPoyuu-kxNOgOjwKmQvlocz56m-RAodu0u6ymR8_4t" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                  <h3 className="text-white font-headline-md">Anura &amp; Kavindi</h3>
                  <p className="text-white/80 font-label-sm">Galle Fort, 2023</p>
                </div>
              </div>
            </div>
            
            {/* Landscape */}
            <div className="break-inside-avoid group cursor-pointer">
              <div className="relative rounded-xl overflow-hidden bg-surface-container-high aspect-[3/2]">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALiI8mFMieojn6X0W4K837vwTBeoiZL3G2FhQegfsOFTx-N_ussd3osGkB2apIzFLb6Px0SqKS5TLJdLVVktDI7pofjc2sF_oQ8wqKu4v4okhusxf4ALy1EhPOzthO0lrio6SNMQbE5BnbBcGOTXK7QB1-NXqWqM0csHolBrhuGfBo0-BxN31ESXL8OnsqeA5MgwCOLbl41DPa9a39UC4aApMghIA0INHDXDGk2c4lsmzhyk7W0YKYcBSVMVfIFCz-ajx2xNg8qXxu" />
              </div>
            </div>

            {/* Standard Vertical */}
            <div className="break-inside-avoid group cursor-pointer">
              <div className="relative rounded-xl overflow-hidden bg-surface-container-high aspect-[4/5]">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuApy-GBNcUYPq0W2RCubM96oZRHe1FUvVgut50CkW8vPWsV_L9xPzu8Lrl1moRmZ6xSXYSh6Zx8SRUP89tjMHbegYPz4w_3uZwskRYfkbPFOg-fovMiU7f_qfWh1-swJXSnwFlpEMUkF-Nd43AT8-kKbrkANtHMD0EG6HEujQQwwz8E8o0s7Qv48J2SXOnmg5u2OA_tTSpOQYwZMEFtCzD7RfylYnjbzVd9wEHwzTgIFBpyN5AWL3tOfiDGTnSN4vZ7mN6fXQotjfA7" />
              </div>
            </div>

            {/* Large Square */}
            <div className="break-inside-avoid group cursor-pointer">
              <div className="relative rounded-xl overflow-hidden bg-surface-container-high aspect-square">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATyiwRAQQgS2T1OObDrRBRInML6jfToBuicPSGgRlFn_XioE-GrLXj4Cw8UHKCDjyu5ehI4DkgQHNWVsU5SI22HdDClqpUgOQYX5IATIBPWs_2iQQfs8KEDqwEtnM5tWVG4vWim2fckr_lNY1Gz7jYCNp6eMQ4Xur3ja1Sr9o9w1I59JJZQ_aOpd4p-aC_UJhhVP6cbR_JS7GWRSu9kuID7HWB5ANwBfYb2AoC0ERl1clSdV4pTHzXOYF4WbOUUDesTWXBYZGVhWkc" />
              </div>
            </div>

            {/* Vertical */}
            <div className="break-inside-avoid group cursor-pointer">
              <div className="relative rounded-xl overflow-hidden bg-surface-container-high aspect-[2/3]">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBL0RLx1s0FXPM6DQm4Nq0Ok8GhynSXFRevoYr3uWqIeSBAUPS4s_1AhhlCRRWr8DQvcYGTIU5zOcRwy9spJlJGfu1XobWEWTRuesismz-i9dvtZHPiquoFqBkiAXyOKUR0x-2Klt57-S34atz_5qksX46ECzV_aDIw_c59q64WQb12QZthRFOPcyvfwLAbXPp6Z843xfI0abuj_sTiZdNnZTxG3krKL5dCEWA-LFoscTMYRmMw5A8XrT8pgd4YQuxhriLlMqeueZ2y" />
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <button className="border border-outline text-on-surface px-10 py-4 rounded-full font-bold hover:bg-surface-container transition-colors">Load More Stories</button>
          </div>
        </section>

        {/* Highlight Videos Section */}
        <section className="bg-surface-container-low py-section-gap px-margin-mobile md:px-gutter">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 gap-6 text-center md:text-left">
            <div>
              <span className="text-label-sm font-label-sm tracking-[0.2em] uppercase text-primary mb-4 block">Cinematography</span>
              <h2 className="font-headline-lg text-headline-lg">Highlight Videos</h2>
            </div>
            <button className="text-primary font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">
              View YouTube Channel <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative rounded-xl overflow-hidden aspect-video group cursor-pointer soft-shadow">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2ifEmHRYv1PkaFG7UNqmWcjOoKJN-uCkMn2JG1y4ngPOioREG4zY0grA6HUy_9pO9fwePT39BZwNRPSL5mu6cjVit52UMLNbpthSdvLy_PsDjP5csRyksGC2UKu5znO6jutynlpGDO_FESHkntFbFSoXOF5NYqcf8Gb3Ed_wYykUjlGGESCM3chxG-vjHMzxh6zmngDCwClBZaEkKQV-wYmBBaZcaYQh46CkKjFOL08ERbMhTXqAw-1zIyGaeo5ttGPqvP4D3RH7L" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-white text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white/80 font-label-sm mb-1 uppercase tracking-widest">Featured Wedding</p>
                <h4 className="text-white font-headline-md">The Coastline Promise | Rohan &amp; Sarah</h4>
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden aspect-video group cursor-pointer soft-shadow">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRllGoqnlqHqjA-ppLX0UnuCv-qy584YgTBUZuWjjvgP3CpTBRYGuNFldNYLQhxPM1gmvBhG5khv6RnUp7ubUuFSjOzgTLtyBAuJQWBCo3N-9qGDN9tXGuP_f9q1q1LljSx8ahiRSyfPOMUm-VSzWfNEKWalZj0mZTBzzWc_aDZY8jDbA-2Mk5qR99rlUNu77ajh7GFp9nKqi3ER3vTMM7ho6bDZawQ35bGD0xxYn5b9pDDHC3qZx41dU3kHLm7kFdOyCDgsHoxLyQ" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-white text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white/80 font-label-sm mb-1 uppercase tracking-widest">Intimate Celebration</p>
                <h4 className="text-white font-headline-md">Midnight in Kandy | Amal &amp; Disni</h4>
              </div>
            </div>
          </div>
        </section>

        {/* Packages Section */}
        <section className="px-margin-mobile md:px-gutter py-section-gap">
          <div className="text-center mb-16">
            <span className="text-label-sm font-label-sm tracking-[0.2em] uppercase text-primary mb-4 block">Investments</span>
            <h2 className="font-headline-lg text-headline-lg">Photography Packages</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Package 1 */}
            <div className="bg-surface p-10 rounded-xl border border-surface-container-highest flex flex-col hover:border-primary/30 transition-colors">
              <h3 className="font-headline-md mb-2">Pre-shoot Package</h3>
              <p className="text-on-surface-variant font-body-md mb-6">Perfect for engagement or pre-wedding announcements.</p>
              <div className="text-3xl font-headline-lg text-primary mb-8">Rs. 85,000</div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
                  <span>4 Hours session (Outdoor)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
                  <span>50 High-res edited images</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
                  <span>Online gallery access</span>
                </li>
              </ul>
              <button className="w-full py-4 border border-outline text-on-surface rounded-full font-bold hover:bg-primary hover:text-white hover:border-primary transition-all">Select Package</button>
            </div>
            
            {/* Package 2 (Highlighted) */}
            <div className="bg-surface-container p-10 rounded-xl border-2 border-primary flex flex-col relative soft-shadow">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-1 rounded-full text-label-sm uppercase tracking-widest font-bold">Most Requested</div>
              <h3 className="font-headline-md mb-2">Full Day Coverage</h3>
              <p className="text-on-surface-variant font-body-md mb-6">Complete luxury coverage from dawn till dusk.</p>
              <div className="text-3xl font-headline-lg text-primary mb-8">Rs. 450,000</div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
                  <span>Up to 14 Hours coverage</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
                  <span>2 Lead photographers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
                  <span>500+ Retouched images</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
                  <span>Handcrafted Leather Album</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
                  <span>Complimentary Pre-shoot</span>
                </li>
              </ul>
              <button className="w-full py-4 bg-inverse-surface text-inverse-on-surface rounded-full font-bold hover:opacity-90 transition-all">Select Package</button>
            </div>
            
            {/* Package 3 */}
            <div className="bg-surface p-10 rounded-xl border border-surface-container-highest flex flex-col hover:border-primary/30 transition-colors">
              <h3 className="font-headline-md mb-2">Half Day</h3>
              <p className="text-on-surface-variant font-body-md mb-6">Standard coverage for intimate ceremonies.</p>
              <div className="text-3xl font-headline-lg text-primary mb-8">Rs. 220,000</div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
                  <span>7 Hours coverage</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
                  <span>Lead photographer + Assistant</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-1">check</span>
                  <span>250 High-res edited images</span>
                </li>
              </ul>
              <button className="w-full py-4 border border-outline text-on-surface rounded-full font-bold hover:bg-primary hover:text-white hover:border-primary transition-all">Select Package</button>
            </div>
          </div>
        </section>

        {/* Availability & Reviews Grid */}
        <section className="px-margin-mobile md:px-gutter py-section-gap grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Calendar */}
          <div className="lg:col-span-5 bg-surface-container-low p-8 rounded-xl border border-surface-container">
            <h3 className="font-headline-md mb-8">Availability Calendar</h3>
            <div className="flex items-center justify-between mb-6">
              <span className="font-bold">November 2024</span>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-surface-container rounded-full"><span className="material-symbols-outlined">chevron_left</span></button>
                <button className="p-2 hover:bg-surface-container rounded-full"><span className="material-symbols-outlined">chevron_right</span></button>
              </div>
            </div>
            <div className="grid grid-cols-7 text-center gap-1 mb-4">
              <div className="text-label-sm text-outline font-bold">M</div>
              <div className="text-label-sm text-outline font-bold">T</div>
              <div className="text-label-sm text-outline font-bold">W</div>
              <div className="text-label-sm text-outline font-bold">T</div>
              <div className="text-label-sm text-outline font-bold">F</div>
              <div className="text-label-sm text-outline font-bold">S</div>
              <div className="text-label-sm text-outline font-bold">S</div>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              <div className="p-3 text-on-surface-variant/40">28</div>
              <div className="p-3 text-on-surface-variant/40">29</div>
              <div className="p-3 text-on-surface-variant/40">30</div>
              <div className="p-3 text-on-surface-variant/40">31</div>
              <div className="p-3 rounded-lg hover:bg-surface-container cursor-pointer">1</div>
              <div className="p-3 rounded-lg bg-error/10 text-error cursor-not-allowed line-through">2</div>
              <div className="p-3 rounded-lg hover:bg-surface-container cursor-pointer">3</div>
              <div className="p-3 rounded-lg hover:bg-surface-container cursor-pointer">4</div>
              <div className="p-3 rounded-lg hover:bg-surface-container cursor-pointer">5</div>
              <div className="p-3 rounded-lg hover:bg-surface-container cursor-pointer">6</div>
              <div className="p-3 rounded-lg bg-error/10 text-error cursor-not-allowed line-through">7</div>
              <div className="p-3 rounded-lg bg-error/10 text-error cursor-not-allowed line-through">8</div>
              <div className="p-3 rounded-lg bg-error/10 text-error cursor-not-allowed line-through">9</div>
              <div className="p-3 rounded-lg hover:bg-surface-container cursor-pointer font-bold border border-primary">10</div>
              <div className="p-3 rounded-lg hover:bg-surface-container cursor-pointer">11</div>
              <div className="p-3 rounded-lg hover:bg-surface-container cursor-pointer">12</div>
              <div className="p-3 rounded-lg hover:bg-surface-container cursor-pointer">13</div>
              <div className="p-3 rounded-lg hover:bg-surface-container cursor-pointer">14</div>
              <div className="p-3 rounded-lg bg-error/10 text-error cursor-not-allowed line-through">15</div>
              <div className="p-3 rounded-lg bg-error/10 text-error cursor-not-allowed line-through">16</div>
              <div className="p-3 rounded-lg hover:bg-surface-container cursor-pointer">17</div>
              
              <div className="col-span-7 mt-6 flex gap-4 text-label-sm">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-error/20"></div> Booked</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full border border-outline"></div> Open</div>
              </div>
            </div>
          </div>
          
          {/* Reviews */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-headline-md">Reviews from Couples</h3>
                <p className="text-on-surface-variant text-sm mt-1">124 reviews • 4.9 average rating</p>
              </div>
              <button className="text-primary font-bold">Write a Review</button>
            </div>
            
            <div className="flex items-start gap-8">
              
              {/* Scrollable Reviews */}
              <div className="flex-1 overflow-y-auto max-h-[420px] pr-2 space-y-6 scrollbar-thin" style={{ scrollbarWidth: "thin", scrollbarColor: "var(--color-primary) transparent" }}>
                {[
                  {
                    name: "Dilshan & Mihiri",
                    date: "February 2024",
                    venue: "Mount Lavinia Hotel",
                    rating: 5,
                    text: "Aura Studios didn't just take photos; they captured the soul of our wedding. The team was so discreet yet managed to get every intimate detail. Looking through our album feels like reliving the day all over again."
                  },
                  {
                    name: "James & Sarah",
                    date: "December 2023",
                    venue: "Amanwella Resort",
                    rating: 5,
                    text: "The pre-wedding shoot in the tea estates was breathtaking. They have such an eye for lighting and landscape. Highly recommend for any couple looking for something more than just traditional wedding shots."
                  },
                  {
                    name: "Amali & Nuwan",
                    date: "October 2023",
                    venue: "Shangri-La Hambantota",
                    rating: 5,
                    text: "From the first consultation to receiving our final gallery, every step was seamless. They understood exactly what we wanted and delivered beyond our expectations. True artists!"
                  },
                  {
                    name: "Rachel & Thomas",
                    date: "August 2023",
                    venue: "Galle Face Hotel",
                    rating: 4,
                    text: "Wonderful experience working with this team. The candids were absolutely stunning and captured emotions we didn't even know they saw. Only minor feedback was delivery took slightly longer than expected."
                  },
                  {
                    name: "Chamari & Kasun",
                    date: "June 2023",
                    venue: "Cinnamon Grand Colombo",
                    rating: 5,
                    text: "We were blown away by the creativity and professionalism. The highlight video had our entire family in tears. Worth every penny and more!"
                  }
                ].map((review, idx) => (
                  <div key={idx} className="bg-surface p-6 rounded-xl border border-surface-container-highest hover:border-primary/20 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-body-lg">{review.name}</h4>
                        <p className="text-on-surface-variant text-sm italic">{review.date} • {review.venue}</p>
                      </div>
                      <div className="flex text-primary gap-0.5">
                        {[...Array(review.rating)].map((_, i) => (
                          <span key={i} className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        ))}
                        {review.rating < 5 && [...Array(5 - review.rating)].map((_, i) => (
                          <span key={`empty-${i}`} className="material-symbols-outlined text-base">star</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-on-surface-variant leading-relaxed">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Contact Bar */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl">
        <div className="bg-inverse-surface text-inverse-on-surface p-4 rounded-full flex items-center justify-between shadow-2xl backdrop-blur-xl bg-opacity-95">
          <div className="flex items-center gap-4 pl-4 overflow-hidden">
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uigSmQUnGDlUqRmKnSXd38WgNaUG9_mwgmUFF4sajg2-eJOjOTz5IhDOVoCZSv1nYmT89Xj2XkpjyOlrAX65XJHXMFNwc0J9n94rm50_evF4bNcz9jbect_mym9Icqryf484so55Xp2v9RKfejoQkZRCq3W-IkBuevlZ8DWdIoAso119zRCrkK0Vs04YOmqsBG4q3wGbLBzcnhCQRh8NOmp2SklDdAiQq1xrRWNfMu2upUuO7vDCA9PTMdrVJ9nGBgobVcCSpvv5B0" />
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-sm leading-tight">Aura Studios</p>
              <p className="text-white/60 text-xs">Response time: &lt; 1 hour</p>
            </div>
          </div>
          <div className="flex gap-2">
            <a className="bg-[#25D366] text-white p-3 rounded-full flex items-center gap-2 hover:scale-105 transition-transform" href="#">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.523.904 3.125 1.381 4.767 1.382h.001c5.454 0 9.893-4.439 9.896-9.895.002-2.646-1.03-5.132-2.903-7.005s-4.36-2.907-7.006-2.907c-5.453 0-9.892 4.439-9.895 9.896-.001 1.761.464 3.479 1.345 4.966l-1.045 3.82 3.837-1.007zm10.741-7.147c-.29-.145-1.718-.848-1.983-.944-.266-.096-.459-.145-.653.145-.193.291-.748.944-.917 1.138-.17.193-.339.217-.629.072-.29-.145-1.223-.45-2.33-1.439-.86-.767-1.441-1.715-1.61-2.005-.169-.29-.018-.447.127-.591.13-.13.29-.339.435-.508.145-.17.193-.29.29-.483.097-.193.048-.363-.024-.508-.073-.145-.653-1.573-.895-2.153-.235-.567-.475-.489-.653-.497-.17-.008-.363-.009-.556-.009-.193 0-.508.072-.773.362-.266.291-1.015.992-1.015 2.418s1.039 2.801 1.185 3.018c.145.193 2.044 3.122 4.951 4.383.691.3 1.232.48 1.653.613.695.22 1.328.189 1.829.114.558-.083 1.718-.702 1.961-1.378.242-.677.242-1.256.17-1.378-.073-.122-.266-.193-.556-.339z"></path>
              </svg>
              <span className="font-bold text-sm hidden sm:inline">WhatsApp</span>
            </a>
            <button onClick={() => setIsBookingOpen(true)} className="bg-primary text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-surface-tint transition-colors">
              Book Now
            </button>
          </div>
        </div>
      </div>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      <Footer />
    </div>
  );
}
