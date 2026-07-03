"use client";

import React, { useEffect, useRef } from "react";
import { Playfair_Display, Cinzel, Inter } from "next/font/google";

// ✨ Better, more luxurious fonts
const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  style: ["normal", "italic"],
});

const display = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export default function LuxuryHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = 0.28;

    // Gentle pause on hover for elegance
    const handleMouseEnter = () => (video.playbackRate = 0.18);
    const handleMouseLeave = () => (video.playbackRate = 0.28);

    const container = video.parentElement;
    container?.addEventListener("mouseenter", handleMouseEnter);
    container?.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      container?.removeEventListener("mouseenter", handleMouseEnter);
      container?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* ==================== CINEMATIC LUXURY HERO ==================== */}
      <div className="w-full flex flex-col justify-center min-h-0 flex-1">
        <div className="relative w-full h-[calc(100vh-0px)] min-h-[680px] overflow-hidden bg-[#1C120F] group">
          {/* Video Background */}
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center scale-[1.03] 
                       brightness-[0.82] contrast-[1.12] saturate-[0.85] 
                       transition-all duration-[2000ms] ease-out 
                       group-hover:scale-[1.08] group-hover:brightness-[0.78]"
          >
            <source src="/assets/video/hero.mp4" type="video/mp4" />
          </video>

          {/* Static Fallback */}
          <img
            src="https://images.unsplash.com/photo-1605497746444-65dd4eb3b4a6?auto=format&fit=crop&q=85&w=2000"
            alt="Luxury braided wigs - Shophaloaire"
            className="hidden motion-reduce:block absolute inset-0 w-full h-full object-cover object-center brightness-[0.75] contrast-[1.15]"
          />

          {/* Sophisticated Film Grain + Texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.13] mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Deep Atmospheric Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/40" />

          {/* Elegant Gold Frame */}
          <div className="absolute inset-6 sm:inset-8 border border-[#D4AF37]/30 pointer-events-none z-10" />
          <div className="absolute inset-8 sm:inset-10 border border-[#D4AF37]/10 pointer-events-none z-10" />

          {/* Wax Seal Crest - More Refined */}
          <div className="absolute top-8 right-8 sm:top-12 sm:right-12 z-20">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#D4AF37]/60 flex items-center justify-center animate-[spin_40s_linear_infinite] motion-reduce:animate-none">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full"
              >
                <defs>
                  <path
                    id="crestCircle"
                    d="M 50,50 m -39,0 a 39,39 0 1,1 78,0 a 39,39 0 1,1 -78,0"
                  />
                </defs>
                <text
                  fill="#D4AF37"
                  fontSize="6.8"
                  letterSpacing="2.8"
                  fontWeight="500"
                >
                  <textPath href="#crestCircle" startOffset="4%">
                    EST 2024 • CROWNED IN GOLD •
                  </textPath>
                </text>
              </svg>
            </div>
            <span className="absolute inset-0 flex items-center justify-center text-2xl text-[#D4AF37] drop-shadow-[0_0_12px_rgba(212,175,55,0.6)]">
              ♛
            </span>
          </div>

          {/* Hero Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-6 max-w-6xl mx-auto">
            <div className="mb-6">
              <span className="inline-block px-6 py-1.5 text-xs tracking-[0.25em] font-medium text-[#D4AF37] border border-[#D4AF37]/40 bg-black/40">
                SHOPHALAIRE
              </span>
            </div>

            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="text-[clamp(3.2rem,8vw,7rem)] leading-[0.92] font-light tracking-[-0.02em] text-white"
            >
              THE ART OF
              <br />
              LUXURY BRAIDS
            </h1>

            <p
              style={{ fontFamily: "var(--font-serif)" }}
              className="mt-8 max-w-lg text-lg md:text-xl text-white/80 tracking-wide font-light"
            >
              Handcrafted braided wigs for the woman who wears her crown daily.
            </p>

            {/* CTA Button */}
            <a
              href="#shop"
              className="mt-12 group/btn relative inline-flex items-center gap-3 px-10 py-4 border border-[#D4AF37]/70 text-sm tracking-[0.125em] uppercase font-medium text-white hover:text-[#D4AF37] transition-all duration-500 overflow-hidden"
            >
              <span className="relative z-10">Explore The Collection</span>
              <span className="group-hover/btn:translate-x-1 transition-transform">
                →
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/10 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity" />
            </a>
          </div>

          {/* Scroll Prompt */}
          <div className="hidden sm:flex absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.4em] text-white/50 font-medium">
              Discover More
            </span>
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/40 to-transparent animate-scroll-glow" />
          </div>
        </div>
      </div>

      {/* Premium Marquee */}
      <section className="relative w-full bg-[#1C120F] py-5 border-t border-[#D4AF37]/10 overflow-hidden">
        <div className="flex whitespace-nowrap gap-16 text-xs uppercase tracking-[0.5em] font-medium text-[#EDE4D5]/75 animate-marquee-loop">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-16 shrink-0">
              <span>COLLECTION 2026</span>
              <span className="text-[#D4AF37]">♛</span>
              <span>HANDCRAFTED IN GOLD</span>
              <span className="text-[#D4AF37]">♛</span>
              <span>LUXURY BRAIDED WIGS</span>
              <span className="text-[#D4AF37]">♛</span>
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#1C120F] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#1C120F] to-transparent" />
      </section>
    </>
  );
}
