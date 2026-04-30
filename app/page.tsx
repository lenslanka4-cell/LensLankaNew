"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Verified,
  Landmark,
  Frame,
  MapPin,
} from "lucide-react";

interface Collection {
  id: string;
  title: string;
  count: string;
  image: string;
}

interface Photographer {
  id: string;
  name: string;
  specialty: string;
  image: string;
}

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
}

const COLLECTIONS: Collection[] = [
  {
    id: "1",
    title: "Metropolis",
    count: "32 WORKS",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "2",
    title: "Organic",
    count: "18 WORKS",
    image: "https://images.unsplash.com/photo-1541447271487-09612b3f49f7?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "3",
    title: "Horizon",
    count: "24 WORKS",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "4",
    title: "Minimal",
    count: "12 WORKS",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=800",
  },
];

const PHOTOGRAPHERS: Photographer[] = [
  {
    id: "01",
    name: "Elena Vasileva",
    specialty: "Atmospheric Landscapes",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "02",
    name: "Julian Thorne",
    specialty: "Urban Brutalism",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "03",
    name: "Sanae Yamaguchi",
    specialty: "Macro Nature Studies",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "04",
    name: "Marcus Chen",
    specialty: "Editorial Portraits",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600",
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote: "The curation at Artisan Lens is unparalleled. Every acquisition feels like uncovering a hidden masterpiece that speaks directly to the soul of our spaces.",
    author: "Jameson Sterling",
    location: "London & Mayfair",
  },
  {
    id: "2",
    quote: "Finding authentic, museum-grade photography is often a challenge. Artisan Lens makes the discovery process as elegant as the works themselves.",
    author: "Eleanor Vance",
    location: "Architectural Digest",
  },
  {
    id: "3",
    quote: "As a new collector, I felt supported through every step. The framing and delivery were as impeccable as the print I selected. Truly world-class.",
    author: "David Chen",
    location: "Private Collector, Singapore",
  },
];

const HERO_SLIDES = [
  {
    title: "THE SILENT MASTERY",
    description:
      "Discover a collection where every frame tells a story of technical perfection and emotional depth. Handpicked for the discerning eye.",
    image: "/hero1.jpg",
    accent: "EXPLORE COLLECTION",
  },
  {
    title: "COASTAL RESONANCE",
    description:
      "The rhythmic pulse of the Indian Ocean, captured in moments of eternal stillness. A tribute to the island's fluid boundaries.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1920",
    accent: "VIEW SEASCAPE",
  },
];

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 h-20 bg-dark/70 backdrop-blur-luxury border-b border-subtle flex items-center justify-between px-6 md:px-12">
    <div className="text-xl font-semibold tracking-[0.3em] text-white uppercase">
      Artisan Lens <span className="text-accent">.</span>
    </div>

    <div className="hidden lg:flex items-center gap-10">
      {["Artists", "Collections", "Journal", "About"].map((link) => (
        <a
          key={link}
          href="#"
          className="text-[10px] uppercase tracking-[0.2em] font-medium text-stone-400 hover:text-white transition-colors duration-300"
        >
          {link}
        </a>
      ))}
    </div>

    <div className="flex items-center gap-4 md:gap-8">
      <button className="text-stone-400 hover:text-white transition-colors duration-300">
        <ShoppingBag size={18} strokeWidth={1.5} />
      </button>
      <button className="hidden sm:block text-[10px] uppercase tracking-widest text-stone-400 hover:text-white">
        Sign In
      </button>
      <button className="bg-accent hover:bg-gold-dark text-dark px-6 py-2 text-[10px] uppercase tracking-widest font-medium transition-all duration-300">
        Inquire
      </button>
    </div>
  </nav>
);

