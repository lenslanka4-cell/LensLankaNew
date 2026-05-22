"use client";

import React from "react";
<<<<<<< HEAD
=======
import { motion } from "motion/react";
>>>>>>> frontend
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import VendorCard, { type VendorCardData } from "@/components/ui/VendorCard";

const Hero = () => (
  <section className="relative h-[90vh] flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-black/30 z-10"></div>
      <img
<<<<<<< HEAD
        className="absolute w-full h-full bottom-0 left-1/2 -translate-x-1/2 object-cover"
=======
        className="absolute inset-0 w-full h-full object-cover object-center md:object-right"
>>>>>>> frontend
        alt="Hero Background"
        src="/hero.png"
      />
    </div>
    <div className="relative z-20 max-w-container-max mx-auto px-gutter w-full text-white text-center md:text-left">
      <div className="max-w-2xl md:max-w-2xl mx-auto md:mx-0">
<<<<<<< HEAD
        <h1 className="font-headline-xl text-headline-xl mb-6 leading-tight">Find your perfect wedding photographer</h1>
        <p className="font-body-lg text-body-lg mb-10 opacity-90">Discover world-class studios that turn your most precious moments into timeless pieces of art.</p>
        <div className="flex gap-4 justify-center md:justify-start">
          <button className="bg-on-background text-background px-8 py-4 rounded font-label-sm text-label-sm hover:scale-105 transition-transform">
            Browse Photographers
          </button>
          <button className="border border-white text-white px-8 py-4 rounded font-label-sm text-label-sm hover:bg-white/10 transition-colors">
            View Styles
=======
        <h1 className="font-headline-xl text-headline-xl mb-6 leading-tight">Find your perfect wedding vendors</h1>
        <p className="font-body-lg text-body-lg mb-10 opacity-90">Discover world-class professionals who will turn your vision into an unforgettable celebration.</p>
        <div className="flex gap-4 justify-center md:justify-start">
          <button className="bg-on-background text-background px-8 py-4 rounded font-label-sm text-label-sm hover:scale-105 transition-transform">
            Browse Vendors
          </button>
          <button className="border border-white text-white px-8 py-4 rounded font-label-sm text-label-sm hover:bg-white/10 transition-colors">
            View Categories
>>>>>>> frontend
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
<<<<<<< HEAD
      <div className="relative h-125">
=======
      <div className="relative h-[500px]">
>>>>>>> frontend
        <img
          className="w-full h-full object-cover rounded-xl soft-shadow"
          alt="Curating Art"
          src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80"
        />
      </div>
    </div>
  </section>
);

