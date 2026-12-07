import { Phone, MessageCircle } from "lucide-react";
import { SELLER_INFO } from "@/lib/lots";

export default function MobileStickyBar() {
  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFFFFF] border-t border-[#E8DFD2] px-3 py-2.5 grid grid-cols-2 gap-2.5">
      <a
        href={SELLER_INFO.phoneHref}
        className="flex items-center justify-center gap-2 min-h-[48px] bg-[#1F1D1A] text-white text-base font-medium"
      >
        <Phone className="w-4 h-4" />
        <span>Gọi anh Nghĩa</span>
      </a>
      <a
        href={SELLER_INFO.zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 min-h-[48px] bg-[#FFFFFF] text-[#1F1D1A] border border-[#1F1D1A] text-base font-medium"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Nhắn Zalo</span>
      </a>
    </div>
  );
}
