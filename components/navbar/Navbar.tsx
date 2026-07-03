"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ShoppingBag, User, Menu, X } from "lucide-react";
import { Cormorant_Garamond, Inter } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#shop", label: "Shop" },
  { href: "#about", label: "About" },
  { href: "#faqs", label: "FAQs" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`${serif.variable} ${sans.variable} font-sans w-full bg-white/95 backdrop-blur-lg border-b border-stone-200/70 sticky top-0 z-50`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* ============ Primary row ============ */}
          <div className="flex items-center justify-between h-16 sm:h-20 md:h-20">
            {/* Logo */}
            <a
              href="#home"
              className="select-none flex-shrink-0"
              aria-label="Shophaloaire — home"
            >
              {/* <span className="block text-[9px] xs:text-[10px] uppercase tracking-[0.5em] text-stone-400 mb-0.5">
                The
              </span> */}
              <h1
                style={{ fontFamily: "var(--font-serif)" }}
                className="text-2xl sm:text-[22px] md:text-[24px] font-medium tracking-[0.12em] sm:tracking-[0.18em] text-stone-950 uppercase leading-none"
              >
                Shophaloaire
              </h1>
              {/* <span className="block text-[8px] xs:text-[9px] uppercase tracking-[0.45em] text-stone-400 mt-1">
                Collection
              </span> */}
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex flex-1 justify-center items-center gap-6 lg:gap-8 xl:gap-12 text-[10.5px] lg:text-[11px] uppercase tracking-[0.3em] font-medium text-stone-500">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setActive(link.href)}
                    className={`relative pb-1 px-1 whitespace-nowrap transition-colors group ${
                      isActive ? "text-stone-950" : "hover:text-stone-950"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute left-1/2 -translate-x-1/2 bottom-0 h-px bg-stone-950 transition-all duration-300 ease-out ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center gap-3 sm:gap-5 text-stone-700">
              <a
                href="#login"
                className="hidden lg:flex items-center gap-1.5 text-[10.5px] uppercase tracking-widest hover:text-stone-950 transition-colors"
              >
                <User className="w-4 h-4 stroke-[1.5]" />
                Login
              </a>

              <a
                href="#login"
                aria-label="Account"
                className="lg:hidden p-2 hover:text-stone-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 rounded-full"
              >
                <User className="w-5 h-5 stroke-[1.5]" />
              </a>

              <button
                aria-label="Cart, 0 items"
                className="relative p-2 hover:text-stone-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 rounded-full"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
                <span className="absolute -top-1 -right-1 text-[9px] leading-none bg-stone-950 text-white rounded-full w-4 h-4 flex items-center justify-center font-medium">
                  0
                </span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-drawer"
                className="md:hidden p-2 text-stone-700 hover:text-stone-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 rounded-full ml-1"
              >
                <Menu className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mounted &&
        createPortal(
          <div
            className={`md:hidden fixed inset-0 z-[60] transition-opacity duration-300 ${
              open
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
            aria-hidden={!open}
          >
            <div
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-stone-950/40 backdrop-blur-sm"
            />

            <div
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className={`absolute inset-y-0 left-0 w-[85%] max-w-[300px] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
                open ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <div className="flex items-center justify-between h-16 px-6 border-b border-stone-100">
                <span
                  style={{ fontFamily: "var(--font-serif)" }}
                  className="text-xl tracking-[0.18em] uppercase text-stone-950"
                >
                  Menu
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="p-2 text-stone-600 hover:text-stone-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 rounded-full"
                >
                  <X className="w-6 h-6 stroke-[1.5]" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-6 py-8">
                <ul className="flex flex-col gap-2">
                  {NAV_LINKS.map((link, i) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => {
                          setActive(link.href);
                          setOpen(false);
                        }}
                        style={{
            
                          transitionDelay: open ? `${i * 35}ms` : "0ms",
                        }}
                        className={`block py-4 text-[22px] transition-all duration-300 ${
                          open
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 -translate-x-3"
                        } ${
                          active === link.href
                            ? "text-stone-950"
                            : "text-stone-500 hover:text-stone-950"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <a
                href="#login"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-6 py-6 border-t border-stone-100 text-sm uppercase tracking-widest text-stone-600 hover:text-stone-950 transition-colors"
              >
                <User className="w-5 h-5 stroke-[1.5]" />
                Login / Register
              </a>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