const Hero = () => {
  const [current, setCurrent] = React.useState(0);

  const next = () => setCurrent((c) => (c + 1) % HERO_SLIDES.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={HERO_SLIDES[current].image}
            alt={HERO_SLIDES[current].title}
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full flex flex-col items-start justify-center text-start px-30 ">
        <motion.h1
          key={`title-${current}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-serif text-white tracking-tight leading-[1.1] mb-8 w-1/2"
        >
          {HERO_SLIDES[current].title.split(" ").map((word, i) => (
            <span
              key={i}
              className={i % 2 !== 0 ? "italic font-light text-accent" : ""}
            >
              {word}{" "}
            </span>
          ))}
        </motion.h1>

        <motion.p
          key={`desc-${current}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-md text-stone-400 text-lg font-light leading-relaxed mb-12"
        >
          {HERO_SLIDES[current].description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6"
        >
          <button className="bg-accent hover:bg-white text-dark px-10 py-5 text-label-caps tracking-[0.2em] transition-all duration-500">
            {HERO_SLIDES[current].accent}
          </button>
          <button className="border border-subtle hover:bg-white/5 text-white px-10 py-5 text-label-caps tracking-[0.2em] transition-all duration-500">
            Curator&apos;s Notes
          </button>
        </motion.div>
      </div>

      <button
        onClick={prev}
        className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 z-20 text-white/30 hover:text-white transition-colors"
      >
        <ChevronLeft size={48} strokeWidth={1} />
      </button>
      <button
        onClick={next}
        className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 text-white/30 hover:text-white transition-colors"
      >
        <ChevronRight size={48} strokeWidth={1} />
      </button>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-4">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "bg-accent w-8" : "bg-white/20"}`}
          />
        ))}
      </div>
    </section>
  );
};

