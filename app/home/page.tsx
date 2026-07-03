import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import LuxuryHero from "@/components/home/Hero";
import LuxuryProducts from "@/components/home/LuxuryProducts";
import ComingSoon from "@/components/home/ComingSoon";
import QualityLuxury from "@/components/home/QualityLuxury";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#222222] antialiased font-serif flex flex-col justify-between">
      <LuxuryHero />
      <LuxuryProducts />
      <ComingSoon />
      <QualityLuxury />
    </div>
  );
}
