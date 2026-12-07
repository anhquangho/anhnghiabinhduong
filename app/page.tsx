"use client";

import { useState } from "react";
import { LotItem } from "@/lib/lots";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LotsSection from "@/components/LotsSection";
import CalculatorSection from "@/components/CalculatorSection";
import TrustSection from "@/components/TrustSection";
import SellerSection from "@/components/SellerSection";
import LocationSection from "@/components/LocationSection";
import VideoSection from "@/components/VideoSection";
import Footer from "@/components/Footer";
import LotDetailModal from "@/components/LotDetailModal";
import ContactModal from "@/components/ContactModal";
import MobileStickyBar from "@/components/MobileStickyBar";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  const [selectedLot, setSelectedLot] = useState<LotItem | null>(null);
  const [calculatorPrice, setCalculatorPrice] = useState<number>(750);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);

  const handleCalculateLot = (priceMillion: number) => {
    setCalculatorPrice(priceMillion);
    const el = document.getElementById("tinh-tra-gop");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="zillow-site min-h-screen flex flex-col bg-[#FAF6F0] text-[#1F1D1A]">
      <Header onOpenContact={() => setIsContactOpen(true)} />

      <main className="flex-1">
        <Hero onSelectLot={(lot) => setSelectedLot(lot)} />

        <LotsSection
          onViewLot={(lot) => setSelectedLot(lot)}
          onCalculateLot={handleCalculateLot}
        />

        <CalculatorSection
          selectedPrice={calculatorPrice}
          onChangePrice={setCalculatorPrice}
        />

        <TrustSection />

        <SellerSection />

        <LocationSection />

        <VideoSection />
        <ScrollReveal />
      </main>

      <Footer />

      <MobileStickyBar />

      <LotDetailModal
        lot={selectedLot}
        onClose={() => setSelectedLot(null)}
        onSelectForCalculator={handleCalculateLot}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
