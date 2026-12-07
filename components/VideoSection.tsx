"use client";

import Image from "next/image";
import { useState } from "react";
import { Play, X, Phone, MessageCircle } from "lucide-react";
import { SELLER_INFO } from "@/lib/lots";

interface VideoChannel {
  platform: string;
  handle: string;
  duration: string;
  thumbnail: string;
  summary: string;
}

const CHANNELS: VideoChannel[] = [
  {
    platform: "TikTok",
    handle: "Anh Nghĩa Bình Dương",
    duration: "01:45",
    thumbnail: "/images/lot-12.jpg",
    summary:
      "Video quay trực tiếp từ cổng Chợ Chánh Lưu chạy xe vào từng lô đất đường 6m, nói rõ lương 10-12tr trả góp thế nào.",
  },
  {
    platform: "Facebook",
    handle: "Anh Nghĩa Bình Dương",
    duration: "02:10",
    thumbnail: "/images/cho-chanh-luu-real.png",
    summary:
      "Bản đăng Facebook cho anh chị công nhân dễ xem lại và gửi cho người nhà cùng coi trước khi hẹn đi xem đất.",
  },
  {
    platform: "YouTube",
    handle: "Anh Nghĩa Bình Dương",
    duration: "03:05",
    thumbnail: "/images/kcn-my-phuoc.jpg",
    summary:
      "Quay rõ đường từ KCN Mỹ Phước chạy ra Chợ Chánh Lưu, xem sổ hồng và tính thử bài toán trả góp dưới 1 tỷ.",
  },
];

export default function VideoSection() {
  const [activeVideo, setActiveVideo] = useState<VideoChannel | null>(null);

  return (
    <section id="video" className="border-b border-[#E8DFD2] bg-[#FAF6F0] py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl pb-8 border-b border-[#E8DFD2]" data-reveal>
          <p className="text-sm font-medium text-[#8A5A33] uppercase tracking-wider">
            Kênh Anh Nghĩa Bình Dương · video thực tế
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1D1A] mt-2">
            Chia sẻ chuyện tìm đất và cuộc sống tại Bình Dương
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8" data-reveal>
          {CHANNELS.map((item) => (
            <article
              key={item.platform}
              className="bg-[#FFFFFF] border border-[#E8DFD2] flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video overflow-hidden border-b border-[#E8DFD2] bg-[#F3ECE1]">
                  <Image
                    src={item.thumbnail}
                    alt={`${item.platform} - Lương 10-12tr có mua được đất dưới 1 tỷ không?`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setActiveVideo(item)}
                    aria-label={`Xem tóm tắt video trên ${item.platform}`}
                    className="absolute inset-0 bg-[#1F1D1A]/30 flex items-center justify-center hover:bg-[#1F1D1A]/40 transition-colors cursor-pointer"
                  >
                    <span className="w-14 h-14 bg-[#1F1D1A] text-white flex items-center justify-center border border-[#FAF6F0]">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </button>
                  <span className="absolute bottom-2.5 right-2.5 bg-[#1F1D1A] text-white text-xs px-2 py-1">
                    {item.duration}
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-2">
                  <p className="font-serif text-2xl font-semibold text-[#1F1D1A]">
                    {item.platform}
                  </p>
                  <p className="text-sm font-medium text-[#8A5A33]">
                    {item.handle}
                  </p>
                  <p className="text-base text-[#6B655C]">
                    1 video đăng 3 chỗ - Lương 10-12tr có mua được đất dưới 1 tỷ
                    không?
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-6">
                <button
                  type="button"
                  onClick={() => setActiveVideo(item)}
                  className="w-full min-h-[48px] px-4 bg-[#FFFFFF] text-[#1F1D1A] border border-[#1F1D1A] text-base font-medium hover:bg-[#FAF6F0] cursor-pointer"
                >
                  Xem nội dung video ({item.platform})
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Simple Video Walkthrough Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1F1D1A]/55 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full sm:max-w-lg bg-[#FFFFFF] border border-[#E8DFD2] p-6 sm:p-7 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E8DFD2] pb-4">
              <div>
                <p className="text-sm font-medium text-[#8A5A33]">
                  {activeVideo.platform} • {activeVideo.handle}
                </p>
                <h3
                  id="video-modal-title"
                  className="font-serif text-2xl font-semibold text-[#1F1D1A] mt-1"
                >
                  Lương 10-12tr có mua được đất dưới 1 tỷ không?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Đóng"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center border border-[#E8DFD2] text-[#1F1D1A] hover:bg-[#FAF6F0] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video border border-[#E8DFD2] overflow-hidden">
              <Image
                src={activeVideo.thumbnail}
                alt={activeVideo.platform}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                className="object-cover"
              />
            </div>

            <p className="text-base text-[#1F1D1A] leading-relaxed">
              {activeVideo.summary}
            </p>

            <div className="bg-[#FAF6F0] border border-[#E8DFD2] p-4 text-sm sm:text-base text-[#6B655C]">
              Nhắn Zalo anh Nghĩa để anh gửi thẳng clip quay thực tế từng lô đất
              và vị trí ghim trên Google Maps cho mình xem kỹ trước khi đi.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={SELLER_INFO.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 min-h-[50px] px-4 bg-[#1F1D1A] text-white text-base font-medium hover:opacity-90"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Nhận video qua Zalo</span>
              </a>
              <a
                href={SELLER_INFO.phoneHref}
                className="flex items-center justify-center gap-2 min-h-[50px] px-4 bg-[#FFFFFF] text-[#1F1D1A] border border-[#1F1D1A] text-base font-medium hover:bg-[#FAF6F0]"
              >
                <Phone className="w-4 h-4" />
                <span>Gọi {SELLER_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