const AboutSection = () => (
  <section className="min-h-screen flex items-center py-24 md:py-32 bg-surface px-6 md:px-12 overflow-hidden">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="space-y-10"
      >
        <div className="space-y-6">
          <div className="inline-block px-4 py-1 border border-accent/20 rounded-full text-[10px] uppercase tracking-[0.3em] text-accent">
            The Curated Gateway
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight italic">
            Refined views <br /> of{" "}
            <span className="text-accent underline decoration-accent/20 underline-offset-8">
              Sri Lanka
            </span>
            .
          </h2>
        </div>
        <div className="space-y-8 text-stone-400 text-lg font-light leading-relaxed">
          <p>
            LankaLens serves as a premier curated gateway to Sri Lanka&apos;s
            finest photographers. We bridge the gap between visionary artists and
            discerning collectors, providing an immersive platform for discovery.
          </p>
          <p>
            Our mission is to celebrate the unique visual vernacular—from raw
            cultural portraits to minimalist landscapes.
          </p>
        </div>
        <button className="flex items-center gap-4 text-accent text-label-caps group">
          <span className="group-hover:mr-2 transition-all">
            Learn about our curation process
          </span>
          <div className="h-px w-8 bg-accent/30 group-hover:w-16 transition-all" />
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="absolute inset-0 bg-accent/5 -m-6 -z-10" />
        <div className="relative z-10 aspect-[4/5] bg-surface border border-subtle p-4 group">
          <div className="relative h-full w-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800"
              alt="Artistic Narrative"
              className="w-full h-full object-cover grayscale brightness-75 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-1000"
            />
          </div>
          <div className="absolute top-8 right-8 mix-blend-difference">
            <span className="serif italic text-6xl text-white opacity-20">
              01
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Collections = () => (
  <section className="min-h-screen flex items-center py-24 md:py-32 bg-dark px-6 md:px-12">
    <div className="max-w-7xl mx-auto w-full">
      <div className="flex justify-between items-end mb-16 border-b border-subtle pb-8">
        <div>
          <h2 className="text-3xl italic font-serif text-white mb-2">
            Curated Collections
          </h2>
          <div className="h-1 w-20 bg-accent" />
        </div>
        <p className="text-label-caps text-stone-500 tracking-widest hidden md:block">
          Explore by Subject
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[800px]">
        {COLLECTIONS.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`group relative overflow-hidden bg-surface border border-subtle p-2 ${i === 0 ? "md:col-span-2 md:row-span-2" : i === 3 ? "md:col-span-1 md:row-span-1" : i === 2 ? "md:col-span-1 md:row-span-2" : "md:col-span-1 md:row-span-1"}`}
          >
            <div className="relative h-full w-full overflow-hidden">
              <img
                src={c.image}
                alt={c.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/10 to-transparent flex flex-col justify-end p-8">
                <h3 className="text-white text-2xl font-serif uppercase tracking-widest leading-none mb-2">
                  {c.title}
                </h3>
                <p className="text-accent text-label-caps text-[10px]">
                  {c.count}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Photographers = () => (
  <section className="py-24 md:py-32 bg-surface px-6 md:px-12 text-center">
    <div className="max-w-7xl mx-auto">
      <div className="mb-20">
        <span className="text-accent text-label-caps tracking-[0.4em] mb-4 block">
          The Visionaries
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-white">
          Masters of the Artisan Lens
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {PHOTOGRAPHERS.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative aspect-[3/4] overflow-hidden bg-surface-high border border-subtle"
          >
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-full object-cover grayscale brightness-75 transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0 group-hover:brightness-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/40 to-transparent p-8 flex flex-col justify-between text-left">
              <span className="text-accent font-serif italic text-4xl opacity-40">
                {p.id}
              </span>
              <div>
                <h4 className="text-white text-xl font-serif uppercase mb-1 tracking-wider">
                  {p.name}
                </h4>
                <p className="text-stone-500 text-label-caps text-[10px]">
                  {p.specialty}
                </p>
                <div className="h-0 group-hover:h-12 overflow-hidden transition-all duration-500 flex items-end">
                  <button className="text-accent text-label-caps text-[10px] flex items-center gap-2 group/btn">
                    View Portfolio{" "}
                    <ChevronRight
                      size={10}
                      className="group-hover/btn:translate-x-1 transition-transform"
                    />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Features = () => (
  <section className="py-24 md:py-32 bg-dark px-6 md:px-12 overflow-hidden">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
      <div className="w-full lg:w-1/2 relative order-2 lg:order-1">
        <div className="absolute -top-12 -left-12 w-48 h-48 border border-accent/10 -z-10" />
        <div className="relative z-10 border border-subtle p-6 bg-surface">
          <div className="relative overflow-hidden aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800"
              alt="Artisanal Tool"
              className="w-full h-full object-cover grayscale brightness-75"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-accent p-8 shadow-2xl">
            <p className="text-dark font-serif text-2xl uppercase leading-tight font-medium italic">
              Authenticity
              <br />
              Guaranteed
            </p>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 space-y-12 order-1 lg:order-2">
        <div className="space-y-6">
          <span className="text-accent text-label-caps tracking-[0.4em] block">
            Our Philosophy
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight italic">
            Why we <span className="text-accent">differ</span>
          </h2>
        </div>

        <div className="space-y-8">
          {[
            {
              icon: (
                <Verified
                  className="text-accent flex-shrink-0"
                  size={24}
                  strokeWidth={1}
                />
              ),
              title: "Limited Edition Prints",
              text: "Each work is part of a strictly numbered series, accompanied by a signed Certificate of Authenticity from the artist.",
            },
            {
              icon: (
                <Landmark
                  className="text-accent flex-shrink-0"
                  size={24}
                  strokeWidth={1}
                />
              ),
              title: "Museum-Grade Materials",
              text: "We use only archival pigment inks and heavy-weight cotton rag papers designed to last over a century without fading.",
            },
            {
              icon: (
                <Frame
                  className="text-accent flex-shrink-0"
                  size={24}
                  strokeWidth={1}
                />
              ),
              title: "Bespoke Framing",
              text: "Our frames are handcrafted by master woodworkers using sustainably sourced walnut, oak, and blackened ash.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-8 items-start p-6 bg-surface/50 border border-subtle rounded-sm hover:bg-surface transition-colors"
            >
              <div className="pt-1">{item.icon}</div>
              <div>
                <h5 className="text-white font-serif text-xl uppercase mb-2 tracking-wide">
                  {item.title}
                </h5>
                <p className="text-stone-500 font-light leading-relaxed">
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 md:py-32 bg-surface px-6 md:px-12 text-center overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <div className="mb-20">
        <span className="text-accent text-label-caps tracking-[0.4em] mb-4 block">
          The Collector&apos;s Voice
        </span>
        <h2 className="text-4xl md:text-6xl font-serif text-white italic">
          Client{" "}
          <span className="text-accent underline decoration-accent/20 underline-offset-8">
            Perspectives
          </span>
        </h2>
      </div>

      <div className="flex overflow-x-auto gap-8 hide-scrollbar snap-x snap-mandatory pb-12">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="min-w-full md:min-w-[calc(50%-16px)] lg:min-w-[calc(33.333%-22px)] snap-center"
          >
            <div className="bg-surface-high p-12 h-full flex flex-col text-left border border-subtle relative group hover:bg-dark transition-colors duration-500">
              <span className="text-accent/10 text-8xl font-serif absolute -top-4 left-6 pointer-events-none group-hover:text-accent/20 transition-colors">
                &ldquo;
              </span>
              <p className="text-stone-300 font-serif text-xl italic mb-12 flex-grow relative z-10 leading-relaxed pt-8">
                {t.quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-px bg-accent/30" />
                <div>
                  <p className="text-white text-[10px] uppercase tracking-[0.3em] font-medium">
                    {t.author}
                  </p>
                  <p className="text-stone-500 text-[9px] uppercase font-light tracking-[0.2em] mt-1 italic">
                    {t.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section className="py-32 md:py-64 bg-dark px-6 md:px-12 text-center border-t border-subtle relative overflow-hidden">
    <div className="absolute inset-0 bg-accent/[0.02] mix-blend-overlay pointer-events-none" />
    <div className="max-w-3xl mx-auto space-y-12 relative z-10">
      <div className="inline-block px-4 py-1 border border-accent/20 rounded-full text-[10px] uppercase tracking-[0.3em] text-accent mb-4">
        Ready to Start?
      </div>
      <h2 className="text-5xl md:text-8xl font-serif text-white leading-tight italic">
        Begin Your <br />{" "}
        <span className="text-accent">Acquisition</span>
      </h2>
      <p className="text-stone-400 text-xl font-light leading-relaxed max-w-2xl mx-auto italic">
        Whether seeking a specific piece or a bespoke consultation, our curators
        are at your disposal.
      </p>
      <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
        <button className="bg-accent hover:bg-white text-dark px-14 py-6 text-label-caps tracking-[0.3em] transition-all duration-700 font-semibold shadow-xl">
          Get in Touch
        </button>
        <button className="border border-subtle hover:bg-white/5 text-white px-14 py-6 text-label-caps tracking-[0.3em] transition-all duration-700 flex items-center justify-center gap-3">
          <MapPin size={16} strokeWidth={1.5} />
          View Locations
        </button>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-dark pt-24 pb-12 px-6 md:px-12 border-t border-subtle text-center">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 mb-20 px-4 md:px-12">
      <div className="text-xl font-semibold tracking-[0.4em] text-white uppercase">
        Artisan Lens <span className="text-accent">.</span>
      </div>
      <div className="flex flex-wrap justify-center gap-8 md:gap-12">
        {["Terms", "Privacy", "Shipping", "Accessibility"].map((link) => (
          <a
            key={link}
            href="#"
            className="text-stone-500 text-[10px] uppercase tracking-widest hover:text-accent transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
    </div>
    <div className="text-stone-600 text-[9px] uppercase tracking-[0.3em] font-medium">
      &copy; {new Date().getFullYear()} Artisan Lens Digital Studio. Designed
      for Excellence.
    </div>
  </footer>
);

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-accent/30">
      <Navbar />
      <Hero />
      <AboutSection />
      <Collections />
      <Photographers />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
