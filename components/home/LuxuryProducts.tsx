"use client";

import React, { useState } from "react";
import { Playfair_Display, DM_Sans, Inter } from "next/font/google";
import Image from "next/image";

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-serif",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
});

const products = [
  {
    id: 1,
    name: "Queen Cleopatra",
    category: "Long Braided Wig",
    price: 285,
    image: "/assets/images/products/p1.jpg",
    description:
      "23 inches of luxurious hand-braided perfection. Inspired by royalty.",
    material: "100% Virgin Human Hair",
    length: "23 inches",
    color: "Deep Ebony with 24K Gold Highlights",
  },
  {
    id: 2,
    name: "Empress Jade",
    category: "Medium Braided Wig",
    price: 245,
    image: "/assets/images/products/p1.jpg",
    description:
      "Elegant box braids with intricate detailing. Timeless sophistication.",
    material: "100% Virgin Human Hair",
    length: "18 inches",
    color: "Rich Espresso",
  },
  {
    id: 3,
    name: "Golden Goddess",
    category: "Short Braided Wig",
    price: 198,
    image: "/assets/images/products/p1.jpg",
    description: "Bold and regal knotless braids for the modern queen.",
    material: "Premium Synthetic + Human Hair Blend",
    length: "14 inches",
    color: "Honey Blonde with Gold Roots",
  },
  {
    id: 4,
    name: "Royal Majesty",
    category: "Long Braided Wig",
    price: 320,
    image: "/assets/images/products/p1.jpg",
    description:
      "Our signature masterpiece. Every strand tells a story of luxury.",
    material: "100% Virgin Human Hair",
    length: "26 inches",
    color: "Chestnut Brown with Caramel Balayage",
  },
];

export default function LuxuryProducts() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[#B8976B] text-sm tracking-[0.3em] font-medium">
            EXCLUSIVE COLLECTION
          </span>
          <h2
            style={{ fontFamily: "var(--font-serif)" }}
            className="text-5xl md:text-6xl text-[#1C120F] mt-4 tracking-tight"
          >
            Signature Braided Wigs
          </h2>
          <p className="text-[#5C4634] mt-4 max-w-md mx-auto text-lg">
            Each piece is meticulously handcrafted for the woman who demands
            excellence.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="group cursor-pointer bg-white overflow-hidden border border-[#EDE4D5] hover:border-[#B8976B] transition-all duration-700 hover:shadow-2xl hover:shadow-[#B8976B]/10"
            >
              <div className="relative aspect-[4/4.5] overflow-hidden bg-[#F8F4F0]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-60" />

                {/* Price Tag */}
                <div className="absolute top-6 right-6 bg-white text-[#B8976B] px-5 py-1.5 text-sm font-semibold tracking-wider border border-[#B8976B]/30 shadow-sm">
                  ${product.price}
                </div>
              </div>

              <div className="p-8">
                <p className="text-[#B8976B] text-xs tracking-[0.125em] uppercase mb-2 font-medium">
                  {product.category}
                </p>

                <h3
                  style={{ fontFamily: "var(--font-serif)" }}
                  className="text-2xl text-[#1C120F] font-light tracking-tight"
                >
                  {product.name}
                </h3>

                {/* Description with DM Sans */}
                <p
                  style={{ fontFamily: "var(--font-dm)" }}
                  className="text-[#5C4634] text-[15px] mt-4 leading-relaxed line-clamp-3"
                >
                  {product.description}
                </p>

                <button className="mt-8 w-full py-4 border border-[#B8976B] hover:bg-[#B8976B] hover:text-white text-[#1C120F] text-sm tracking-widest transition-all duration-300">
                  VIEW DETAILS
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ==================== PRODUCT DETAIL MODAL ==================== */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white max-w-4xl w-full max-h-[92vh] overflow-auto border border-[#EDE4D5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2">
              {/* Image */}
              <div className="relative aspect-square md:aspect-auto bg-[#F8F4F0]">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Details */}
              <div className="p-10 md:p-14 flex flex-col">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="text-3xl text-[#1C120F]/40 hover:text-[#1C120F] self-end mb-6 transition-colors"
                >
                  ✕
                </button>

                <p className="text-[#B8976B] uppercase tracking-[0.2em] text-sm font-medium">
                  {selectedProduct.category}
                </p>

                <h2
                  style={{ fontFamily: "var(--font-serif)" }}
                  className="text-4xl md:text-5xl text-[#1C120F] mt-3 tracking-tight"
                >
                  {selectedProduct.name}
                </h2>

                <div className="mt-6 text-4xl font-light text-[#B8976B]">
                  ${selectedProduct.price}
                </div>

                {/* Description - DM Sans */}
                <p
                  style={{ fontFamily: "var(--font-dm)" }}
                  className="mt-8 text-[#5C4634] text-[15.5px] leading-relaxed"
                >
                  {selectedProduct.description}
                </p>

                <div className="mt-10 space-y-5 text-sm border-t border-[#EDE4D5] pt-8">
                  {[
                    ["Material", selectedProduct.material],
                    ["Length", selectedProduct.length],
                    ["Color", selectedProduct.color],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-[#8A6642]">{label}</span>
                      <span className="text-[#1C120F] font-medium">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                <button className="mt-12 py-5 bg-[#1C120F] text-white font-medium tracking-widest hover:bg-[#B8976B] transition-colors duration-300">
                  ADD TO CART — ${selectedProduct.price}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
