import type { Metadata } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anh Nghĩa Bình Dương | Tư vấn và giới thiệu bất động sản",
  description:
    "Theo dõi thông tin bất động sản tại Bình Dương cùng anh Nghĩa. Xem các lô đang giới thiệu, tìm hiểu vị trí, tính khoản góp dự kiến và liên hệ trực tiếp. Hiện website tập trung các lô tại Chánh Lưu, Bến Cát.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${playfairDisplay.variable}`}
    >
      <body className="min-h-screen bg-[#FAF6F0] text-[#1F1D1A] antialiased">
        {children}
      </body>
    </html>
  );
}
