import Image from "next/image";
import { Phone, MessageCircle, Check } from "lucide-react";
import { SELLER_INFO } from "@/lib/lots";

export default function SellerSection() {
  return (
    <section
      id="ve-anh-nghia"
      className="border-b border-[#E8DFD2] bg-[#FAF6F0] py-14 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center" data-reveal>
          <div className="lg:col-span-5">
            <div className="bg-[#FFFFFF] border border-[#E8DFD2] p-2.5">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F3ECE1]">
                <Image
                  src="/images/cho-chanh-luu.jpg"
                  alt="Khu vực Chánh Lưu, Bến Cát, nơi Anh Nghĩa đang giới thiệu các lô đất"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <p className="pt-3 pb-1 px-1 text-sm text-[#6B655C]">
                Anh Nghĩa sống và làm việc tại Bình Dương, hiện hỗ trợ khách tìm hiểu
                các lô đang giới thiệu ở Chánh Lưu, Bến Cát.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#8A5A33] uppercase tracking-wider">
                Tư vấn trực tiếp từ người địa phương
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1D1A] mt-2">
                Anh Nghĩa — Đồng hành tìm đất tại Bình Dương
              </h2>
            </div>

            <blockquote className="bg-[#FFFFFF] border-l-2 border-[#8A5A33] border-y border-r border-y-[#E8DFD2] border-r-[#E8DFD2] p-5 sm:p-6">
              <p className="font-serif text-xl sm:text-2xl text-[#1F1D1A] leading-relaxed">
                “Tui ở Bến Cát. Anh chị muốn tìm hiểu đất ở Bình Dương thì cứ gọi,
                tui trao đổi rõ rồi hẹn đi xem thực tế.”
              </p>
            </blockquote>

            <ul className="space-y-3 text-base sm:text-lg text-[#1F1D1A]">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#8A5A33] shrink-0 mt-1" />
                <span>Đang giới thiệu các lô tại Chánh Lưu, Bến Cát</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#8A5A33] shrink-0 mt-1" />
                <span>Trả lời inbox, Zalo trực tiếp</span>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={SELLER_INFO.phoneHref}
                className="flex items-center justify-center gap-3 min-h-[52px] px-7 bg-[#1F1D1A] text-white text-lg font-medium hover:opacity-90"
              >
                <Phone className="w-5 h-5" />
                <span>Gọi anh Nghĩa: {SELLER_INFO.phoneDisplay}</span>
              </a>

              <a
                href={SELLER_INFO.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 min-h-[52px] px-7 bg-[#FFFFFF] text-[#1F1D1A] border border-[#1F1D1A] text-lg font-medium hover:bg-[#F3ECE1]"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Nhắn Zalo trực tiếp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
