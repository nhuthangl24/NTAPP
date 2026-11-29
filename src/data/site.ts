import type { AdminActivityItem } from "@/types/admin";
import type { LocalizedText, ResourceSection } from "@/types/catalog";

export interface MonthlyPick {
  index: string;
  slug: string;
  section: ResourceSection;
  title: string;
  note: LocalizedText;
}

export const MONTHLY_PICKS: MonthlyPick[] = [
  {
    index: "01",
    slug: "nt-theme",
    section: "software",
    title: "NT Theme",
    note: {
      vi: "kho 9 theme & OTA cho TrimUI Brick Pro (Stock OS)",
      en: "9 custom themes & WiFi OTA for TrimUI Brick Pro (Stock OS)",
    },
  },
  {
    index: "02",
    slug: "nx-redux-handheld",
    section: "software",
    title: "NX Redux",
    note: {
      vi: "custom firmware gọn nhẹ, hỗ trợ OTA & PortMaster",
      en: "clean pick-up-and-play CFW with OTA & PortMaster",
    },
  },
  {
    index: "03",
    slug: "trimui-brick-pro-stock-os",
    section: "software",
    title: "TrimUI Brick Pro Stock OS",
    note: {
      vi: "firmware gốc v1.1.1 & gói SD Base TG4040",
      en: "official v1.1.1 firmware & TG4040 SD Base assets",
    },
  },
];

export const ADMIN_RECENT_ACTIVITIES: AdminActivityItem[] = [
  {
    id: "act-1",
    title: {
      vi: "Phát hành NT Theme v1.3.4 (Âm thanh Theme / BGM)",
      en: "Published NT Theme v1.3.4 (Theme Audio / BGM)",
    },
    dateLabel: "29/11",
  },
  {
    id: "act-2",
    title: {
      vi: "Cập nhật NX Redux v2.5.1 & TrimUI Stock OS TG4040",
      en: "Added NX Redux v2.5.1 & TrimUI Stock OS TG4040",
    },
    dateLabel: "28/11",
  },
];

export interface LegalDocumentContent {
  slug: "terms" | "privacy" | "disclaimer";
  title: LocalizedText;
  updatedAt: string;
  sections: {
    heading: LocalizedText;
    body: LocalizedText;
  }[];
}

export const LEGAL_DOCUMENTS: Record<LegalDocumentContent["slug"], LegalDocumentContent> = {
  terms: {
    slug: "terms",
    title: { vi: "Điều khoản sử dụng", en: "Terms of Use" },
    updatedAt: "2026-11-28",
    sections: [
      {
        heading: { vi: "1. Phạm vi thư viện", en: "1. Library scope" },
        body: {
          vi: "NTAPP · KHO/SỐ là thư viện tài nguyên số miễn phí phục vụ mục đích tra cứu, học tập và tiếp cận công cụ hợp pháp.",
          en: "NTAPP · KHO/SỐ is a free digital catalog built for research, learning, and lawful software discovery.",
        },
      },
      {
        heading: { vi: "2. Quyền phân phối", en: "2. Distribution permission" },
        body: {
          vi: "Chỉ những phần mềm, công cụ hoặc gói mẫu có quyền phân phối hợp pháp và URL xác thực mới kích hoạt nút tải về trực tiếp.",
          en: "Only tools, assets, and packages with explicit distribution rights and verified URLs expose live download actions.",
        },
      },
    ],
  },
  privacy: {
    slug: "privacy",
    title: { vi: "Chính sách quyền riêng tư", en: "Privacy Policy" },
    updatedAt: "2026-11-28",
    sections: [
      {
        heading: { vi: "1. Không theo dõi người dùng", en: "1. Zero tracking" },
        body: {
          vi: "Nền tảng không sử dụng cookie quảng cáo, không bán dữ liệu hành vi và không gắn mã theo dõi bên thứ ba.",
          en: "This platform sets zero advertising cookies, collects no behavioral analytics profiles, and includes no third-party ad trackers.",
        },
      },
      {
        heading: { vi: "2. Tìm kiếm cục bộ", en: "2. Local search" },
        body: {
          vi: "Từ khóa tìm kiếm chỉ phục vụ truy vấn danh mục trong phiên hiện tại.",
          en: "Search queries are used solely to filter catalog entries in your active session.",
        },
      },
    ],
  },
  disclaimer: {
    slug: "disclaimer",
    title: { vi: "Tuyên bố miễn trừ trách nhiệm", en: "Disclaimer" },
    updatedAt: "2026-11-28",
    sections: [
      {
        heading: { vi: "1. Nguồn phát hành chính thức", en: "1. Official release sources" },
        body: {
          vi: "Các liên kết tải về được dẫn trực tiếp tới trang phát hành GitHub Releases đã xác minh hoặc lưu trữ hợp lệ của tác giả.",
          en: "Download buttons point directly to verified official GitHub Release assets or authorized publisher repositories.",
        },
      },
      {
        heading: { vi: "2. Tự kiểm tra trước khi cài đặt", en: "2. Verify before installing" },
        body: {
          vi: "Người dùng luôn được khuyến khích đối chiếu tệp cài đặt và sao lưu dữ liệu trên thẻ nhớ trước khi cài đặt bản cập nhật mới.",
          en: "Users are encouraged to verify downloaded packages and back up SD card files prior to installing new updates.",
        },
      },
    ],
  },
};
