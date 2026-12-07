"use client";

import Image from "next/image";
import { Phone, MessageCircle, X, MapPin, FileText } from "lucide-react";
import { LotItem, SELLER_INFO } from "@/lib/lots";

interface LotDetailModalProps {
  lot: LotItem | null;
  onClose: () => void;
  onSelectForCalculator: (priceMillion: number) => void;
}

export default function LotDetailModal({
  lot,
  onClose,
  onSelectForCalculator,
}: LotDetailModalProps) {
  if (!lot) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1F1D1A]/55 p-0 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lot-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl bg-[#FFFFFF] border border-[#E8DFD2] max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#FFFFFF] border-b border-[#E8DFD2] px-5 sm:px-7 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[#8A5A33] font-medium">
              {lot.legalNote} • {lot.distanceDisplay}
            </p>
            <h3
              id="lot-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1D1A]"
            >
              {lot.code} — {lot.priceDisplay}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết lô"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center border border-[#E8DFD2] text-[#1F1D1A] hover:bg-[#FAF6F0] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          {/* Photo + Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
            <div className="border border-[#E8DFD2] bg-[#FAF6F0]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={lot.image}
                  alt={`${lot.code} quanh Chợ Chánh Lưu`}
                  fill
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="object-cover"
                />
              </div>
              <p className="px-3 py-2 text-sm text-[#6B655C] border-t border-[#E8DFD2]">
                Đường trước đất: {lot.roadWidth}, ô tô vào tận nơi
              </p>
            </div>

            <div className="border border-[#E8DFD2] divide-y divide-[#E8DFD2]">
              <div className="px-4 py-3 flex justify-between gap-2 text-base">
                <span className="text-[#6B655C]">Diện tích</span>
                <span className="font-medium text-[#1F1D1A]">
                  {lot.dimensions} ({lot.areaSqm}m²)
                </span>
              </div>
              <div className="px-4 py-3 flex justify-between gap-2 text-base">
                <span className="text-[#6B655C]">Pháp lý</span>
                <span className="font-medium text-[#1F1D1A]">
                  {lot.legalNote}
                </span>
              </div>
              <div className="px-4 py-3 flex justify-between gap-2 text-base">
                <span className="text-[#6B655C]">Vị trí</span>
                <span className="font-medium text-[#1F1D1A]">
                  {lot.distanceDisplay}
                </span>
              </div>
              <div className="px-4 py-3 flex justify-between gap-2 text-base">
                <span className="text-[#6B655C]">Hướng đất</span>
                <span className="font-medium text-[#1F1D1A]">
                  {lot.direction}
                </span>
              </div>
            </div>
          </div>

          {/* Pink Land Certificate Summary (Sổ hồng) */}
          <div className="bg-[#FAF6F0] border border-[#E8DFD2] p-5 space-y-4">
            <div className="flex items-center gap-2 text-[#8A5A33]">
              <FileText className="w-5 h-5" />
              <h4 className="font-serif text-xl font-semibold text-[#1F1D1A]">
                Trích lục Sổ hồng riêng ({lot.code})
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              {/* Cadastral certificate excerpt box */}
              <div className="bg-[#FFFFFF] border border-[#E8DFD2] p-4 space-y-2 text-sm sm:text-base">
                <p className="font-medium text-[#1F1D1A] border-b border-[#E8DFD2] pb-2">
                  Giấy chứng nhận quyền sử dụng đất
                </p>
                <p className="text-[#6B655C]">
                  Số hiệu:{" "}
                  <span className="text-[#1F1D1A] font-medium">
                    {lot.plotNumber} • {lot.mapSheet}
                  </span>
                </p>
                <p className="text-[#6B655C]">
                  Địa chỉ:{" "}
                  <span className="text-[#1F1D1A]">
                    Chánh Phú Hòa, Bến Cát, Bình Dương
                  </span>
                </p>
                <p className="text-[#6B655C]">
                  Diện tích:{" "}
                  <span className="text-[#1F1D1A] font-medium">
                    {lot.areaSqm}m² ({lot.dimensions})
                  </span>
                </p>
                <p className="text-[#6B655C]">
                  Hình thức:{" "}
                  <span className="text-[#1F1D1A]">Sử dụng riêng</span>
                </p>
              </div>

              {/* Clean scaled plot diagram */}
              <div className="bg-[#FFFFFF] border border-[#E8DFD2] p-4 flex flex-col items-center">
                <div className="w-full max-w-[200px] border border-[#1F1D1A] bg-[#FAF6F0] py-5 px-4 text-center">
                  <p className="text-xs uppercase tracking-wider text-[#6B655C]">
                    {lot.plotNumber}
                  </p>
                  <p className="font-serif text-xl font-semibold text-[#1F1D1A] mt-1">
                    {lot.areaSqm}m²
                  </p>
                  <p className="text-sm text-[#6B655C] mt-1">
                    {lot.dimensions} • {lot.legalNote}
                  </p>
                </div>
                <div className="w-full max-w-[200px] border-x border-b border-[#E8DFD2] bg-[#F3ECE1] py-2 text-center text-sm text-[#1F1D1A] font-medium">
                  Mặt tiền {lot.roadWidth} (ô tô vào)
                </div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#6B655C]">
              {lot.neighborhoodNote} Anh Nghĩa giữ sẵn sổ gốc để anh chị kiểm
              tra trực tiếp trước khi đặt cọc.
            </p>
          </div>

          {/* Location summary */}
          <div className="flex items-start gap-3 border-t border-[#E8DFD2] pt-4 text-base text-[#6B655C]">
            <MapPin className="w-5 h-5 text-[#8A5A33] shrink-0 mt-0.5" />
            <p>
              Từ {lot.code} ra Chợ Chánh Lưu chỉ {lot.distanceDisplay.replace("Cách chợ ", "")}, đi KCN Mỹ Phước khoảng 3km. Hẹn gặp ngay cổng Chợ Chánh Lưu để anh Nghĩa dẫn vô tận nơi.
            </p>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <a
              href={SELLER_INFO.phoneHref}
              className="flex items-center justify-center gap-2 min-h-[50px] px-4 bg-[#1F1D1A] text-white text-base font-medium hover:opacity-90"
            >
              <Phone className="w-4 h-4" />
              <span>Gọi anh Nghĩa</span>
            </a>

            <a
              href={SELLER_INFO.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 min-h-[50px] px-4 bg-[#FFFFFF] text-[#1F1D1A] border border-[#1F1D1A] text-base font-medium hover:bg-[#FAF6F0]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Xin ảnh sổ Zalo</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onSelectForCalculator(lot.priceMillion);
                onClose();
              }}
              className="min-h-[50px] px-4 bg-[#FAF6F0] text-[#1F1D1A] border border-[#E8DFD2] text-base font-medium hover:border-[#1F1D1A] cursor-pointer"
            >
              Tính trả góp lô này
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
