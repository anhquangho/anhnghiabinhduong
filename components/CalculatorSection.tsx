"use client";

import { useState } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { LOTS, SELLER_INFO } from "@/lib/lots";

interface CalculatorSectionProps {
  selectedPrice: number;
  onChangePrice: (price: number) => void;
}

function formatViNumber(value: number): string {
  return value.toFixed(1).replace(".", ",");
}

export default function CalculatorSection({
  selectedPrice,
  onChangePrice,
}: CalculatorSectionProps) {
  const [salary, setSalary] = useState<number>(11);
  const [downPayment, setDownPayment] = useState<number>(150);

  const availableLots = LOTS.filter((l) => !l.sold);
  const loanTermMonths = 120;
  const annualInterestRate = 0.08;
  const maxLoanAmount = selectedPrice * 0.8;
  const loanAmount = Math.min(
    Math.max(0, selectedPrice - downPayment),
    maxLoanAmount
  );
  const requiredCash = selectedPrice - loanAmount;
  const cashShortfall = Math.max(0, requiredCash - downPayment);
  const bankSupportPercent = Math.round((loanAmount / selectedPrice) * 100);
  const monthlyInterestRate = annualInterestRate / 12;
  const monthlyPayment =
    loanAmount === 0
      ? 0
      : (loanAmount * monthlyInterestRate) /
        (1 - Math.pow(1 + monthlyInterestRate, -loanTermMonths));
  const remainingIncome = salary - monthlyPayment;

  return (
    <section
      id="tinh-tra-gop"
      className="border-b border-[#E8DFD2] bg-[#FAF6F0] py-14 sm:py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl pb-8" data-reveal>
          <p className="text-sm font-medium text-[#8A5A33] uppercase tracking-wider">
            Tính nhẩm trước khi đi xem đất
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1D1A] mt-2">
            Lương 10-12tr có mua được không?
          </h2>
          <p className="text-base sm:text-lg text-[#6B655C] mt-3">
            Anh chị kéo thử hai thanh dưới đây theo đúng thu nhập và tiền mặt
            đang có sẵn để xem mỗi tháng góp khoảng bao nhiêu.
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E8DFD2] p-6 sm:p-10" data-reveal>
          {/* Quick lot price selector */}
          <div className="pb-6 border-b border-[#E8DFD2]">
            <p className="text-base font-medium text-[#1F1D1A] mb-3">
              Chọn lô muốn tính thử (đang chọn lô {selectedPrice}tr):
            </p>
            <div className="flex flex-wrap gap-2">
              {availableLots.map((lot) => {
                const isSelected = selectedPrice === lot.priceMillion;
                return (
                  <button
                    key={lot.id}
                    type="button"
                    onClick={() => onChangePrice(lot.priceMillion)}
                    className={`min-h-[44px] px-4 text-base border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#1F1D1A] text-white border-[#1F1D1A]"
                        : "bg-[#FAF6F0] text-[#1F1D1A] border-[#E8DFD2] hover:border-[#1F1D1A]"
                    }`}
                  >
                    {lot.code} ({lot.priceDisplay})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
            {/* Sliders */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-3">
                  <label
                    htmlFor="salary-slider"
                    className="text-base sm:text-lg font-medium text-[#1F1D1A]"
                  >
                    Lương hàng tháng
                  </label>
                  <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1D1A]">
                    {formatViNumber(salary).replace(",0", "")}tr
                  </span>
                </div>
                <input
                  id="salary-slider"
                  type="range"
                  min={8}
                  max={15}
                  step={0.5}
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value))}
                  className="earth-slider"
                />
                <div className="flex justify-between text-sm text-[#6B655C] mt-2">
                  <span>8tr / tháng</span>
                  <span>11 - 12tr</span>
                  <span>15tr / tháng</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2 mb-3">
                  <label
                    htmlFor="down-slider"
                    className="text-base sm:text-lg font-medium text-[#1F1D1A]"
                  >
                    Trả trước
                  </label>
                  <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1D1A]">
                    {downPayment}tr
                  </span>
                </div>
                <input
                  id="down-slider"
                  type="range"
                  min={100}
                  max={300}
                  step={10}
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="earth-slider"
                />
                <div className="flex justify-between text-sm text-[#6B655C] mt-2">
                  <span>100tr (sang tên)</span>
                  <span>200tr</span>
                  <span>300tr</span>
                </div>
              </div>
            </div>

            {/* Result Panel */}
            <div className="lg:col-span-6 bg-[#FAF6F0] border border-[#E8DFD2] p-6 space-y-4">
              <p className="text-sm font-medium text-[#8A5A33] uppercase tracking-wider">
                Kết quả tính thử (8%/năm, vay 120 tháng)
              </p>

              <div className="border-b border-[#E8DFD2] pb-4">
                <p className="text-base text-[#6B655C]">Mỗi tháng góp khoảng</p>
                <p className="font-serif text-4xl sm:text-5xl font-semibold text-[#1F1D1A] mt-1">
                  {formatViNumber(monthlyPayment)}tr
                  <span className="text-xl font-normal text-[#6B655C]">
                    /tháng
                  </span>
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#1F1D1A] leading-relaxed">
                Lô <span className="font-semibold">{selectedPrice}tr</span>, bạn
                chọn chuẩn bị <span className="font-semibold">{downPayment}tr</span>.
                Theo giả định ngân hàng tài trợ tối đa 80%, số tiền vay khoảng{" "}
                <span className="font-semibold">{loanAmount}tr</span> ({" "}
                <span className="font-semibold">{bankSupportPercent}%</span>),
                với số tiền vốn tự có cần có khoảng{" "}
                <span className="font-semibold">{requiredCash}tr</span>. Góp khoảng{" "}
                <span className="font-semibold">
                  {formatViNumber(monthlyPayment)}tr/tháng
                </span>
                .
              </p>

              {cashShortfall > 0 && (
                <p className="border border-[#D9B982] bg-[#FFF9ED] p-3 text-sm text-[#6B4B22]">
                  Mức tiền bạn chọn còn thiếu {cashShortfall}tr so với vốn tự có cần có theo giả định vay tối đa 80%.
                </p>
              )}

              <p className="text-base text-[#6B655C]">
                {remainingIncome >= 4.5 ? (
                  <>
                    Với lương{" "}
                    <span className="text-[#1F1D1A] font-medium">
                      {formatViNumber(salary).replace(",0", "")}tr/tháng
                    </span>
                    , sau khi trả góp anh chị vẫn còn khoảng{" "}
                    <span className="text-[#1F1D1A] font-medium">
                      {formatViNumber(remainingIncome)}tr/tháng
                    </span>{" "}
                    còn lại trước các chi phí sinh hoạt khác.
                  </>
                ) : (
                  <>
                    Mức góp này hơi sát với lương{" "}
                    {formatViNumber(salary).replace(",0", "")}tr. Anh chị có thể
                    kéo thêm tiền trả trước hoặc xem{" "}
                    <span className="text-[#1F1D1A] font-medium">
                      Lô 08 (620tr)
                    </span>{" "}
                    cho nhẹ tiền hàng tháng.
                  </>
                )}
              </p>

              <p className="text-sm text-[#6B655C] border-t border-[#E8DFD2] pt-3">
                Mức tính dùng lãi suất giả định 8%/năm, trả góp đều trong 120 tháng.
                Chưa gồm phí, bảo hiểm hoặc thay đổi lãi suất; tỷ lệ vay và số tiền
                được duyệt thực tế phụ thuộc vào hồ sơ và ngân hàng.
              </p>
            </div>
          </div>

          {/* Action */}
          <div className="mt-8 pt-6 border-t border-[#E8DFD2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-base text-[#6B655C]">
              Muốn biết chính xác ngân hàng duyệt được bao nhiêu với bảng lương
              của mình?
            </p>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={SELLER_INFO.phoneHref}
                className="flex items-center justify-center gap-2 min-h-[50px] px-6 bg-[#1F1D1A] text-white text-base font-medium hover:opacity-90"
              >
                <Phone className="w-4 h-4" />
                <span>Gọi anh Nghĩa tính giúp</span>
              </a>
              <a
                href={SELLER_INFO.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 min-h-[50px] px-6 bg-[#FFFFFF] text-[#1F1D1A] border border-[#1F1D1A] text-base font-medium hover:bg-[#FAF6F0]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hỏi qua Zalo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
