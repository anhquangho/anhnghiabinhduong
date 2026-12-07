export interface LotItem {
  id: string;
  code: string;
  dimensions: string;
  areaSqm: number;
  priceMillion: number;
  priceDisplay: string;
  distanceMeters: number;
  distanceDisplay: string;
  roadWidth: string;
  legalNote: string;
  isFullResidential?: boolean;
  sold?: boolean;
  image: string;
  plotNumber: string;
  mapSheet: string;
  direction: string;
  neighborhoodNote: string;
  isNewest?: boolean;
  deckTag?: string;
}

export const SELLER_INFO = {
  brand: "ANH NGHĨA BÌNH DƯƠNG",
  subBrand: "Tư vấn bất động sản tại Bình Dương · Lô đang giới thiệu ở Chánh Lưu, Bến Cát",
  name: "Anh Nghĩa",
  phoneDisplay: "0908 612 345",
  phoneHref: "tel:0908612345",
  zaloHref: "https://zalo.me/0908612345",
  address: "Khu Chợ Chánh Lưu, Bến Cát, Bình Dương",
};

export const LOTS: LotItem[] = [
  {
    id: "lo-12",
    code: "Lô 12",
    dimensions: "5x15",
    areaSqm: 75,
    priceMillion: 750,
    priceDisplay: "750tr",
    distanceMeters: 800,
    distanceDisplay: "Cách chợ 800m",
    roadWidth: "Đường 6m",
    legalNote: "Thổ cư 100%",
    isFullResidential: true,
    isNewest: true,
    deckTag: "01 / MỚI NHẤT",
    image: "/images/lot-12.jpg",
    plotNumber: "Thửa 412",
    mapSheet: "Tờ bản đồ 18",
    direction: "Đông Nam",
    neighborhoodNote:
      "Thuộc khu dân cư Bến Cát (quanh Chợ Chánh Lưu), sát bên có nhà cấp 4 đang ở. Xe 7 chỗ quay đầu thoải mái, điện nước máy kéo sẵn trước đất.",
  },
  {
    id: "lo-27",
    code: "Lô 27",
    dimensions: "5x20",
    areaSqm: 100,
    priceMillion: 890,
    priceDisplay: "890tr",
    distanceMeters: 450,
    distanceDisplay: "Cách chợ 450m",
    roadWidth: "Đường 6m",
    legalNote: "Thổ cư 100%",
    isFullResidential: true,
    isNewest: true,
    deckTag: "02 / GẦN CHỢ",
    image: "/images/lot-27.jpg",
    plotNumber: "Thửa 527",
    mapSheet: "Tờ bản đồ 18",
    direction: "Nam",
    neighborhoodNote:
      "Gần Chợ Chánh Lưu nhất trong đợt này, đi bộ 5 phút ra tới sạp rau cá, chạy ra trục Quốc lộ 13 đi TP.HCM rất tiện.",
  },
  {
    id: "lo-08",
    code: "Lô 08",
    dimensions: "5x14",
    areaSqm: 70,
    priceMillion: 620,
    priceDisplay: "620tr",
    distanceMeters: 1100,
    distanceDisplay: "Cách chợ 1,1km",
    roadWidth: "Đường 6m",
    legalNote: "Sổ hồng riêng",
    image: "/images/lot-08.jpg",
    plotNumber: "Thửa 308",
    mapSheet: "Tờ bản đồ 21",
    direction: "Tây Nam",
    neighborhoodNote:
      "Lô giá mềm nhất cho anh chị công nhân hoặc người ở xa mới về Bình Dương lập nghiệp. Đường thông ra trục chính đi KCN Mỹ Phước chưa tới 10 phút.",
  },
  {
    id: "lo-31",
    code: "Lô 31",
    dimensions: "5x15",
    areaSqm: 75,
    priceMillion: 680,
    priceDisplay: "680tr",
    distanceMeters: 900,
    distanceDisplay: "Cách chợ 900m",
    roadWidth: "Đường 6m",
    legalNote: "Sổ hồng riêng",
    image: "/images/lot-31.jpg",
    plotNumber: "Thửa 631",
    mapSheet: "Tờ bản đồ 19",
    direction: "Đông",
    neighborhoodNote:
      "Đất vuông vức, cọc ranh rõ ràng. Xung quanh yên tĩnh, buổi chiều mát mẻ, phù hợp gia đình trẻ ra riêng.",
  },
  {
    id: "lo-45",
    code: "Lô 45",
    dimensions: "5x18",
    areaSqm: 90,
    priceMillion: 830,
    priceDisplay: "830tr",
    distanceMeters: 600,
    distanceDisplay: "Cách chợ 600m",
    roadWidth: "Đường 6m",
    legalNote: "Thổ cư 100%",
    isFullResidential: true,
    isNewest: true,
    deckTag: "03 / RỘNG 90M²",
    image: "/images/lot-45.jpg",
    plotNumber: "Thửa 745",
    mapSheet: "Tờ bản đồ 18",
    direction: "Bắc",
    neighborhoodNote:
      "Diện tích 90m² rộng rãi, chừa sân trước đậu xe và khoảng sân sau phơi đồ. Sát trường tiểu học và trạm y tế khu Chánh Phú Hòa, Bến Cát.",
  },
  {
    id: "lo-19",
    code: "Lô 19",
    dimensions: "5x15",
    areaSqm: 75,
    priceMillion: 780,
    priceDisplay: "780tr",
    distanceMeters: 750,
    distanceDisplay: "Cách chợ 750m",
    roadWidth: "Đường 6m",
    legalNote: "Sổ hồng riêng",
    sold: true,
    image: "/images/lot-19.jpg",
    plotNumber: "Thửa 419",
    mapSheet: "Tờ bản đồ 18",
    direction: "Đông Nam",
    neighborhoodNote:
      "Lô này anh công nhân làm ở KCN Mỹ Phước 3 vừa chốt cọc tuần trước và chuẩn bị ra phòng công chứng sang tên.",
  },
];

export type PriceFilter = "all" | "under-650" | "650-800" | "800-950";
export type DistanceFilter = "all" | "under-700" | "700-1000" | "over-1000";

export const PRICE_FILTER_OPTIONS: { value: PriceFilter; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "under-650", label: "Dưới 650tr" },
  { value: "650-800", label: "650-800tr" },
  { value: "800-950", label: "800-950tr" },
];

export const DISTANCE_FILTER_OPTIONS: {
  value: DistanceFilter;
  label: string;
}[] = [
  { value: "all", label: "Tất cả" },
  { value: "under-700", label: "Dưới 700m" },
  { value: "700-1000", label: "700m - 1km" },
  { value: "over-1000", label: "Trên 1km" },
];
