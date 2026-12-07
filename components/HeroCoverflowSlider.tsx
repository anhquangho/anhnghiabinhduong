"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { LotItem } from "@/lib/lots";

interface HeroCoverflowSliderProps {
  lots: LotItem[];
  onSelectLot: (lot: LotItem) => void;
}

export default function HeroCoverflowSlider({
  lots,
  onSelectLot,
}: HeroCoverflowSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = lots.length;

  useEffect(() => {
    if (isPaused || count <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused, count]);

  if (count === 0) return null;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  const activeLot = lots[activeIndex];

  return (
    <div
      className="w-full select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Stepped horizontal coverflow stage */}
      <div className="relative flex items-center justify-center h-[265px] sm:h-[325px]">
        {/* Left arrow */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Lô trước"
          className="absolute left-0 sm:left-1 z-40 w-10 h-10 sm:w-11 sm:h-11 bg-[#FFFFFF] border border-[#E8DFD2] text-[#1F1D1A] flex items-center justify-center hover:border-[#1F1D1A] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Centered stacked horizontal frames */}
        <div className="relative w-full max-w-[560px] h-full flex items-center justify-center overflow-visible">
          {lots.map((lot, idx) => {
            // Signed shortest circular offset: -2, -1, 0, +1, +2
            let offset = idx - activeIndex;
            if (offset > Math.floor(count / 2)) offset -= count;
            if (offset < -Math.floor(count / 2)) offset += count;

            const absOffset = Math.abs(offset);
            const isVisible = absOffset <= 2;

            let zIndex = "z-0";
            let transformStyle = "translate-x-0 scale-75 opacity-0 pointer-events-none";
            let frameStyle = "bg-[#FAF6F0] border-[#E8DFD2]";

            if (offset === 0) {
              zIndex = "z-30";
              transformStyle = "translate-x-0 scale-100 opacity-100";
              frameStyle = "bg-[#FFFFFF] border-[#1F1D1A]/30";
            } else if (offset === -1) {
              zIndex = "z-20";
              transformStyle =
                "-translate-x-[34%] sm:-translate-x-[40%] scale-[0.84] opacity-95";
              frameStyle = "bg-[#FAF6F0] border-[#D9CCBA]";
            } else if (offset === 1) {
              zIndex = "z-20";
              transformStyle =
                "translate-x-[34%] sm:translate-x-[40%] scale-[0.84] opacity-95";
              frameStyle = "bg-[#FAF6F0] border-[#D9CCBA]";
            } else if (offset === -2) {
              zIndex = "z-10";
              transformStyle =
                "-translate-x-[58%] sm:-translate-x-[70%] scale-[0.70] opacity-85 hidden sm:flex";
              frameStyle = "bg-[#F3ECE1] border-[#D9CCBA]";
            } else if (offset === 2) {
              zIndex = "z-10";
              transformStyle =
                "translate-x-[58%] sm:translate-x-[70%] scale-[0.70] opacity-85 hidden sm:flex";
              frameStyle = "bg-[#F3ECE1] border-[#D9CCBA]";
            }

            if (!isVisible) return null;

            return (
              <div
                key={lot.id}
                role="button"
                tabIndex={offset === 0 ? 0 : -1}
                aria-label={
                  offset === 0
                    ? `Xem chi tiết ${lot.code} giá ${lot.priceDisplay}`
                    : `Chọn xem ${lot.code}`
                }
                onClick={() => {
                  if (offset === 0) onSelectLot(lot);
                  else setActiveIndex(idx);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (offset === 0) onSelectLot(lot);
                    else setActiveIndex(idx);
                  }
                }}
                className={`absolute w-[245px] sm:w-[320px] border p-2 sm:p-2.5 flex flex-col transition-all duration-500 ease-out cursor-pointer ${zIndex} ${transformStyle} ${frameStyle}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE8DC] border border-[#E8DFD2]">
                  <Image
                    src={lot.image}
                    alt={`${lot.code} - Bến Cát, Bình Dương`}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 245px, 320px"
                    className="object-cover"
                  />
                </div>

                {/* Classic white caption strip at bottom like reference */}
                <div className="pt-2.5 pb-1 px-1 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-serif text-lg sm:text-xl font-semibold text-[#1F1D1A] leading-tight truncate">
                      {lot.code} • {lot.priceDisplay}
                    </p>
                    <p className="text-xs sm:text-sm text-[#6B655C] truncate">
                      {lot.dimensions} ({lot.areaSqm}m²) • {lot.distanceDisplay}
                    </p>
                  </div>
                  {offset === 0 && (
                    <span className="inline-flex items-center gap-0.5 text-xs sm:text-sm font-medium text-[#8A5A33] shrink-0">
                      <span>Xem sổ</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right arrow */}
        <button
          type="button"
          onClick={goNext}
          aria-label="Lô tiếp theo"
          className="absolute right-0 sm:right-1 z-40 w-10 h-10 sm:w-11 sm:h-11 bg-[#FFFFFF] border border-[#E8DFD2] text-[#1F1D1A] flex items-center justify-center hover:border-[#1F1D1A] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Simple selector bar underneath */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E8DFD2]">
        <div className="flex flex-wrap items-center gap-1.5">
          {lots.map((lot, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={lot.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`min-h-[36px] px-3 text-sm font-medium border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1F1D1A] text-white border-[#1F1D1A]"
                    : "bg-[#FFFFFF] text-[#6B655C] border-[#E8DFD2] hover:border-[#1F1D1A] hover:text-[#1F1D1A]"
                }`}
              >
                {lot.code}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onSelectLot(activeLot)}
          className="text-sm font-medium text-[#8A5A33] underline underline-offset-4 hover:text-[#1F1D1A] cursor-pointer"
        >
          Mở sổ hồng {activeLot.code} →
        </button>
      </div>
    </div>
  );
}
