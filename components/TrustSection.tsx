export default function TrustSection() {
  const pillars = [
    {
      num: "01",
      title: "Xem hồ sơ và đối chiếu thông tin từng lô",
      detail:
        "Anh chị có thể xem giấy tờ và đối chiếu thông tin trước khi quyết định. Tình trạng pháp lý cần xác nhận theo hồ sơ thực tế của từng lô.",
    },
    {
      num: "02",
      title: "Đi xem thực tế tại khu vực đang quan tâm",
      detail:
        "Anh Nghĩa hỗ trợ hẹn lịch xem các lô đang giới thiệu ở Bình Dương. Vị trí và lộ trình được trao đổi rõ trước khi đi.",
    },
    {
      num: "03",
      title: "Tính thử khoản góp để tham khảo",
      detail:
        "Website giúp ước tính theo một số giả định. Lãi suất, phí, hạn mức vay và kết quả duyệt phụ thuộc ngân hàng cùng hồ sơ thực tế.",
    },
  ];

  return (
    <section id="trust" className="border-b border-[#E8DFD2] bg-[#FFFFFF] py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pb-8 border-b border-[#E8DFD2]" data-reveal>
          <p className="text-sm font-medium text-[#8A5A33] uppercase tracking-wider">
            Thông tin rõ ràng trước khi quyết định
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1D1A] mt-2">
            3 nguyên tắc tìm hiểu đất cùng Anh Nghĩa Bình Dương
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E8DFD2] pt-2" data-reveal>
          {pillars.map((item) => (
            <div
              key={item.num}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3"
            >
              <p className="font-serif text-3xl font-semibold text-[#8A5A33]">
                {item.num}
              </p>
              <h3 className="text-xl font-semibold text-[#1F1D1A] leading-snug">
                {item.title}
              </h3>
              <p className="text-base text-[#6B655C] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
