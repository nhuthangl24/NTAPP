import type { ResourceItem } from "@/types/catalog";

export const SOFTWARE_ITEMS: ResourceItem[] = [
  {
    id: "sw-nt-theme",
    slug: "nt-theme",
    section: "software",
    title: "NT Theme",
    description: {
      vi: "Kho Theme trực tuyến, xem trước giao diện, áp dụng/đồng bộ trực tiếp và tự động cập nhật App (OTA) dành riêng cho TrimUI Brick Pro (Stock OS).",
      en: "Online theme store, live UI preview, direct apply & sync, and built-in OTA updates crafted specifically for TrimUI Brick Pro (Stock OS).",
    },
    content: {
      vi: "NT Theme là ứng dụng quản lý và tải Theme trực tuyến dành riêng cho máy chơi game cầm tay TrimUI Brick Pro chạy Stock OS (tg5040 · độ phân giải 1024×768). Ứng dụng cho phép duyệt kho gồm 9 bộ theme tùy biến sẵn, xem trước trực tiếp trước khi cài, áp dụng/gỡ bỏ nhanh trên thẻ nhớ, đồng bộ thư mục chỉ với phím Y và tự động thông báo khi có bản cập nhật mới qua WiFi (OTA).",
      en: "NT Theme is an online theme store and manager built exclusively for the TrimUI Brick Pro running Stock OS (tg5040 · 1024×768). Browse 9 curated custom themes, preview UI layouts before installing, apply or remove themes straight on your SD card, resync nested folders with a single Y press, and receive automatic WiFi OTA app updates.",
    },
    category: "utilities",
    tags: ["trimui", "brick-pro", "stock-os", "themes", "ota", "tg5040"],
    thumbnail: {
      id: "nt-theme-thumb",
      src: "/images/nt-theme/01-kho-theme.png",
      alt: {
        vi: "Giao diện Kho Theme của ứng dụng NT Theme v1.3.3 trên TrimUI Brick Pro",
        en: "NT Theme v1.3.3 Theme Store interface on TrimUI Brick Pro",
      },
      accentVariant: "square",
      accentSize: "lg",
    },
    screenshots: [
      {
        id: "nt-shot-1",
        src: "/images/nt-theme/01-kho-theme.png",
        alt: {
          vi: "Kho Theme (v1.3.3 — Tiếng Việt)",
          en: "Theme Store browser (v1.3.3)",
        },
        caption: {
          vi: "Kho Theme — Duyệt và cài đặt 9 bộ theme trực tiếp qua WiFi",
          en: "Theme Store — Browse and install 9 custom themes over WiFi",
        },
        accentVariant: "square",
        accentSize: "lg",
      },
      {
        id: "nt-shot-2",
        src: "/images/nt-theme/02-da-cai.png",
        alt: {
          vi: "Tab Đã cài & Áp dụng trực tiếp",
          en: "Installed tab & direct theme apply",
        },
        caption: {
          vi: "Đã cài — Quản lý và áp dụng theme trực tiếp trên máy",
          en: "Installed — Apply or manage downloaded themes on-device",
        },
        accentVariant: "square",
        accentSize: "md",
      },
      {
        id: "nt-shot-3",
        src: "/images/nt-theme/03-chi-tiet.png",
        alt: {
          vi: "Màn hình Chi tiết Theme",
          en: "Theme detail preview screen",
        },
        caption: {
          vi: "Chi tiết Theme — Xem dung lượng, phiên bản và áp dụng nhanh",
          en: "Theme Details — Check package size, version, and apply status",
        },
        accentVariant: "bar",
        accentSize: "md",
      },
      {
        id: "nt-shot-4",
        src: "/images/nt-theme/04-cap-nhat.png",
        alt: {
          vi: "Tab Cập nhật Theme",
          en: "Theme Updates tab",
        },
        caption: {
          vi: "Cập nhật Theme — Theo dõi các bộ theme có phiên bản mới",
          en: "Theme Updates — Track themes with newer releases",
        },
        accentVariant: "bar",
        accentSize: "sm",
      },
      {
        id: "nt-shot-5",
        src: "/images/nt-theme/05-cai-dat.png",
        alt: {
          vi: "Màn hình Cài đặt & OTA",
          en: "Settings & OTA update menu",
        },
        caption: {
          vi: "Cài đặt & OTA — Kiểm tra cập nhật App và đồng bộ thẻ nhớ",
          en: "Settings & OTA — Check for app updates and resync SD storage",
        },
        accentVariant: "grid",
        accentSize: "sm",
      },
      {
        id: "nt-shot-6",
        src: "/images/nt-theme/06-dang-tai.png",
        alt: {
          vi: "Tiến trình Tải & Giải nén",
          en: "Download & extraction progress overlay",
        },
        caption: {
          vi: "Tiến trình Tải & Giải nén — Tải và giải nén tự động trong app",
          en: "Download & Extract — Automated in-app download progress",
        },
        accentVariant: "corner",
        accentSize: "sm",
      },
    ],
    platform: ["stock-os"],
    platformLabel: {
      vi: "TrimUI Brick Pro (Stock OS)",
      en: "TrimUI Brick Pro (Stock OS)",
    },
    version: "1.3.3",
    fileSize: "5.57 MB",
    developer: "nhuthangl24",
    releaseDate: "2026-11-28",
    lastUpdated: "2026-11-28",
    downloadLinks: [
      {
        id: "nt-theme-zip-v133",
        label: {
          vi: "GitHub Release",
          en: "GitHub Release",
        },
        url: "https://github.com/nhuthangl24/NT-Theme/releases/download/v1.3.3/NT_Theme_v1.3.3_StockOS.zip",
        isPlaceholder: false,
        isPrimary: true,
        fileName: "NT_Theme_v1.3.3_StockOS.zip",
        manualVerificationStatus: "verified",
      },
      {
        id: "nt-theme-release-page",
        label: {
          vi: "Trang phát hành v1.3.3",
          en: "Release v1.3.3 Page",
        },
        url: "https://github.com/nhuthangl24/NT-Theme/releases/tag/v1.3.3",
        isPlaceholder: false,
        isPrimary: false,
        manualVerificationStatus: "verified",
      },
      {
        id: "nt-theme-repo",
        label: {
          vi: "GitHub Repository",
          en: "GitHub Repository",
        },
        url: "https://github.com/nhuthangl24/NT-Theme",
        isPlaceholder: false,
        isPrimary: false,
        manualVerificationStatus: "verified",
      },
    ],
    installationInstructions: [
      {
        stepNumber: "01",
        description: {
          vi: "Tải tệp NT_Theme_v1.3.3_StockOS.zip trực tiếp từ mục GitHub Release ở cột bên phải.",
          en: "Download NT_Theme_v1.3.3_StockOS.zip from the verified GitHub Release link on the right.",
        },
      },
      {
        stepNumber: "02",
        description: {
          vi: "Giải nén vào thư mục Apps trên thẻ nhớ sao cho đúng cấu trúc SDCARD/Apps/NT_Theme/ (chứa config.json, icon.png, launch.sh).",
          en: "Extract into the Apps folder on your SD card matching SDCARD/Apps/NT_Theme/ (containing config.json, icon.png, launch.sh).",
        },
      },
      {
        stepNumber: "03",
        description: {
          vi: "Bật máy TrimUI Brick Pro, kết nối WiFi trong Settings, sau đó mở Apps → NT Theme.",
          en: "Power on your TrimUI Brick Pro, connect to WiFi in Settings, then open Apps → NT Theme.",
        },
      },
      {
        stepNumber: "04",
        description: {
          vi: "Điều khiển: D-Pad chọn mục, A cài/áp dụng, B quay lại, X gỡ theme, Y đồng bộ thẻ nhớ & làm mới kho, L1/R1 đổi tab, SELECT đảo A/B, START mở Cài đặt & OTA, MENU thoát.",
          en: "Controls: D-Pad navigates, A installs/applies, B goes back, X uninstalls, Y syncs SD card & refreshes store, L1/R1 switches tabs, SELECT swaps A/B, START opens Settings & OTA, MENU exits.",
        },
      },
    ],
    installationNote: {
      vi: "Lưu ý: Không giải nén bị lồng 2 lớp thư mục Apps/NT_Theme/NT_Theme/. Nếu gặp lỗi đồng bộ, bấm phím Y trong ứng dụng.",
      en: "Note: Do not double-nest folders as Apps/NT_Theme/NT_Theme/. Press Y inside the app anytime to clean and resync SD folders.",
    },
    features: [
      {
        title: { vi: "Kho 9 bộ Theme có sẵn", en: "9 Curated Themes" },
        description: {
          vi: "Argentina Campeon, Messi GOAT 10, Messi Inter Miami, T1 Bard Keria, T1 Dynasty, T1 Faker, T1 Keria, Viet Nam Pride và NT Cyber Neon.",
          en: "Includes Argentina Campeon, Messi GOAT 10, Messi Inter Miami, T1 Bard Keria, T1 Dynasty, T1 Faker, T1 Keria, Viet Nam Pride, and NT Cyber Neon.",
        },
      },
      {
        title: { vi: "Áp dụng & Đồng bộ nhanh", en: "Direct Apply & Sync" },
        description: {
          vi: "Áp dụng theme trực tiếp từ tab Đã cài hoặc Kho Theme và đồng bộ thẻ nhớ tức thì bằng phím Y.",
          en: "Apply themes directly from the Installed or Store tabs and resync storage immediately with the Y button.",
        },
      },
      {
        title: { vi: "Cập nhật App OTA qua WiFi", en: "WiFi OTA Updates" },
        description: {
          vi: "Tự động báo bản mới qua badge CÓ BẢN MỚI; bấm START → Kiểm tra cập nhật App → A để tự tải và khởi động lại.",
          en: "Detects new app releases automatically over WiFi; press START → Check App Update → A to install and relaunch.",
        },
      },
    ],
    systemRequirements: {
      minimum: {
        os: {
          vi: "TrimUI Brick Pro · Stock OS (tg5040)",
          en: "TrimUI Brick Pro · Stock OS (tg5040)",
        },
        processor: "Allwinner A133P / tg5040 (1024×768)",
        memory: "Stock OS RAM",
        storage: "~6 MB + dung lượng theme",
      },
    },
    faq: [
      {
        question: {
          vi: "Xóa hoặc cài Theme nhưng chưa đồng bộ với máy?",
          en: "Installed or deleted themes are not syncing on the device?",
        },
        answer: {
          vi: "Bấm phím Y (ĐỒNG BỘ) hoặc vào START → Đồng bộ & Làm mới để quét sửa thư mục bị lồng, xóa file rác và đồng bộ thẻ nhớ tức thì.",
          en: "Press Y (Sync) or open START → Sync & Refresh to repair nested folders, remove leftover junk files, and resync the SD card immediately.",
        },
      },
      {
        question: {
          vi: "App báo trạng thái NGOẠI TUYẾN thì xử lý thế nào?",
          en: "What should I do if the app shows OFFLINE?",
        },
        answer: {
          vi: "Kiểm tra lại kết nối WiFi trên máy TrimUI trong mục Settings, sau đó quay lại NT Theme và bấm phím Y để tải lại danh sách từ server.",
          en: "Verify your WiFi connection under TrimUI Settings, then return to NT Theme and press Y to reload the remote catalog.",
        },
      },
      {
        question: {
          vi: "Cách cập nhật NT Theme lên phiên bản mới ngay trên máy?",
          en: "How do I update NT Theme over OTA directly on the handheld?",
        },
        answer: {
          vi: "Khi có WiFi và thấy thanh CÓ BẢN CẬP NHẬT MỚI ở đầu màn hình, bấm START → chọn Kiểm tra cập nhật App → bấm A (CẬP NHẬT NGAY) để tự tải, giải nén và khởi động lại.",
          en: "When connected to WiFi and the update banner appears, press START → Check App Update → press A to automatically download, extract, and restart the app.",
        },
      },
    ],
    featured: true,
    popular: true,
    popularityScore: 100,
    editorialBadge: {
      vi: "TrimUI Brick Pro · v1.3.3",
      en: "TrimUI Brick Pro · v1.3.3",
    },
    status: "published",
    relatedGuideSlugs: ["huong-dan-cai-dat-va-su-dung-nt-theme"],
    relatedResourceSlugs: [],
    translations: {
      vi: {
        title: "NT Theme",
        description:
          "Kho Theme trực tuyến, xem trước giao diện, áp dụng/đồng bộ trực tiếp và tự động cập nhật App (OTA) dành riêng cho TrimUI Brick Pro (Stock OS).",
        content:
          "Ứng dụng tải Theme trực tuyến và cập nhật OTA cho TrimUI Brick Pro.",
        complete: true,
      },
      en: {
        title: "NT Theme",
        description:
          "Online theme store, live UI preview, direct apply & sync, and built-in OTA updates crafted specifically for TrimUI Brick Pro (Stock OS).",
        content:
          "Online theme store and OTA updater for TrimUI Brick Pro.",
        complete: true,
      },
    },
  },
];
