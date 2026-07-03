"use client";

import React, { useEffect, useRef, useState } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm",
});

const comingSoonCollections = [
  {
    title: "Royal Noir",
    subtitle: "Midnight Collection",
    date: "August 2026",
    description:
      "Deep, dramatic braids with subtle metallic threads. For the bold and mysterious.",
  },
  {
    title: "Sunlit Muse",
    subtitle: "Summer Glow Series",
    date: "September 2026",
    description: "Warm honey tones and golden highlights. Radiance reimagined.",
  },
  {
    title: "Empress Legacy",
    subtitle: "Heritage Collection",
    date: "October 2026",
    description:
      "Timeless braiding techniques passed down through generations.",
  },
];

/** Fades + lifts an element in once it scrolls into view. Respects reduced motion. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

export default function ComingSoon() {
  const heading = useInView<HTMLDivElement>();
  const grid = useInView<HTMLDivElement>();
  const newsletter = useInView<HTMLDivElement>();

  return (
    <div className={`${serif.variable} ${sans.variable} font-sans`}>
      <section className="relative bg-[#0A0806] py-24 sm:py-32 px-6 overflow-hidden">
        {/* Ambient luxury backdrop */}
        <div
          aria-hidden="true"
          style={{ fontFamily: "var(--font-serif)" }}
          className="pointer-events-none absolute inset-x-0 top-12 sm:top-8 text-center text-[18vw] sm:text-[12vw] leading-none font-medium tracking-[-0.05em] text-white/[0.018] uppercase select-none whitespace-nowrap"
        >
          Est. Soon
        </div>

        {/* Dynamic radial orbs */}
        <div className="pointer-events-none absolute top-1/4 left-1/3 w-[520px] h-[520px] bg-[#D9B676]/[0.055] rounded-full blur-[140px]" />
        <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-[#F0DFAE]/[0.035] rounded-full blur-[120px]" />

        <div
          ref={heading.ref}
          className={`relative max-w-5xl mx-auto text-center transition-all duration-1000 ease-out ${
            heading.inView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-3 bg-white/[0.035] border border-[#D9B676]/20 backdrop-blur-md px-6 py-2.5 rounded-2xl mb-10">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D9B676] opacity-70" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D9B676]" />
            </span>
            <span className="uppercase text-xs tracking-[0.25em] text-[#D9B676] font-medium">
              DROPPING SOON
            </span>
          </div>

          <h2
            style={{ fontFamily: "var(--font-serif)" }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.2rem] text-white tracking-[-0.04em] leading-[1.05]"
          >
            New Collections
            <br />
            <span className="italic font-light text-[#D9B676] tracking-[-0.02em]">
              on the horizon
            </span>
          </h2>

          <p
            style={{ fontFamily: "var(--font-dm)" }}
            className="mt-8 text-white/60 max-w-md mx-auto text-lg font-light tracking-wide"
          >
            The next era of elevated braiding is coming. Luxury you can feel.
          </p>
        </div>

        {/* Collections Grid */}
        <div
          ref={grid.ref}
          className="relative max-w-6xl mx-auto mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {comingSoonCollections.map((collection, index) => (
            <div
              key={collection.title}
              style={{
                transitionDelay: grid.inView ? `${150 + index * 100}ms` : "0ms",
              }}
              className={`group relative bg-[#0F0D0A] border border-white/10 hover:border-[#D9B676]/40 rounded-3xl p-10 sm:p-12 flex flex-col overflow-hidden transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#D9B676]/10 ${
                grid.inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              {/* Sophisticated hover sheen */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1400ms] ease-out bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

              <div className="flex items-center justify-between mb-10">
                <span
                  style={{ fontFamily: "var(--font-serif)" }}
                  className="text-xs tracking-[0.25em] text-white/30 font-medium"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="h-px w-12 bg-gradient-to-r from-transparent via-[#D9B676]/60 to-transparent" />
              </div>

              <div className="space-y-3 mb-8">
                <h3
                  style={{ fontFamily: "var(--font-serif)" }}
                  className="text-3xl sm:text-4xl text-white tracking-tight leading-none"
                >
                  {collection.title}
                </h3>
                <p className="text-[#D9B676] tracking-[0.125em] text-sm font-medium uppercase">
                  {collection.subtitle}
                </p>
              </div>

              <p
                style={{ fontFamily: "var(--font-dm)" }}
                className="text-white/70 leading-relaxed flex-grow text-[15.2px]"
              >
                {collection.description}
              </p>

              <div className="mt-12 pt-8 border-t border-white/10 flex items-end justify-between">
                <div>
                  <p className="uppercase text-[10px] tracking-[0.2em] text-white/40 mb-1">
                    ARRIVING
                  </p>
                  <p
                    style={{ fontFamily: "var(--font-serif)" }}
                    className="text-2xl text-[#D9B676] tracking-tight"
                  >
                    {collection.date}
                  </p>
                </div>

                <div className="text-[72px] leading-none text-white/5 group-hover:text-white/10 transition-colors duration-700">
                  ♛
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter - Elevated */}
        <div
          ref={newsletter.ref}
          className={`relative max-w-lg mx-auto mt-24 text-center transition-all duration-1000 ease-out ${
            newsletter.inView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="mx-auto w-16 h-px bg-gradient-to-r from-transparent via-[#D9B676]/40 to-transparent mb-8" />

          <p className="uppercase text-xs tracking-[0.3em] text-white/50 mb-4">
            JOIN THE INNER CIRCLE
          </p>

          <h3 className="text-3xl text-white tracking-tight mb-6">
            Be first to experience the drop
          </h3>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("✅ You're on the list. Welcome to the future.");
            }}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              placeholder="your@email.com"
              className="bg-[#0F0D0A] border border-white/15 focus:border-[#D9B676] text-white placeholder:text-white/40 px-8 py-5 text-base tracking-wide transition-all rounded-2xl focus:ring-1 focus:ring-[#D9B676]/30 outline-none flex-1"
            />
            <button
              type="submit"
              className="group relative px-10 py-5 bg-[#D9B676] text-[#0A0806] font-medium tracking-wider text-sm hover:bg-white hover:text-black transition-all duration-300 rounded-2xl overflow-hidden"
            >
              <span className="relative z-10">NOTIFY ME</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
            </button>
          </form>

          <p className="text-[10px] text-white/30 mt-6 tracking-widest">
            Zero spam. Pure luxury drops only.
          </p>
        </div>
      </section>
    </div>
  );
}
