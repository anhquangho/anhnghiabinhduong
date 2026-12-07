"use client";

import Image from "next/image";
import { useState, useMemo } from "react";
import {
  LOTS,
  LotItem,
  PriceFilter,
  DistanceFilter,
  PRICE_FILTER_OPTIONS,
  DISTANCE_FILTER_OPTIONS,
} from "@/lib/lots";

interface LotsSectionProps {
  onViewLot: (lot: LotItem) => void;
  onCalculateLot: (priceMillion: number) => void;
}

export default function LotsSection({
  onViewLot,
  onCalculateLot,
}: LotsSectionProps) {
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [distanceFilter, setDistanceFilter] = useState<DistanceFilter>("all");

  const filteredLots = useMemo(() => {
    return LOTS.filter((lot) => {
      let matchPrice = true;
      if (priceFilter === "under-650") matchPrice = lot.priceMillion < 650;
      else if (priceFilter === "650-800")
        matchPrice = lot.priceMillion >= 650 && lot.priceMillion <= 800;
      else if (priceFilter === "800-950")
        matchPrice = lot.priceMillion > 800 && lot.priceMillion <= 950;

      let matchDistance = true;
      if (distanceFilter === "under-700")
        matchDistance = lot.distanceMeters <= 700;
      else if (distanceFilter === "700-1000")
        matchDistance = lot.distanceMeters > 700 && lot.distanceMeters <= 1000;
      else if (distanceFilter === "over-1000")
        matchDistance = lot.distanceMeters > 1000;

      return matchPrice && matchDistance;
    });
  }, [priceFilter, distanceFilter]);

  return (
    <section
      id="danh-sach-lo"
      className="border-b border-[#E8DFD2] bg-[#FAF6F0] py-14 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E8DFD2]" data-reveal>
          <div>
            <p className="text-sm font-medium text-[#8A5A33] uppercase tracking-wider">
              Các lô đang giới thiệu tại Bình Dương
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1D1A] mt-2">
              6 lô đang bán chạy nhất
            </h2>
          </div>
          <p className="text-base text-[#6B655C]">
            Đang hiển thị {filteredLots.length} / {LOTS.length} lô
          </p>
        </div>

        {/* Filter bar */}
        <div className="py-6 space-y-4 border-b border-[#E8DFD2]">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-medium text-[#1F1D1A] mr-2">
                Giá:
              </span>
              {PRICE_FILTER_OPTIONS.map((opt) => {
                const active = priceFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setPriceFilter(opt.value)}
                    className={`min-h-[44px] px-4 text-base border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#1F1D1A] text-white border-[#1F1D1A]"
                        : "bg-[#FFFFFF] text-[#1F1D1A] border-[#E8DFD2] hover:border-[#1F1D1A]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-medium text-[#1F1D1A] mr-2">
                Cách chợ:
              </span>
              {DISTANCE_FILTER_OPTIONS.map((opt) => {
                const active = distanceFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setDistanceFilter(opt.value)}
                    className={`min-h-[44px] px-4 text-base border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#1F1D1A] text-white border-[#1F1D1A]"
                        : "bg-[#FFFFFF] text-[#1F1D1A] border-[#E8DFD2] hover:border-[#1F1D1A]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Lot cards */}
        {filteredLots.length === 0 ? (
          <div className="py-12 text-center bg-[#FFFFFF] border border-[#E8DFD2] mt-8 px-4">
            <p className="text-lg text-[#1F1D1A] font-medium">
              Chưa có lô nào khớp đúng cả hai mức lọc này.
            </p>
            <p className="text-base text-[#6B655C] mt-1">
              Anh chị bấm xem lại tất cả 6 lô đang mở bán bên dưới nhé.
            </p>
            <button
              type="button"
              onClick={() => {
                setPriceFilter("all");
                setDistanceFilter("all");
              }}
              className="mt-5 min-h-[48px] px-6 bg-[#1F1D1A] text-white text-base font-medium cursor-pointer"
            >
              Xem tất cả 6 lô
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
            {filteredLots.map((lot) => (
              <article
                key={lot.id}
                data-reveal
                className="listing-card bg-[#FFFFFF] border border-[#E8DFD2] flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E8DFD2] bg-[#F3ECE1]">
                    <Image
                      src={lot.image}
                      alt={`${lot.code} - ${lot.dimensions} ${lot.distanceDisplay}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={`object-cover ${
                        lot.sold ? "opacity-65 grayscale-[40%]" : ""
                      }`}
                    />
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-[#1F1D1A]">
                        {lot.code}
                      </h3>
                      {lot.sold ? (
                        <span className="px-3 py-1 bg-[#E8DFD2] text-[#6B655C] text-sm font-medium">
                          Đã bán
                        </span>
                      ) : lot.isFullResidential ? (
                        <span className="text-sm font-medium text-[#8A5A33]">
                          Thổ cư 100%
                        </span>
                      ) : (
                        <span className="text-sm text-[#6B655C]">
                          {lot.legalNote}
                        </span>
                      )}
                    </div>

                    {/* Price in large serif, NOT in colored tags */}
                    <p
                      className={`font-serif text-3xl sm:text-4xl font-semibold mt-2 ${
                        lot.sold ? "text-[#6B655C] line-through" : "text-[#1F1D1A]"
                      }`}
                    >
                      {lot.priceDisplay}
                    </p>

                    {/* Specs separated by thin lines */}
                    <dl className="mt-5 border-t border-[#E8DFD2] divide-y divide-[#E8DFD2] text-base">
                      <div className="py-2.5 flex justify-between gap-2">
                        <dt className="text-[#6B655C]">Diện tích</dt>
                        <dd className="font-medium text-[#1F1D1A]">
                          {lot.dimensions} ({lot.areaSqm}m²)
                        </dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-2">
                        <dt className="text-[#6B655C]">Cách chợ</dt>
                        <dd className="font-medium text-[#1F1D1A]">
                          {lot.distanceDisplay}
                        </dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-2">
                        <dt className="text-[#6B655C]">Đường</dt>
                        <dd className="font-medium text-[#1F1D1A]">
                          {lot.roadWidth}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* 2 large buttons */}
                <div className="px-5 sm:px-6 pb-6 pt-1 grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    disabled={lot.sold}
                    onClick={() => onViewLot(lot)}
                    className={`w-full min-h-[48px] px-4 text-base font-medium transition-opacity ${
                      lot.sold
                        ? "bg-[#E8DFD2] text-[#6B655C] cursor-not-allowed"
                        : "bg-[#1F1D1A] text-white hover:opacity-90 cursor-pointer"
                    }`}
                  >
                    {lot.sold ? "Đã bán" : "Xem sổ + Vị trí"}
                  </button>

                  <button
                    type="button"
                    disabled={lot.sold}
                    onClick={() => onCalculateLot(lot.priceMillion)}
                    className={`w-full min-h-[48px] px-4 text-base font-medium border transition-colors ${
                      lot.sold
                        ? "bg-[#FAF6F0] text-[#6B655C] border-[#E8DFD2] cursor-not-allowed"
                        : "bg-[#FFFFFF] text-[#1F1D1A] border-[#1F1D1A] hover:bg-[#FAF6F0] cursor-pointer"
                    }`}
                  >
                    Tính trả góp
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
