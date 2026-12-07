"use client";

import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { LOTS, LotItem, SELLER_INFO } from "@/lib/lots";
import HeroCoverflowSlider from "@/components/HeroCoverflowSlider";

interface HeroProps {
  onSelectLot: (lot: LotItem) => void;
}

export default function Hero({ onSelectLot }: HeroProps) {
  const sliderLots = LOTS.filter((l) => !l.sold);

  return (
    <section className="border-b border-[#E8DFD2] bg-[#FAF6F0] overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* LEFT SIDE: Top = Slogan & Headline, Bottom = Stepped Coverflow Slider */}
          <div className="md:col-span-7 space-y-7">
            {/* Top: Slogan & Headline */}
            <div className="space-y-4" data-reveal>
              <p className="text-sm sm:text-base font-medium text-[#8A5A33]">
                ANH NGHĨA BÌNH DƯƠNG · Tư vấn bất động sản địa phương
              </p>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1F1D1A] leading-[1.16] tracking-tight">
                Tìm đất Bình Dương, chọn lô phù hợp với mình.
              </h1>

              <p className="text-base sm:text-lg text-[#6B655C] leading-relaxed max-w-2xl">
                Anh Nghĩa chia sẻ thông tin rõ ràng, hỗ trợ anh chị tìm hiểu vị trí,
                xem đất thực tế và tính khoản góp dự kiến. Hiện website đang giới thiệu
                các lô tại Chánh Lưu, Bến Cát.
              </p>

              {/* 3 quick facts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-[#E8DFD2] divide-y sm:divide-y-0 sm:divide-x divide-[#E8DFD2]">
                <div className="py-2.5 sm:py-3 sm:pr-4">
                  <p className="text-sm sm:text-base font-medium text-[#1F1D1A]">
                    Đang có lô tại Chánh Lưu
                  </p>
                </div>
                <div className="py-2.5 sm:py-3 sm:px-4">
                  <p className="text-sm sm:text-base font-medium text-[#1F1D1A]">
                    Thông tin theo từng lô
                  </p>
                </div>
                <div className="py-2.5 sm:py-3 sm:pl-4">
                  <p className="text-sm sm:text-base font-medium text-[#1F1D1A]">
                    Hỗ trợ tính khoản góp
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-1" data-reveal>
              <HeroCoverflowSlider lots={sliderLots} onSelectLot={onSelectLot} />
            </div>
          </div>

          {/* RIGHT SIDE (all the way right): Anh Nghia Representative Card */}
          <aside className="md:col-span-5" data-reveal="right">
            <div className="space-y-3 sm:space-y-4">
              <div className="brand-portrait-stage relative h-[500px] w-full sm:h-[520px] md:h-[500px] lg:h-[540px]">
                <div
                  aria-hidden="true"
                  className="absolute bottom-5 left-1/2 h-[78%] w-[78%] -translate-x-1/2 rounded-[50%] bg-[#EDE1D1]/80 blur-2xl"
                />
                <Image
                  src="/images/anh-nghia-brand.png"
                  alt="Anh Nghĩa, đại diện thương hiệu Anh Nghĩa Bình Dương"
                  width={1122}
                  height={1402}
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 360px"
                  className="absolute bottom-0 left-1/2 z-10 h-auto max-h-full w-[125%] max-w-none -translate-x-1/2 object-contain object-bottom lg:w-[120%]"
                />
              </div>

              <div className="brand-card space-y-1.5 border border-[#E8DFD2] bg-[#FFFFFF] p-4 shadow-sm sm:p-5">
                <p className="inline-flex items-center gap-2 border border-[#E8DFD2] bg-[#FAF6F0] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8A5A33] sm:text-[11px]">
                  Tư vấn trực tiếp • Đồng hành xem đất
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1D1A]">
                  Anh Nghĩa
                </h2>
                <p className="text-sm sm:text-base text-[#6B655C] leading-relaxed">
                  “Tui ở Bến Cát. Anh chị muốn tìm hiểu khu nào ở Bình Dương,
                  cứ alo, tui trao đổi thông tin và dẫn đi xem thực tế.”
                </p>
              <div className="space-y-2.5 pt-2 border-t border-[#E8DFD2]">
                <a
                  href={SELLER_INFO.phoneHref}
                  className="flex items-center justify-center gap-2.5 w-full min-h-[50px] px-4 bg-[#1F1D1A] text-white text-base font-medium hover:opacity-90 transition-opacity"
                >
                  <Phone className="w-4 h-4" />
                  <span>Gọi anh Nghĩa: {SELLER_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={SELLER_INFO.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full min-h-[50px] px-4 bg-[#FFFFFF] text-[#1F1D1A] border border-[#1F1D1A] text-base font-medium hover:bg-[#FAF6F0] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Nhắn Zalo trực tiếp</span>
                </a>
              </div>

              <div className="pt-1 flex items-center justify-between text-sm text-[#8A5A33]">
                <a
                  href="#danh-sach-lo"
                  className="underline underline-offset-4 hover:text-[#1F1D1A]"
                >
                  Xem tất cả 6 lô ↓
                </a>
                <a
                  href="#tinh-tra-gop"
                  className="underline underline-offset-4 hover:text-[#1F1D1A]"
                >
                  Tính trả góp ↓
                </a>
              </div>
            </div>
            </div>
          </aside>

        </div>
      </div>
    </section>
  );
}
