// app/quality-luxury/page.tsx
"use client";

import React from "react";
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

export default function QualityLuxury()
 {
  return (
    <div
      className={`${serif.variable} ${sans.variable} font-sans bg-white min-h-screen`}
    >
      <section className="grid md:grid-cols-2 min-h-screen">
        {/* Left - Image */}
        <div className="relative h-[640px] md:h-auto overflow-hidden">
          <img
            src="/assets/images/products/p1.jpg"
            alt="Luxury Hair Model"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Adjusted overlay for light theme */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent md:bg-none" />
        </div>

        {/* Right - Content */}
        <div className="flex items-center px-8 lg:px-20 py-20 bg-white">
          <div className="max-w-lg">
            <div className="uppercase tracking-[3px] text-sm text-[#B8976B] mb-6">
              Our Essence
            </div>

            <h1
              style={{ fontFamily: "var(--font-serif)" }}
              className="text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-[-0.04em] mb-10 text-[#1C120F]"
            >
              QUALITY &amp;
              <br />
              LUXURY
            </h1>

            <p className="text-xl text-[#3F2A1E]/80 leading-relaxed mb-12">
              Our collection of premium hair extensions and wigs offers the
              finest quality, expertly crafted for those who seek to embrace
              luxury in every strand. Specializing in natural textures and
              bespoke designs.
            </p>

            <a
              href="/coming-soon"
              className="inline-flex items-center gap-4 border border-[#B8976B] hover:bg-[#B8976B] hover:text-white transition-all duration-300 px-12 py-5 text-sm tracking-[2px] uppercase text-[#1C120F]"
            >
              DISCOVER MORE
              <span>→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
