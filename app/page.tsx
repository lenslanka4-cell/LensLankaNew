"use client";

import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Hero = () => (
  <section className="relative h-[90vh] flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-black/30 z-10"></div>
      <img
        className="w-full h-full object-cover"
        alt="Hero Background"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyJGSA538Uw1hnOjHraKbaaU5iaLlcP15eiPDrzV-FpDuMkLW0JQsfosHS8q8v7Ts-yHVUHl8kdtCRc25fptBaamUP-dRglebwv5VjNpHviCH3CQA4kJ55EKpB5P-rN1SlIaDK0AXq_dbndY_-RwGoBw3a7xTMpvjgIgLXgG9m4QBVqq7SXUwEXLEYLAVBoEdFYuHh_OyZTdZZCGyXruU7cSSRJ7W5nIvtGt3KbXQIpuJyEwJDK27ihuN4i4Q-3o_PKEMhWGxyQxU2"
      />
    </div>
    <div className="relative z-20 max-w-container-max mx-auto px-gutter w-full text-white">
      <div className="max-w-2xl">
        <h1 className="font-headline-xl text-headline-xl mb-6 leading-tight">Find your perfect wedding photographer</h1>
        <p className="font-body-lg text-body-lg mb-10 opacity-90">Discover world-class studios that turn your most precious moments into timeless pieces of art.</p>
        <div className="flex gap-4">
          <button className="bg-on-background text-background px-8 py-4 rounded font-label-sm text-label-sm hover:scale-105 transition-transform">
            Browse Photographers
          </button>
          <button className="border border-white text-white px-8 py-4 rounded font-label-sm text-label-sm hover:bg-white/10 transition-colors">
            View Styles
          </button>
        </div>
      </div>
    </div>
  </section>
);

const AboutSection = () => (
  <section className="py-section-gap bg-surface-container-low">
    <div className="max-w-container-max mx-auto px-gutter grid md:grid-cols-2 gap-16 items-center">
      <div className="space-y-6">
        <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest">Our Mission</span>
        <h2 className="font-headline-lg text-headline-lg text-on-surface">Curating the Art of Celebration</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Ceylon Wedding was born from a desire to bridge the gap between discerning couples and the world&apos;s most talented visual storytellers. We believe that every wedding is a unique masterpiece that deserves to be captured with intentionality and grace.</p>
        <p className="font-body-md text-body-md text-on-surface-variant">Our platform is a meticulously curated digital gallery, showcasing only those studios that demonstrate exceptional technical skill and an unwavering commitment to the editorial aesthetic.</p>
      </div>
      <div className="relative h-[500px]">
        <img
          className="w-full h-full object-cover rounded-xl soft-shadow"
          alt="Curating Art"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtUFCYBgSHV49hPg4Rp0Ll4f9cTBl0cdAA4dm3KjUCY6FShde9YQIpX1AFmBtJmbpXT_HZndvz-SYg48m0avdH5qCtALhZsKqTiIjZz-sRIL774zpzTYaWwzcIKWBowDnR-P-hyebAuWpWUIqYtkGqPdyHGPcsRjJm66Y0v8jEgMKpPUiO3ZHyAkkqZ45TLwyskFVm1CnwDcmpAFPkoTcpG5GYE_qoqYKcBEyvMKooRg669KmRFLwqRlBO2H5e_2Lq3ChIPxFz3ttN"
        />
      </div>
    </div>
  </section>
);

