"use client";

import { Phone, MessageCircle, X } from "lucide-react";
import { SELLER_INFO } from "@/lib/lots";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  contextNote?: string;
}

export default function ContactModal({
  isOpen,
  onClose,
  contextNote,
}: ContactModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1F1D1A]/50 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-[#FFFFFF] border border-[#E8DFD2] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E8DFD2]">
          <div>
            <p className="text-sm text-[#8A5A33] font-medium">
              Liên hệ trực tiếp chính chủ
            </p>
            <h3
              id="contact-modal-title"
              className="font-serif text-2xl font-semibold text-[#1F1D1A] mt-1"
            >
              Gặp anh Nghĩa
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center border border-[#E8DFD2] text-[#1F1D1A] hover:bg-[#FAF6F0] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-5 space-y-4">
          {contextNote && (
            <div className="bg-[#FAF6F0] border border-[#E8DFD2] px-4 py-3 text-base text-[#1F1D1A]">
              {contextNote}
            </div>
          )}

          <p className="text-base text-[#6B655C]">
            Hiện anh Nghĩa đang hỗ trợ khách tìm hiểu các lô tại Chánh Lưu, Bến Cát.
            Anh chị có thể gọi hoặc nhắn Zalo để trao đổi khu vực và hẹn lịch xem đất.
          </p>

          <div className="space-y-3 pt-2">
            <a
              href={SELLER_INFO.phoneHref}
              className="flex items-center justify-center gap-3 w-full min-h-[54px] px-5 bg-[#1F1D1A] text-white text-lg font-medium hover:opacity-90 transition-opacity"
            >
              <Phone className="w-5 h-5" />
              <span>Gọi ngay: {SELLER_INFO.phoneDisplay}</span>
            </a>

            <a
              href={SELLER_INFO.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full min-h-[54px] px-5 bg-[#FFFFFF] text-[#1F1D1A] border border-[#1F1D1A] text-lg font-medium hover:bg-[#FAF6F0] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Nhắn Zalo anh Nghĩa</span>
            </a>
          </div>

          <p className="text-sm text-[#6B655C] pt-2 border-t border-[#E8DFD2]">
            Địa chỉ hẹn xem đất: {SELLER_INFO.address}
          </p>
        </div>
      </div>
    </div>
  );
}
