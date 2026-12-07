import { Phone, MessageCircle, MapPin } from "lucide-react";
import { SELLER_INFO } from "@/lib/lots";

export default function Footer() {
  return (
    <footer className="bg-[#1F1D1A] text-white py-12 sm:py-16 pb-24 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="md:col-span-5 space-y-3">
            <p className="font-serif text-2xl font-semibold">
              {SELLER_INFO.brand}
            </p>
            <p className="text-base text-white/80 leading-relaxed">
              Chia sẻ thông tin bất động sản tại Bình Dương và hỗ trợ khách đi xem thực tế.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 text-base">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-wider text-white/60">
                Liên hệ trực tiếp
              </p>
              <a
                href={SELLER_INFO.phoneHref}
                className="flex items-center gap-2.5 text-lg font-medium text-white hover:underline"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Điện thoại: {SELLER_INFO.phoneDisplay}</span>
              </a>
              <a
                href={SELLER_INFO.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-lg font-medium text-white hover:underline"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Zalo: {SELLER_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="space-y-3">
              <p className="text-sm uppercase tracking-wider text-white/60">
                Địa chỉ hẹn xem đất
              </p>
              <p className="flex items-start gap-2.5 text-base text-white/90">
                <MapPin className="w-4 h-4 shrink-0 mt-1" />
                <span>{SELLER_INFO.address}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-white/65">
          <p>{SELLER_INFO.subBrand}</p>
          <p>Xem đất thực tế, coi sổ hồng riêng trước khi đặt cọc.</p>
        </div>
      </div>
    </footer>
  );
}
