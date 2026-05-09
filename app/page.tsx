"use client";

import React from "react";
import { motion } from "motion/react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import VendorCard, { type VendorCardData } from "@/components/ui/VendorCard";

const Hero = () => (
  <section className="relative min-h-[92vh] flex items-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-black/45 z-10"></div>

      <img
        className="absolute w-full h-[92vh] object-cover"
        alt="Hero Background"
        src="/hero.png"
      />
    </div>

    {/* Content */}
    <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-12 w-full">
      <div className="max-w-3xl text-white">

        {/* Small Badge */}
        <span className="inline-block mb-6 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-sm tracking-wide uppercase">
          Luxury Wedding Photography
        </span>

        {/* Heading */}
        <h1
          className="
            text-5xl
            sm:text-6xl
            lg:text-8xl
            font-semibold
            leading-[0.95]
            tracking-tight
            mb-8
          "
        >
          Find Your <br />
          Perfect Wedding <br />
          Photographer
        </h1>

        {/* Paragraph */}
        <p
          className="
            text-base
            sm:text-lg
            lg:text-xl
            leading-relaxed
            text-black/60
            max-w-2xl
            mb-10
          "
        >
          Discover world-class photography studios that transform your
          most precious wedding moments into timeless cinematic memories
          filled with emotion, elegance, and beauty.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">

          <button
            className="
              bg-black  
              text-white
              px-8
              py-4
              rounded-full
              font-medium
              hover:scale-105
              hover:bg-zinc-200
              transition-all
              duration-300
              shadow-lg
            "
          >
    <div className="relative z-20 max-w-container-max mx-auto px-gutter w-full text-white text-center md:text-left">
      <div className="max-w-2xl md:max-w-2xl mx-auto md:mx-0">
        <h1 className="font-headline-xl text-headline-xl mb-6 leading-tight">Find your perfect wedding photographer</h1>
        <p className="font-body-lg text-body-lg mb-10 opacity-90">Discover world-class studios that turn your most precious moments into timeless pieces of art.</p>
        <div className="flex gap-4 justify-center md:justify-start">
          <button className="bg-on-background text-background px-8 py-4 rounded font-label-sm text-label-sm hover:scale-105 transition-transform">
            Browse Photographers
          </button>

          <button
            className="
              border
              border-white/40
              bg-white/10
              backdrop-blur-md
              text-white
              px-8
              py-4
              rounded-full
              font-medium
              hover:bg-white/20
              transition-all
              duration-300
            "
          >
            View Styles
          </button>

        </div>
      </div>
    </div>
  </section>
);

