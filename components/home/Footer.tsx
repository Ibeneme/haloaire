// components/Footer.tsx
import React from "react";
import { Cormorant_Garamond } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-serif",
});

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-12 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-y-16">
        <div className="md:col-span-5">
          <div
            style={{ fontFamily: "var(--font-serif)" }}
            className="text-4xl tracking-tighter mb-4 text-[#fff]"
          >
            HALOAIRE
          </div>
          <p className="text-white/60 max-w-sm">
            Timeless braiding artistry.
            <br />
            Modern luxury. Unforgettable presence.
          </p>
        </div>

        <div className="md:col-span-3">
          <h4 className="uppercase text-xs tracking-widest text-white/50 mb-6">
            SHOP
          </h4>
          <ul className="space-y-3 text-white/70">
            <li>
              <a href="#" className="hover:text-white transition">
                Collections
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Extensions
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Wigs
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="uppercase text-xs tracking-widest text-white/50 mb-6">
            CONNECT
          </h4>
          <ul className="space-y-3 text-white/70">
            <li>
              <a href="#" className="hover:text-white transition">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                TikTok
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-white/10 text-xs text-white/40 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© 2026 Haloaire. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white/70">
            Privacy
          </a>
          <a href="#" className="hover:text-white/70">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
