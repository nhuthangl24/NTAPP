import type { GuideItem } from "@/types/guide";

export const GUIDE_ITEMS: GuideItem[] = [
  {
    id: "gd-nt-theme-guide",
    slug: "huong-dan-cai-dat-va-su-dung-nt-theme",
    title: {
      vi: "Hướng dẫn cài đặt & sử dụng NT Theme cho TrimUI Brick Pro",
      en: "Installing & Using NT Theme on TrimUI Brick Pro (Stock OS)",
    },
    description: {
      vi: "Cách cài đặt gói NT_Theme_v1.3.3_StockOS.zip đúng cấu trúc thẻ nhớ, thao tác phím bấm, áp dụng trực tiếp 9 bộ theme và cập nhật OTA qua WiFi.",
      en: "Step-by-step SD card folder setup for NT_Theme_v1.3.3_StockOS.zip, button controls, direct theme applying across 9 themes, and WiFi OTA updates.",
    },
    thumbnail: {
      id: "gd-nt-theme-thumb",
      src: "/images/nt-theme/01-kho-theme.png",
      alt: {
        vi: "Màn hình Kho Theme của ứng dụng NT Theme v1.3.3 trên TrimUI Brick Pro",
        en: "NT Theme v1.3.3 Theme Store UI on TrimUI Brick Pro",
      },
      accentVariant: "bar",
      accentSize: "lg",
    },
    category: "install-download",
    tags: ["nt-theme", "trimui", "brick-pro", "stock-os", "ota"],
    author: "nhuthangl24",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingTime: 5,
    featured: true,
    status: "published",
    content: {
      vi: [
        {
          type: "heading",
          id: "gioi-thieu",
          level: 2,
          text: "Tổng quan ứng dụng (v1.3.3)",
        },
        {
          type: "paragraph",
          text: "NT Theme là ứng dụng tải Theme trực tuyến, xem trước giao diện, áp dụng/đồng bộ trực tiếp và tự động cập nhật App (OTA) dành riêng cho TrimUI Brick Pro (Stock OS / tg5040 · 1024×768). Kho có sẵn 9 bộ theme gồm: Argentina Campeon, Messi GOAT 10, Messi Inter Miami, T1 Bard Keria, T1 Dynasty, T1 Faker, T1 Keria, Viet Nam Pride và NT Cyber Neon.",
        },
        {
          type: "image",
          src: "/images/nt-theme/02-da-cai.png",
          alt: "Màn hình Đã cài & Áp dụng trực tiếp trong NT Theme",
          caption: "Tab Đã cài cho phép quản lý và áp dụng theme trực tiếp trên TrimUI Brick Pro",
        },
        {
          type: "heading",
          id: "cai-dat",
          level: 2,
          text: "1. Hướng dẫn cài đặt lên thẻ nhớ",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              text: "Tải tệp NT_Theme_v1.3.3_StockOS.zip (5.57 MB) từ bản phát hành v1.3.3 chính thức trên GitHub.",
            },
            {
              number: "02",
              text: "Giải nén vào thư mục Apps trên thẻ nhớ sao cho cấu trúc đúng là SDCARD/Apps/NT_Theme/.",
            },
            {
              number: "03",
              text: "Bật máy TrimUI Brick Pro, kết nối WiFi trong Settings, sau đó mở Apps → NT Theme.",
            },
          ],
        },
        {
          type: "code",
          language: "text",
          filename: "Cấu trúc thẻ nhớ chuẩn",
          code: `SDCARD/
└── Apps/
    └── NT_Theme/
        ├── config.json
        ├── icon.png
        ├── launch.sh
        └── ...`,
        },
        {
          type: "warning",
          text: "Lưu ý: Không giải nén bị lồng 2 lớp thư mục Apps/NT_Theme/NT_Theme/.",
        },
        {
          type: "heading",
          id: "su-dung",
          level: 2,
          text: "2. Phím điều khiển & Cách bật Theme",
        },
        {
          type: "list",
          items: [
            "D-Pad: Di chuyển chọn Theme, nút thao tác và menu.",
            "A: Cài đặt / Áp dụng Theme / Xem chi tiết / Xác nhận.",
            "B: Hủy thao tác / Quay lại màn hình trước.",
            "X: Gỡ cài đặt Theme đang chọn khỏi thẻ nhớ.",
            "Y: Đồng bộ thư mục Theme trên thẻ nhớ & làm mới Kho trực tuyến.",
            "L1 / R1: Chuyển nhanh 3 Tab (KHO THEME · ĐÃ CÀI · CẬP NHẬT).",
            "SELECT: Đảo nhanh 2 nút A / B theo thói quen.",
            "START: Mở / Đóng màn hình Cài đặt (Cập nhật App OTA, Đồng bộ & Làm mới).",
            "MENU: Mở hộp thoại Thoát ứng dụng.",
          ],
        },
        {
          type: "note",
          title: "Cách bật Theme trực tiếp trong App",
          text: "Sau khi cài xong, vào tab ĐÃ CÀI → nhấn Lên chọn ÁP DỤNG THEME → bấm A (hoặc bấm trực tiếp A trong KHO THEME với theme đã cài) để ghi đồng bộ lên cấu hình máy.",
        },
        {
          type: "image",
          src: "/images/nt-theme/03-chi-tiet.png",
          alt: "Màn hình Chi tiết Theme trong NT Theme",
          caption: "Chi tiết từng bộ theme hiển thị dung lượng, phiên bản và trạng thái áp dụng",
        },
        {
          type: "heading",
          id: "cap-nhat-ota",
          level: 2,
          text: "3. Cập nhật App OTA & Xử lý lỗi thường gặp",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              text: "Khi mở app có WiFi và có bản mới, thanh CÓ BẢN CẬP NHẬT MỚI sẽ hiện ở đầu màn hình (cùng badge CÓ BẢN MỚI ở góc phải).",
            },
            {
              number: "02",
              text: "Bấm START → chọn Kiểm tra cập nhật App → bấm A (CẬP NHẬT NGAY) để tự tải, giải nén và khởi động lại app.",
            },
          ],
        },
        {
          type: "note",
          title: "Câu hỏi thường gặp",
          text: "Nếu xóa/cài Theme chưa đồng bộ với máy, bấm phím Y (ĐỒNG BỘ) hoặc vào START → Đồng bộ & Làm mới. Nếu app báo NGOẠI TUYẾN, kiểm tra lại WiFi trong Settings rồi bấm Y để tải lại danh sách.",
        },
        {
          type: "heading",
          id: "tai-lien-quan",
          level: 2,
          text: "4. Tải xuống NT Theme v1.3.3",
        },
        {
          type: "relatedDownload",
          resourceSlug: "nt-theme",
          section: "software",
        },
      ],
      en: [
        {
          type: "heading",
          id: "overview",
          level: 2,
          text: "Overview (v1.3.3)",
        },
        {
          type: "paragraph",
          text: "NT Theme is an online theme store, previewer, direct SD applier/sync tool, and OTA app updater built specifically for TrimUI Brick Pro (Stock OS / tg5040 · 1024×768). It ships with 9 curated themes: Argentina Campeon, Messi GOAT 10, Messi Inter Miami, T1 Bard Keria, T1 Dynasty, T1 Faker, T1 Keria, Viet Nam Pride, and NT Cyber Neon.",
        },
        {
          type: "image",
          src: "/images/nt-theme/02-da-cai.png",
          alt: "Installed tab and direct apply UI in NT Theme",
          caption: "The Installed tab lets you manage and apply themes straight on the handheld",
        },
        {
          type: "heading",
          id: "installation",
          level: 2,
          text: "1. Installing to your SD Card",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              text: "Download NT_Theme_v1.3.3_StockOS.zip (5.57 MB) from the official GitHub Release v1.3.3.",
            },
            {
              number: "02",
              text: "Extract it into your SD card Apps directory so the layout matches SDCARD/Apps/NT_Theme/.",
            },
            {
              number: "03",
              text: "Boot your TrimUI Brick Pro, connect to WiFi in Settings, and launch Apps → NT Theme.",
            },
          ],
        },
        {
          type: "code",
          language: "text",
          filename: "SD card folder layout",
          code: `SDCARD/
└── Apps/
    └── NT_Theme/
        ├── config.json
        ├── icon.png
        ├── launch.sh
        └── ...`,
        },
        {
          type: "warning",
          text: "Warning: Do not double-nest folders as Apps/NT_Theme/NT_Theme/ when extracting.",
        },
        {
          type: "heading",
          id: "controls-usage",
          level: 2,
          text: "2. Controls & Applying Themes",
        },
        {
          type: "list",
          items: [
            "D-Pad: Navigate themes, action buttons, and menus.",
            "A: Install / Apply Theme / View details / Confirm.",
            "B: Cancel / Go back to previous screen.",
            "X: Uninstall selected theme from SD card.",
            "Y: Sync SD card theme folder and refresh the online store.",
            "L1 / R1: Switch across the 3 tabs (STORE · INSTALLED · UPDATES).",
            "SELECT: Swap A / B buttons to match your preference.",
            "START: Open / Close Settings (OTA App Update, Sync & Refresh).",
            "MENU: Open exit confirmation dialog.",
          ],
        },
        {
          type: "note",
          title: "Applying a theme inside the app",
          text: "Once downloaded, switch to the INSTALLED tab → press Up to select APPLY THEME → press A (or press A directly on an installed theme in the STORE tab) to write the active Stock OS theme config.",
        },
        {
          type: "image",
          src: "/images/nt-theme/03-chi-tiet.png",
          alt: "Theme details view inside NT Theme",
          caption: "Theme detail view displaying package size, installed version, and active state",
        },
        {
          type: "heading",
          id: "ota-troubleshooting",
          level: 2,
          text: "3. OTA Updates & Troubleshooting",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              text: "When WiFi is connected and a newer release exists, an update banner and badge appear automatically.",
            },
            {
              number: "02",
              text: "Press START → select Check App Update → press A to download, extract, and relaunch automatically.",
            },
          ],
        },
        {
          type: "note",
          title: "Common fixes",
          text: "If themes are out of sync with Stock OS, press Y or open START → Sync & Refresh to clean nested folders and resync. If the app shows OFFLINE, verify WiFi in TrimUI Settings and press Y to reload.",
        },
        {
          type: "heading",
          id: "related-download",
          level: 2,
          text: "4. Download NT Theme v1.3.3",
        },
        {
          type: "relatedDownload",
          resourceSlug: "nt-theme",
          section: "software",
        },
      ],
    },
    tableOfContents: {
      vi: [
        { id: "gioi-thieu", text: "Tổng quan ứng dụng (v1.3.3)", level: 2 },
        { id: "cai-dat", text: "1. Hướng dẫn cài đặt lên thẻ nhớ", level: 2 },
        { id: "su-dung", text: "2. Phím điều khiển & Cách bật Theme", level: 2 },
        { id: "cap-nhat-ota", text: "3. Cập nhật App OTA & Xử lý lỗi thường gặp", level: 2 },
        { id: "tai-lien-quan", text: "4. Tải xuống NT Theme v1.3.3", level: 2 },
      ],
      en: [
        { id: "overview", text: "Overview (v1.3.3)", level: 2 },
        { id: "installation", text: "1. Installing to your SD Card", level: 2 },
        { id: "controls-usage", text: "2. Controls & Applying Themes", level: 2 },
        { id: "ota-troubleshooting", text: "3. OTA Updates & Troubleshooting", level: 2 },
        { id: "related-download", text: "4. Download NT Theme v1.3.3", level: 2 },
      ],
    },
    relatedItems: [{ slug: "nt-theme", section: "software" }],
    relatedGuideSlugs: [],
    translations: {
      vi: {
        title: "Hướng dẫn cài đặt & sử dụng NT Theme cho TrimUI Brick Pro",
        description:
          "Cách cài đặt gói NT_Theme_v1.3.3_StockOS.zip đúng cấu trúc thẻ nhớ, thao tác phím bấm, áp dụng trực tiếp 9 bộ theme và cập nhật OTA qua WiFi.",
        complete: true,
      },
      en: {
        title: "Installing & Using NT Theme on TrimUI Brick Pro (Stock OS)",
        description:
          "Step-by-step SD card folder setup for NT_Theme_v1.3.3_StockOS.zip, button controls, direct theme applying across 9 themes, and WiFi OTA updates.",
        complete: true,
      },
    },
  },
];