<<<<<<< HEAD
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
            src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80",
          },
          {
            title: "Documentary",
            label: "Authentic",
            src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
          },
          {
            title: "Destination",
            label: "Global",
            src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
          },
          {
            title: "Modern",
            label: "Sleek",
            src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80",
          },
        ].map((cat, i) => (
          <div key={i} className="group relative aspect-3/4 overflow-hidden rounded-lg cursor-pointer">
            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={cat.title} src={cat.src} />
            <div className="absolute inset-0 bg-linear-to-t from-on-primary-fixed/80 to-transparent flex flex-col justify-end p-8">
              <span className="font-label-sm text-label-sm text-primary-fixed mb-2">{cat.label}</span>
              <h3 className="font-headline-md text-headline-md text-white">{cat.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
=======
const categoriesList = [
  { title: "Photographers", desc: "Capture every timeless moment.", src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80" },
  { title: "Makeup Artists", desc: "Radiant looks for your special day.", src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80" },
  { title: "DJ Artists", desc: "Set the mood and keep the party alive.", src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80" },
  { title: "Decorators", desc: "Transform any space into a dream.", src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80" },
  { title: "Wedding Venues", desc: "The perfect backdrop for your vows.", src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80" },
  { title: "Event Planners", desc: "Flawless execution from start to finish.", src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80" }
];

const Categories = () => {
  const [currentIndex, setCurrentIndex] = React.useState(categoriesList.length);
  const [itemsPerView, setItemsPerView] = React.useState(4);
  const [gap, setGap] = React.useState(24);
  const [isTransitioning, setIsTransitioning] = React.useState(false);

  const extendedList = [...categoriesList, ...categoriesList, ...categoriesList];

  React.useEffect(() => {
    const check = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1.15);
        setGap(16);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2.2);
        setGap(24);
      } else {
        setItemsPerView(4);
        setGap(24);
      }
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(prev => prev + 1);
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(prev => prev - 1);
  };

  React.useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        if (currentIndex <= 0) {
          setCurrentIndex(categoriesList.length);
        } else if (currentIndex >= categoriesList.length * 2) {
          setCurrentIndex(categoriesList.length);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, isTransitioning]);

  return (
    <section className="py-section-gap relative overflow-hidden">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 md:mb-12 gap-6 text-center md:text-left">
          <div className="w-full md:w-auto">
            <h2 className="font-headline-lg text-headline-lg mb-4">Discover Services</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Explore curated categories to bring your vision to life.</p>
          </div>
          <div className="hidden md:flex gap-4 shrink-0">
            <button onClick={handlePrev} className="w-12 h-12 rounded-full border border-outline flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"><span className="material-symbols-outlined">chevron_left</span></button>
            <button onClick={handleNext} className="w-12 h-12 rounded-full border border-outline flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
          </div>
        </div>
        
        <div className="relative">
          <div 
            className={`flex ${isTransitioning ? 'transition-transform duration-500 ease-out' : ''}`}
            style={{ 
              gap: `${gap}px`,
              transform: `translateX(calc(-${currentIndex} * (calc((100% - ${gap * (itemsPerView - 1)}px) / ${itemsPerView}) + ${gap}px)))` 
            }}
          >
            {extendedList.map((cat, i) => (
              <div 
                key={i} 
                className="flex-shrink-0" 
                style={{ width: `calc((100% - ${gap * (itemsPerView - 1)}px) / ${itemsPerView})` }}
              >
                <div className="group relative aspect-[3/4] overflow-hidden rounded-lg cursor-pointer">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={cat.title} src={cat.src} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                    <span className="font-body-md text-body-md text-primary-fixed mb-2 ">{cat.desc}</span>
                    <h3 className="font-headline-md text-headline-md text-white">{cat.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex md:hidden gap-4 mt-8 justify-center">
            <button onClick={handlePrev} className="w-12 h-12 rounded-full border border-outline flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"><span className="material-symbols-outlined">chevron_left</span></button>
            <button onClick={handleNext} className="w-12 h-12 rounded-full border border-outline flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
        </div>
      </div>
    </section>
  );
};
>>>>>>> frontend

const rankingsData: VendorCardData[] = [
  {
    name: "Aura Studios",
    rating: "4.9",
    reviews: "124",
    location: "Colombo",
    price: "LKR 75,000+",
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
    profileHref: "/vendors/1",
<<<<<<< HEAD
  },
  {
    name: "Luminary Collective",
=======
    category: "Photographer"
  },
  {
    name: "Glow & Glam",
>>>>>>> frontend
    rating: "4.8",
    reviews: "98",
    location: "Kandy",
    price: "LKR 60,000+",
<<<<<<< HEAD
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80",
    profileHref: "/vendors/2",
  },
  {
    name: "Everglow Imagery",
=======
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
    profileHref: "/vendors/2",
    category: "Makeup Artist"
  },
  {
    name: "Sonic Waves",
>>>>>>> frontend
    rating: "4.8",
    reviews: "76",
    location: "Galle",
    price: "LKR 100,000+",
<<<<<<< HEAD
    src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80",
    profileHref: "/vendors/3",
  },
  {
    name: "Everglow Imagery",
    rating: "4.8",
    reviews: "76",
    location: "Galle",
    price: "LKR 100,000+",
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80",
    profileHref: "/vendors/4",
=======
    src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
    profileHref: "/vendors/3",
    category: "DJ Artist"
  },
  {
    name: "Petals & Drapes",
    rating: "4.9",
    reviews: "112",
    location: "Colombo",
    price: "LKR 150,000+",
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
    profileHref: "/vendors/4",
    category: "Decorator"
>>>>>>> frontend
  },
];

const Rankings = () => (
  <section className="py-section-gap bg-surface-container-low">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 text-center md:text-left">
        <div>
<<<<<<< HEAD
          <h2 className="font-headline-lg text-headline-lg mb-2">Top Rated Studios</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">The most coveted photographers of 2024.</p>
=======
          <h2 className="font-headline-lg text-headline-lg mb-2">Top Rated Vendors</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">The most coveted vendors of 2024.</p>
>>>>>>> frontend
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
<<<<<<< HEAD
          { icon: "search", title: "1. Search", desc: "Browse through our curated selection of photographers by style, location, or rank." },
          { icon: "chat_bubble", title: "2. Connect", desc: "Directly message studios to discuss your vision, check availability, and receive bespoke quotes." },
=======
          { icon: "search", title: "1. Search", desc: "Browse through our curated selection of vendors by category, location, or rank." },
          { icon: "chat_bubble", title: "2. Connect", desc: "Directly message vendors to discuss your vision, check availability, and receive bespoke quotes." },
>>>>>>> frontend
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
    src: "https://images.unsplash.com/photo-1607198179219-c6e7a27eb6df?auto=format&fit=crop&w=800&q=80"
  },
  {
    quote: "\"We wanted something modern yet timeless. The curated categories helped us find Luminary Collective, and we couldn't be happier.\"",
    name: "Michael & Elena",
    date: "August 2023",
    src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80"
  },
  {
    quote: "\"Every moment was captured beautifully. The attention to detail and artistic vision exceeded our wildest expectations.\"",
    name: "David & Priya",
    date: "November 2023",
    src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80"
  },
  {
    quote: "\"The entire experience was magical from start to finish. Our gallery tells the story of our day perfectly.\"",
    name: "Rachel & Thomas",
    date: "February 2024",
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80"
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
  const [isMobile, setIsMobile] = React.useState(false);
  const totalSlides = testimonials.length;

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const itemsPerView = isMobile ? 1 : 2;
  const maxIndex = totalSlides - itemsPerView;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1 > maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 < 0 ? maxIndex : prev - 1));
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
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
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
<<<<<<< HEAD
                style={{ transform: `translateX(-${currentIndex * (isMobile ? 100 : 50)}%)` }}
=======
                style={{ transform: `translateX(calc(-${currentIndex * (isMobile ? 100 : 50)}% - ${currentIndex * (isMobile ? 24 : 12)}px))` }}
>>>>>>> frontend
              >
                {testimonials.map((testimonial, idx) => (
                  <div
                    key={idx}
<<<<<<< HEAD
                    className="shrink-0 w-full md:w-[calc(50%-12px)]"
=======
                    className="flex-shrink-0 w-full md:w-[calc(50%-12px)]"
>>>>>>> frontend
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
