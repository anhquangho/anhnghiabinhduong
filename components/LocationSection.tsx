import Image from "next/image";
import { MapPin, ExternalLink } from "lucide-react";

export default function LocationSection() {
  const distances = [
    {
      label: "Chợ",
      value: "Chợ 400m",
      note: "Khu Chợ Chánh Lưu, đi bộ hoặc chạy xe 2 phút",
    },
    {
      label: "Trường học",
      value: "Trường 600m",
      note: "Thuận tiện đưa đón con đi học",
    },
    {
      label: "Khu công nghiệp",
      value: "KCN Mỹ Phước 3km",
      note: "Cách TP.HCM ~40km, chạy xe đi làm chưa tới 10 phút",
    },
  ];

  const mapsLink =
    "https://www.google.com/maps/search/?api=1&query=Ch%E1%BB%A3+Ch%C3%A1nh+L%C6%B0u,+B%E1%BA%BFn+C%C3%A1t,+B%C3%ACnh+D%C6%B0%C6%A1ng";

  return (
    <section
      id="vi-tri"
      className="border-b border-[#E8DFD2] bg-[#FFFFFF] py-14 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start" data-reveal>
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#8A5A33] uppercase tracking-wider">
                Vị trí thực tế trên bản đồ Bình Dương
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1D1A] mt-2">
                Bến Cát, Bình Dương (khu Chợ Chánh Lưu)
              </h2>
              <p className="text-base sm:text-lg text-[#6B655C] mt-3">
                Các lô đang giới thiệu thuộc khu vực Chánh Phú Hòa, TP. Bến Cát,
                Bình Dương — gần trục KCN Mỹ Phước, từ TP.HCM đi theo
                Quốc lộ 13 rất dễ tìm.
              </p>
            </div>

            <div className="border border-[#E8DFD2] bg-[#FAF6F0] divide-y divide-[#E8DFD2]">
              {distances.map((item) => (
                <div key={item.value} className="p-4 sm:p-5">
                  <p className="font-serif text-2xl font-semibold text-[#1F1D1A]">
                    {item.value}
                  </p>
                  <p className="text-base text-[#6B655C] mt-1">{item.note}</p>
                </div>
              ))}
            </div>

            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[50px] px-6 bg-[#FFFFFF] text-[#1F1D1A] border border-[#1F1D1A] text-base font-medium hover:bg-[#FAF6F0]"
            >
              <MapPin className="w-4 h-4" />
              <span>Mở chỉ đường Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="border border-[#E8DFD2] bg-[#FAF6F0] p-2">
              <div className="aspect-[4/3] sm:aspect-[16/10] w-full bg-[#EFE8DC]">
                <iframe
                  title="Bản đồ khu vực Chợ Chánh Lưu, Bến Cát, Bình Dương"
                  src="https://maps.google.com/maps?q=Ch%E1%BB%A3+Ch%C3%A1nh+L%C6%B0u,%20B%E1%BA%BFn+C%C3%A1t,%20B%C3%ACnh+D%C6%B0%C6%A1ng&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="px-2 pt-2.5 pb-1 text-sm text-[#6B655C]">
                Khu vực Chợ Chánh Lưu, Chánh Phú Hòa, Bến Cát, Bình Dương
              </p>
            </div>

            <div className="border border-[#E8DFD2] bg-[#FAF6F0] p-2 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-5 relative aspect-[4/3] overflow-hidden bg-[#EFE8DC]">
                <Image
                  src="/images/cho-chanh-luu-real.png"
                  alt="Ảnh thực tế Chợ Chánh Lưu, Bến Cát, Bình Dương"
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>
              <div className="sm:col-span-7 px-2 pb-2 sm:py-2 space-y-1">
                <p className="text-sm font-medium text-[#8A5A33]">
                  Điểm hẹn xem đất dễ tìm nhất
                </p>
                <p className="font-serif text-xl font-semibold text-[#1F1D1A]">
                  Cổng Chợ Chánh Lưu, Bến Cát
                </p>
                <p className="text-sm sm:text-base text-[#6B655C]">
                  Anh chị ở xa chạy Google Maps tới thẳng Chợ Chánh Lưu rồi gọi
                  anh Nghĩa ra đón vào tận lô.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