const Categories = () => (
  <section className="py-section-gap">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="text-center mb-16">
        <h2 className="font-headline-lg text-headline-lg mb-4">Discover Your Style</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">Explore curated galleries organized by aesthetic preference.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            title: "Fine Art",
            label: "Atmospheric",
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOBAHLomKodMFaf_Hu9jkRdhkR4hFxYzq3B6zoGx4MET9buvL72tb7EMoKpLVdaIU1xh_uEvajB87pTb1tMSvT0aGcaZozwl5T-8Mqir8oaiGMndgzvAvh_r7_a9a3w_8S8jrdYBWJB_H6jLr31gJVB6V3FQYCVgG4h9KLazT5F1ULYnykesXzfNVjG3X-t0cjiSUVc3knRUdPd5Qw6kjRmwdj8vFR6s_v-jOw--t2PYFrZtOtvF2hGB54l5rePTSewJvMcxZcwzFV",
          },
          {
            title: "Documentary",
            label: "Authentic",
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAqUvRwepvv5H0auG-lMDNm7xraLFM5CqFO8m4S8YF6cD0cTE2NvZDw0GH67l6Ia3qHScoHQC1SOTOASvcAihBiRM0JbP0KjHFCrge00_ZvMmU8i_evkEFcb4I_JNZDZNP12we3dNmlJ0zUXCuKjZNuEtW4zROUkj7yfSX4Zf9bJhZFcty3cTUsg2k5_9pax6-kG-ckOJGc_93cY5tGlvSJTmNsUqf5KVDi9Q3woh24AdQCV_oRBU7RZF7QqXyLGIgDBclQWAx4zytb",
          },
          {
            title: "Destination",
            label: "Global",
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_UAj_GBZpcf-jDkaqobuBlMc-k5REXmNoBhZvWZc4UsKEnDvk9AYBwtN3rBn5D8M_E2g1SlCaqT4A7MNw78v3msdIvhpKxOS2C4SiZMGNJx56ycq-73eMu4EaANuVH-azHcqf1YcS69nxHhb5jcLo8m4KJ4rzFtryCVhWvWjqLggT9Nl7vfB3kh2qxqQHC8gyv-2c_GASdmSO-_o6vbZSXErVa_JbjhHfCl8GbV-pMho71isXUAmCZvzf5NnqgGQHRY2KZvhymIPX",
          },
          {
            title: "Modern",
            label: "Sleek",
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2dqXmqCQLCAf-IuDw2qm-k7W8ItYVOX2uIzIkm9wLq_Ss3qpOYgNdGUFRg3-fZ6pic5oPCCgQahlAHgVzp-z1rgHCCO_3h1IUaNgXS5kK2le-zEly1rU9MnFgv1UHpf6Opn-bg8Mtqw2_1MmweNEqvqZUBd9o1XYMHbR83zkHRA-8hOnQiAikd1t0DgTjhBPTGf3vktMEpIcc47gGDJVe0oWiQfLPMSngaK2B_2AdsYO4MzhXpsPJf82PobWCp_JF94UIjDKa52B3",
          },
        ].map((cat, i) => (
          <div key={i} className="group relative aspect-[3/4] overflow-hidden rounded-lg cursor-pointer">
            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={cat.title} src={cat.src} />
            <div className="absolute inset-0 bg-gradient-to-t from-on-primary-fixed/80 to-transparent flex flex-col justify-end p-8">
              <span className="font-label-sm text-label-sm text-primary-fixed mb-2">{cat.label}</span>
              <h3 className="font-headline-md text-headline-md text-white">{cat.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Rankings = () => (
  <section className="py-section-gap bg-surface-container-low">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="font-headline-lg text-headline-lg mb-2">Top Rated Studios</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">The most coveted photographers of 2024.</p>
        </div>
        <a className="font-label-sm text-label-sm text-primary border-b border-primary pb-1 hover:opacity-70 transition-opacity" href="#">View All Rankings</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          {
            name: "Aura Studios",
            rating: "4.9",
            reviews: "124",
            location: "Colombo",
            price: "LKR 75,000+",
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhUxRz9iLa9x2hwo6ltDZfaU6hZ_muXrJngL6_rXPAX6KXrko5QpVB-LKQzVrB0pmMaCUYSVkxTj_v0NPawjQHzxkzNzgf-4AILbdhwudX6C4cfsO3MJJAQQSiwr1yRDUfXKRpfP1hVQ2UiBC4VXuvqDm9IKmzzFYT2Tjsz0tNf0eB-U0QIcVBw_YyFRixSULgXOGECcAJL4sJ_pdBH9VSqH6ABIf7khhtIthb5Z31tdjGYyrQ1l0iwuBf2beCTzbxOznhtWubKu-C"
          },
          {
            name: "Luminary Collective",
            rating: "4.8",
            reviews: "98",
            location: "Kandy",
            price: "LKR 60,000+",
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQJ6edFY1-jHDNJ_6k4cLTlcCBoUOwJ8sRPRWlJe2hue-wJkZsL3qQR9-mPnjXahv4xfjP5jSCiqUNHE3aGci7Jkdx6SmeouB02tp4JQEwhoHVk8GsFQYUydjKXfYJuK2lS3dRBa5t19hM1vsj7c0-yYEuLsZ5WR35SdMW4tc_nPII8u7UsDejHM6xaQKVUx580DENutrukKsVvlwNMmGRpZlWwkxPVqZXlePbrgZgcyd2a5VdsCjiHvDJTLev7BSvkKF6DHQ69Seo"
          },
          {
            name: "Everglow Imagery",
            rating: "4.8",
            reviews: "76",
            location: "Galle",
            price: "LKR 100,000+",
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDI8cWjxxDpC6pjpOlZyOUqBR8OmmEORUJKT4W0V12qt-khtowj4E7NF5xpzhXk0Hbvx_JXgx6hR0pfR63g-w-ockZAYY5--g4Q-znA-E9LfDdZcI5mOlB7QvmuF6hFEzPrEexaXCjivtfJQB3r6c-kcfnqpUuNWvlU-Vrx1cWNWFKTDLZ1yXgn5WLDygsTtI6u7Lb6RNeE13uJ5DxMHjRLmISaO_KhpNKlGFcOBFEz6UrQe4HwpWWXb0fK_J1sR1NMZyPr0Po1uqSK"
          },
          {
            name: "Everglow Imagery",
            rating: "4.8",
            reviews: "76",
            location: "Galle",
            price: "LKR 100,000+",
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDI8cWjxxDpC6pjpOlZyOUqBR8OmmEORUJKT4W0V12qt-khtowj4E7NF5xpzhXk0Hbvx_JXgx6hR0pfR63g-w-ockZAYY5--g4Q-znA-E9LfDdZcI5mOlB7QvmuF6hFEzPrEexaXCjivtfJQB3r6c-kcfnqpUuNWvlU-Vrx1cWNWFKTDLZ1yXgn5WLDygsTtI6u7Lb6RNeE13uJ5DxMHjRLmISaO_KhpNKlGFcOBFEz6UrQe4HwpWWXb0fK_J1sR1NMZyPr0Po1uqSK"
          }
        ].map((studio, i) => (
          <div key={i} className="bg-white rounded-xl soft-shadow overflow-hidden flex flex-col">
            <div className="relative aspect-[4/3]">
              <img className="w-full h-full object-cover" alt={studio.name} src={studio.src} />
              <div className="absolute bottom-0 left-4 translate-y-1/2 w-16 h-16 rounded-full border-4 border-white overflow-hidden bg-white">
                <img alt="Logo" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uigSmQUnGDlUqRmKnSXd38WgNaUG9_mwgmUFF4sajg2-eJOjOTz5IhDOVoCZSv1nYmT89Xj2XkpjyOlrAX65XJHXMFNwc0J9n94rm50_evF4bNcz9jbect_mym9Icqryf484so55Xp2v9RKfejoQkZRCq3W-IkBuevlZ8DWdIoAso119zRCrkK0Vs04YOmqsBG4q3wGbLBzcnhCQRh8NOmp2SklDdAiQq1xrRWNfMu2upUuO7vDCA9PTMdrVJ9nGBgobVcCSpvv5B0" />
              </div>
              <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center soft-shadow text-on-surface-variant hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-lg">favorite</span>
              </button>
            </div>
            <div className="px-4 pt-10 pb-6 flex flex-col flex-grow text-center">
              <h4 className="font-headline-md text-headline-md mb-2">{studio.name}</h4>
              <div className="flex items-center justify-center gap-1 mb-2">
                <span className="material-symbols-outlined text-sm text-yellow-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="font-bold">{studio.rating}</span>
                <span className="text-on-surface-variant text-sm">({studio.reviews})</span>
              </div>
              <div className="flex items-center justify-center gap-1 mb-4 text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">location_on</span>
                <span className="text-sm font-medium">{studio.location}</span>
              </div>
              <p className="font-bold text-primary mb-6">{studio.price}</p>
              <button className="w-full bg-tertiary-container text-on-tertiary-container py-3 rounded-lg font-label-sm text-label-sm hover:opacity-90 transition-opacity mt-auto">
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const HowItWorks = () => (
  <section className="py-section-gap">
    <div className="max-w-container-max mx-auto px-gutter">
      <h2 className="font-headline-lg text-headline-lg text-center mb-16">The Journey to Your Gallery</h2>
      <div className="grid md:grid-cols-3 gap-12 text-center">
        {[
          { icon: "search", title: "1. Search", desc: "Browse through our curated selection of photographers by style, location, or rank." },
          { icon: "chat_bubble", title: "2. Connect", desc: "Directly message studios to discuss your vision, check availability, and receive bespoke quotes." },
          { icon: "event_available", title: "3. Book", desc: "Secure your date with ease through our integrated booking and payment system." }
        ].map((item, i) => (
          <div key={i} className="space-y-6">
            <div className="w-16 h-16 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mx-auto mb-8">
              <span className="material-symbols-outlined text-3xl">{item.icon}</span>
            </div>
            <h3 className="font-headline-md text-headline-md">{item.title}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-section-gap bg-surface-container-high">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="flex flex-col md:flex-row gap-16 items-center">
        <div className="w-full md:w-1/3">
          <h2 className="font-headline-lg text-headline-lg mb-6">Voices of Romance</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Read stories from couples who found their perfect match through Ceylon Wedding.</p>
          <div className="flex gap-4 mt-8">
            <button className="w-12 h-12 rounded-full border border-primary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-12 h-12 rounded-full border border-primary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        <div className="w-full md:w-2/3 grid md:grid-cols-2 gap-8">
          {[
            {
              quote: "\"Finding Aura Studios through this platform was a dream. The process was so seamless, and our photos are truly works of art.\"",
              name: "Sarah & James",
              date: "June 2023",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDt6QJWfr4M-YmWGgu0T0Q28_srwnezWDDRhKpDIeH2JEnXlE_DS1W7m49Cd-lT3uyJaF4QwSFVMiVVNL5AuKmemTRgw5RuTq__cgQQ11iXT4pQIrvD0ma-7x04GgCxnilaiiHR8igO8VZJsbp6vh1J00cK8-qMLxwNF0VkvIFuAQ-_cjavfL6meW9Txm-tycY6BQYA2fKEwJUUiTqru1IkBI6_PRmCxwrZPIUGVIM8yFOvMw0SuRWGhB-Uj7ePsThfE4LiJRg_ntNu"
            },
            {
              quote: "\"We wanted something modern yet timeless. The curated categories helped us find Luminary Collective, and we couldn't be happier.\"",
              name: "Michael & Elena",
              date: "August 2023",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBF-nU8YBZsEAIaQ3Z7K7jmiTbwVaRWOfSHxueyybVkBxP3q1HTNsbvji9ineTqbLnzNPDX0DGaVousm9mgSKluVXI5K_qzTuh-5FndLBC0dAzdb4NnQyj7vPQIrm_IqkWRvlOGbTlux8ZAQuVMSWAv4E2dAo6k1HczJ2ZOdkIbwWeA0SQs3GekWh1jE_pF3dOGCYI524Apjk-wxMcaaMGsjsJ_0p0dbet_BZ_cxARKYI2Pkqj7ka2XRTX5XCrOhLHXHEGUt3n_Wk63"
            }
          ].map((test, i) => (
            <div key={i} className="bg-surface p-10 rounded-xl soft-shadow border border-surface-variant">
              <div className="text-primary-container mb-6">
                <span className="material-symbols-outlined text-4xl">format_quote</span>
              </div>
              <p className="font-body-lg text-body-lg italic mb-8">{test.quote}</p>
              <div className="flex items-center gap-4">
                <img className="w-12 h-12 rounded-full object-cover" alt={test.name} src={test.src} />
                <div>
                  <h5 className="font-label-sm text-label-sm">{test.name}</h5>
                  <p className="text-xs text-on-surface-variant">{test.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section className="py-section-gap">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="bg-primary-container/20 rounded-3xl p-12 md:p-20 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="font-headline-xl text-headline-xl text-on-primary-container mb-6">Let&apos;s Create Something Eternal</h2>
          <p className="font-body-lg text-body-lg text-on-tertiary-container mb-8">Have questions or need assistance finding the right studio? Our concierge team is here to help you navigate your journey.</p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-on-tertiary-container">
              <span className="material-symbols-outlined">mail</span>
              <span className="font-body-md text-body-md">concierge@ceylonwedding.com</span>
            </div>
            <div className="flex items-center gap-4 text-on-tertiary-container">
              <span className="material-symbols-outlined">call</span>
              <span className="font-body-md text-body-md">+94 11 234 5678</span>
            </div>
          </div>
        </div>
        <form className="bg-surface p-10 rounded-2xl soft-shadow space-y-6">
          <div>
            <label className="font-label-sm text-label-sm block mb-2 text-on-surface-variant">Full Name</label>
            <input className="w-full bg-transparent border border-outline-variant rounded p-3 focus:border-primary focus:ring-0 outline-none transition-colors" type="text" />
          </div>
          <div>
            <label className="font-label-sm text-label-sm block mb-2 text-on-surface-variant">Email Address</label>
            <input className="w-full bg-transparent border border-outline-variant rounded p-3 focus:border-primary focus:ring-0 outline-none transition-colors" type="email" />
          </div>
          <div>
            <label className="font-label-sm text-label-sm block mb-2 text-on-surface-variant">How can we help?</label>
            <textarea className="w-full bg-transparent border border-outline-variant rounded p-3 focus:border-primary focus:ring-0 outline-none transition-colors" rows={4}></textarea>
          </div>
          <button className="w-full bg-on-background text-background py-4 rounded font-label-sm text-label-sm hover:scale-[1.02] active:scale-95 transition-all" type="submit">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </section>
);

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-primary-container selection:text-on-primary-container bg-background">
      <Header />
      <Hero />
      <AboutSection />
      <Categories />
      <Rankings />
      <HowItWorks />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