const AboutSection = () => (
  <section className="py-section-gap bg-surface-container-low">
    <div className="max-w-container-max mx-auto px-gutter grid md:grid-cols-2 gap-16 items-center text-center md:text-left">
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

const rankingsData: VendorCardData[] = [
  {
    name: "Aura Studios",
    rating: "4.9",
    reviews: "124",
    location: "Colombo",
    price: "LKR 75,000+",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhUxRz9iLa9x2hwo6ltDZfaU6hZ_muXrJngL6_rXPAX6KXrko5QpVB-LKQzVrB0pmMaCUYSVkxTj_v0NPawjQHzxkzNzgf-4AILbdhwudX6C4cfsO3MJJAQQSiwr1yRDUfXKRpfP1hVQ2UiBC4VXuvqDm9IKmzzFYT2Tjsz0tNf0eB-U0QIcVBw_YyFRixSULgXOGECcAJL4sJ_pdBH9VSqH6ABIf7khhtIthb5Z31tdjGYyrQ1l0iwuBf2beCTzbxOznhtWubKu-C",
    profileHref: "/vendors/1",
  },
  {
    name: "Luminary Collective",
    rating: "4.8",
    reviews: "98",
    location: "Kandy",
    price: "LKR 60,000+",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQJ6edFY1-jHDNJ_6k4cLTlcCBoUOwJ8sRPRWlJe2hue-wJkZsL3qQR9-mPnjXahv4xfjP5jSCiqUNHE3aGci7Jkdx6SmeouB02tp4JQEwhoHVk8GsFQYUydjKXfYJuK2lS3dRBa5t19hM1vsj7c0-yYEuLsZ5WR35SdMW4tc_nPII8u7UsDejHM6xaQKVUx580DENutrukKsVvlwNMmGRpZlWwkxPVqZXlePbrgZgcyd2a5VdsCjiHvDJTLev7BSvkKF6DHQ69Seo",
    profileHref: "/vendors/2",
  },
  {
    name: "Everglow Imagery",
    rating: "4.8",
    reviews: "76",
    location: "Galle",
    price: "LKR 100,000+",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDI8cWjxxDpC6pjpOlZyOUqBR8OmmEORUJKT4W0V12qt-khtowj4E7NF5xpzhXk0Hbvx_JXgx6hR0pfR63g-w-ockZAYY5--g4Q-znA-E9LfDdZcI5mOlB7QvmuF6hFEzPrEexaXCjivtfJQB3r6c-kcfnqpUuNWvlU-Vrx1cWNWFKTDLZ1yXgn5WLDygsTtI6u7Lb6RNeE13uJ5DxMHjRLmISaO_KhpNKlGFcOBFEz6UrQe4HwpWWXb0fK_J1sR1NMZyPr0Po1uqSK",
    profileHref: "/vendors/3",
  },
  {
    name: "Everglow Imagery",
    rating: "4.8",
    reviews: "76",
    location: "Galle",
    price: "LKR 100,000+",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDI8cWjxxDpC6pjpOlZyOUqBR8OmmEORUJKT4W0V12qt-khtowj4E7NF5xpzhXk0Hbvx_JXgx6hR0pfR63g-w-ockZAYY5--g4Q-znA-E9LfDdZcI5mOlB7QvmuF6hFEzPrEexaXCjivtfJQB3r6c-kcfnqpUuNWvlU-Vrx1cWNWFKTDLZ1yXgn5WLDygsTtI6u7Lb6RNeE13uJ5DxMHjRLmISaO_KhpNKlGFcOBFEz6UrQe4HwpWWXb0fK_J1sR1NMZyPr0Po1uqSK",
    profileHref: "/vendors/4",
  },
];

const Rankings = () => (
  <section className="py-section-gap bg-surface-container-low">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 text-center md:text-left">
        <div>
          <h2 className="font-headline-lg text-headline-lg mb-2">Top Rated Studios</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">The most coveted photographers of 2024.</p>
        </div>
        <a className="font-label-sm text-label-sm text-primary border-b border-primary pb-1 hover:opacity-70 transition-opacity" href="/vendors">View All Rankings</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {rankingsData.map((vendor, i) => (
          <VendorCard key={i} vendor={vendor} />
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

const testimonials = [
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
  },
  {
    quote: "\"Every moment was captured beautifully. The attention to detail and artistic vision exceeded our wildest expectations.\"",
    name: "David & Priya",
    date: "November 2023",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDt6QJWfr4M-YmWGgu0T0Q28_srwnezWDDRhKpDIeH2JEnXlE_DS1W7m49Cd-lT3uyJaF4QwSFVMiVVNL5AuKmemTRgw5RuTq__cgQQ11iXT4pQIrvD0ma-7x04GgCxnilaiiHR8igO8VZJsbp6vh1J00cK8-qMLxwNF0VkvIFuAQ-_cjavfL6meW9Txm-tycY6BQYA2fKEwJUUiTqru1IkBI6_PRmCxwrZPIUGVIM8yFOvMw0SuRWGhB-Uj7ePsThfE4LiJRg_ntNu"
  },
  {
    quote: "\"The entire experience was magical from start to finish. Our gallery tells the story of our day perfectly.\"",
    name: "Rachel & Thomas",
    date: "February 2024",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBF-nU8YBZsEAIaQ3Z7K7jmiTbwVaRWOfSHxueyybVkBxP3q1HTNsbvji9ineTqbLnzNPDX0DGaVousm9mgSKluVXI5K_qzTuh-5FndLBC0dAzdb4NnQyj7vPQIrm_IqkWRvlOGbTlux8ZAQuVMSWAv4E2dAo6k1HczJ2ZOdkIbwWeA0SQs3GekWh1jE_pF3dOGCYI524Apjk-wxMcaaMGsjsJ_0p0dbet_BZ_cxARKYI2Pkqj7ka2XRTX5XCrOhLHXHEGUt3n_Wk63"
  }
];

const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonials[0] }) => (
  <div className="bg-surface p-6 md:p-8 rounded-xl soft-shadow border border-surface-variant flex flex-col justify-between h-full">
    <div>
      <div className="text-primary-container mb-4">
        <span className="material-symbols-outlined text-3xl">format_quote</span>
      </div>
      <p className="font-body-lg text-body-lg italic mb-6 leading-relaxed">{testimonial.quote}</p>
    </div>
    <div className="flex items-center gap-3 mt-auto pt-4 border-t border-outline-variant/30">
      <img className="w-10 h-10 rounded-full object-cover" alt={testimonial.name} src={testimonial.src} />
      <div>
        <h5 className="font-label-sm text-label-sm">{testimonial.name}</h5>
        <p className="text-xs text-on-surface-variant">{testimonial.date}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const totalSlides = testimonials.length;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1 >= totalSlides - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 < 0 ? totalSlides - 2 : prev - 1));
  };

  return (
    <section className="py-section-gap bg-surface-container-high">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-center">
          <div className="w-full md:w-1/3 text-center md:text-left">
            <h2 className="font-headline-lg text-headline-lg mb-6">Voices of Romance</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Read stories from couples who found their perfect match through Ceylon Wedding.</p>
            <div className="flex gap-4 mt-8 justify-center md:justify-start">
              <button onClick={handlePrev} className="w-12 h-12 rounded-full border border-primary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button onClick={handleNext} className="w-12 h-12 rounded-full border border-primary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
            <div className="flex gap-2 mt-8 justify-center md:justify-start">
              {Array.from({ length: totalSlides - 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === currentIndex ? "w-8 bg-primary" : "w-4 bg-outline-variant"}`}
                />
              ))}
            </div>
          </div>
          <div className="w-full md:w-2/3 overflow-hidden">
            <div className="relative">
              <div
                className="flex gap-6 transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * 50}%)` }}
              >
                {testimonials.map((testimonial, idx) => (
                  <div
                    key={idx}
                    className="flex-shrink-0"
                    style={{ width: "calc(50% - 12px)" }}
                  >
                    <TestimonialCard testimonial={testimonial} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section className="py-section-gap">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="bg-primary-container/20 rounded-3xl p-12 md:p-20 grid md:grid-cols-2 gap-16 items-center text-center md:text-left">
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
        <form className="bg-surface p-10 rounded-2xl soft-shadow space-y-6 text-center md:text-left">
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
