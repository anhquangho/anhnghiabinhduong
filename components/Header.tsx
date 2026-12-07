"use client";

import { SELLER_INFO } from "@/lib/lots";

interface HeaderProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { href: "#danh-sach-lo", label: "Xem đất" },
  { href: "#tinh-tra-gop", label: "Tính trả góp" },
  { href: "#ve-anh-nghia", label: "Về anh Nghĩa" },
  { href: "#vi-tri", label: "Vị trí" },
];

export default function Header({ onOpenContact }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF6F0] border-b border-[#E8DFD2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <a
              href="#"
              className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-[#1F1D1A] hover:opacity-85"
            >
              {SELLER_INFO.brand}
            </a>
            <p className="text-sm text-[#6B655C]">{SELLER_INFO.subBrand}</p>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="lg:hidden min-h-[44px] px-4 bg-[#1F1D1A] text-white text-sm font-medium shrink-0 cursor-pointer"
          >
            Liên hệ
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-3 lg:gap-7">
          <nav
            aria-label="Điều hướng chính"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t lg:border-t-0 border-[#E8DFD2] pt-2.5 lg:pt-0"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-base font-medium text-[#1F1D1A] hover:text-[#8A5A33] transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenContact}
            className="hidden lg:inline-flex items-center justify-center min-h-[46px] px-5 bg-[#1F1D1A] text-white text-base font-medium hover:opacity-90 transition-opacity cursor-pointer shrink-0"
          >
            Liên hệ anh Nghĩa
          </button>
        </div>
      </div>
    </header>
  );
}
