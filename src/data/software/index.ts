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
    relatedResourceSlugs: ["trimui-brick-pro-stock-os", "nx-redux-handheld"],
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
  {
    id: "sw-nx-redux",
    slug: "nx-redux-handheld",
    section: "software",
    title: "NX Redux",
    description: {
      vi: "Custom Firmware gọn nhẹ, bật lên chơi ngay cho TrimUI Brick, Brick Pro, Smart Pro & Smart Pro S (hỗ trợ Game Switcher, Netplay, PortMaster, OTA).",
      en: "Clean, pick-up-and-play custom firmware for TrimUI Brick, Brick Pro, Smart Pro & Smart Pro S featuring Game Switcher, Netplay, PortMaster, and OTA.",
    },
    content: {
      vi: "NX Redux (nhánh phát triển từ NextUI / MinUI) thay thế giao diện mặc định bằng launcher tối giản tập trung vào trải nghiệm bật máy chơi ngay: ghi nhớ game gần nhất, danh sách yêu thích, Game Switcher chuyển nhanh giữa các game, RetroAchievements, Netplay, PortMaster, Artwork Manager và cập nhật trực tuyến qua WiFi.",
      en: "NX Redux (forked from NextUI / MinUI) replaces the stock interface with a streamlined pick-up-and-play launcher: Quick Resume, Favorites, Game Switcher, RetroAchievements, Netplay, PortMaster, Artwork Manager, and on-device WiFi OTA updates.",
    },
    category: "system",
    tags: ["nx-redux", "cfw", "trimui", "brick-pro", "brick", "smart-pro-s"],
    thumbnail: {
      id: "nx-redux-thumb",
      src: "/images/guides/nx-redux-cover.jpg",
      alt: {
        vi: "Giao diện NX Redux chạy trên TrimUI Brick và TrimUI Smart Pro S",
        en: "NX Redux running on TrimUI Brick and TrimUI Smart Pro S",
      },
      accentVariant: "bar",
      accentSize: "lg",
    },
    screenshots: [
      {
        id: "nx-shot-1",
        src: "/images/guides/nx-redux-cover.jpg",
        alt: {
          vi: "Màn hình Home của NX Redux trên máy TrimUI",
          en: "NX Redux Home screen on TrimUI handhelds",
        },
        caption: {
          vi: "Giao diện Home tối giản hiển thị game chơi gần nhất trên TrimUI Brick & Smart Pro S",
          en: "Minimal Home launcher showing recently played titles on TrimUI handhelds",
        },
        accentVariant: "bar",
        accentSize: "lg",
      },
    ],
    platform: ["stock-os"],
    platformLabel: {
      vi: "TrimUI Brick / Brick Pro / Smart Pro",
      en: "TrimUI Brick / Brick Pro / Smart Pro",
    },
    version: "2.5.1",
    fileSize: "219.6 MB",
    developer: "nx-redux",
    releaseDate: "2026-11-07",
    lastUpdated: "2026-11-07",
    downloadLinks: [
      {
        id: "nx-brickpro-v251",
        label: {
          vi: "Brick Pro (v2.5.1)",
          en: "Brick Pro (v2.5.1)",
        },
        url: "https://github.com/nx-redux/nx-handheld/releases/download/v2.5.1/NXRedux-v2.5.1-brickpro.zip",
        isPlaceholder: false,
        isPrimary: true,
        fileName: "NXRedux-v2.5.1-brickpro.zip",
        manualVerificationStatus: "verified",
      },
      {
        id: "nx-brick-v251",
        label: {
          vi: "Brick / Brick Hammer",
          en: "Brick / Brick Hammer",
        },
        url: "https://github.com/nx-redux/nx-handheld/releases/download/v2.5.1/NXRedux-v2.5.1-brick.zip",
        isPlaceholder: false,
        isPrimary: false,
        fileName: "NXRedux-v2.5.1-brick.zip",
        manualVerificationStatus: "verified",
      },
      {
        id: "nx-smartpros-v251",
        label: {
          vi: "Smart Pro S",
          en: "Smart Pro S",
        },
        url: "https://github.com/nx-redux/nx-handheld/releases/download/v2.5.1/NXRedux-v2.5.1-smartpros.zip",
        isPlaceholder: false,
        isPrimary: false,
        fileName: "NXRedux-v2.5.1-smartpros.zip",
        manualVerificationStatus: "verified",
      },
      {
        id: "nx-smartpro-v251",
        label: {
          vi: "Smart Pro",
          en: "Smart Pro",
        },
        url: "https://github.com/nx-redux/nx-handheld/releases/download/v2.5.1/NXRedux-v2.5.1-smartpro.zip",
        isPlaceholder: false,
        isPrimary: false,
        fileName: "NXRedux-v2.5.1-smartpro.zip",
        manualVerificationStatus: "verified",
      },
    ],
    installationInstructions: [
      {
        stepNumber: "01",
        description: {
          vi: "Đảm bảo máy đã lên Stock Firmware tối thiểu (Brick/Hammer 1.1.1, Brick Pro 1.1.1/1.1.2, Smart Pro S 1.0.1/1.0.2).",
          en: "Update your device to the minimum required Stock Firmware first (Brick/Hammer 1.1.1, Brick Pro 1.1.1/1.1.2, Smart Pro S 1.0.1/1.0.2).",
        },
      },
      {
        stepNumber: "02",
        description: {
          vi: "Format thẻ nhớ microSD sang exFAT, giải nén gói zip đúng dòng máy và chép toàn bộ (kèm thư mục trimui và MinUI.zip chưa giải nén) vào gốc thẻ.",
          en: "Format your microSD card as exFAT, extract the device-specific zip, and copy everything including the trimui folder and unextracted MinUI.zip to the SD root.",
        },
      },
      {
        stepNumber: "03",
        description: {
          vi: "Chép sẵn Bios và Roms vào đúng thư mục con, cắm thẻ và bật nguồn để máy tự cài đặt trong lần boot đầu.",
          en: "Preload your Bios and Roms subfolders, insert the card, and power on to run the automated first-boot installer.",
        },
      },
    ],
    installationNote: {
      vi: "Lưu ý: Không giải nén tệp MinUI.zip và không dùng chung thẻ SD đã cài giữa các dòng máy khác nhau.",
      en: "Note: Do not unzip MinUI.zip, and never swap a prepared SD card between different TrimUI models.",
    },
    features: [
      {
        title: { vi: "Launcher 4 Tab gọn nhẹ", en: "Clean 4-Tab Launcher" },
        description: {
          vi: "Home, Consoles, Collections và Tools chuyển nhanh bằng L1/R1; Game Switcher đổi game tức thì.",
          en: "Home, Consoles, Collections, and Tools with L1/R1 switching and instant Game Switcher.",
        },
      },
      {
        title: { vi: "Nâng cấp Bluetooth Stack", en: "BlueZ Bluetooth Stack" },
        description: {
          vi: "Tự động nâng cấp BlueZ, bluez-alsa và SBC codec ngay ở lần cài đầu tiên.",
          en: "Automatically upgrades BlueZ, bluez-alsa, and SBC audio codec on first boot.",
        },
      },
      {
        title: { vi: "Cập nhật OTA trực tiếp", en: "On-Device OTA Updates" },
        description: {
          vi: "Vào Settings → About để kiểm tra và cập nhật phiên bản mới trực tiếp qua WiFi.",
          en: "Open Settings → About over Wi-Fi to check and install updates automatically.",
        },
      },
    ],
    systemRequirements: {
      minimum: {
        os: {
          vi: "Stock OS tối thiểu: Brick 1.1.1 / Brick Pro 1.1.1+ / Smart Pro S 1.0.1+",
          en: "Min Stock Firmware: Brick 1.1.1 / Brick Pro 1.1.1+ / Smart Pro S 1.0.1+",
        },
        processor: "TrimUI Handheld SoC",
        memory: "Thẻ microSD exFAT",
        storage: "~250 MB + Roms/Bios",
      },
    },
    faq: [
      {
        question: {
          vi: "Có thể cài đè hoặc cập nhật NX Redux bằng tay không?",
          en: "Can I update NX Redux manually without WiFi?",
        },
        answer: {
          vi: "Có. Chỉ cần copy tệp MinUI.zip mới (giữ nguyên file nén .zip) đè vào thư mục gốc thẻ nhớ và khởi động lại máy.",
          en: "Yes. Copy the new release's MinUI.zip (without unzipping) to the root of your SD card and reboot.",
        },
      },
    ],
    featured: true,
    popular: true,
    popularityScore: 95,
    editorialBadge: {
      vi: "CFW · v2.5.1",
      en: "CFW · v2.5.1",
    },
    status: "published",
    relatedGuideSlugs: ["huong-dan-cai-dat-nx-redux-trimui"],
    relatedResourceSlugs: ["trimui-brick-pro-stock-os", "nt-theme"],
    translations: {
      vi: {
        title: "NX Redux",
        description:
          "Custom Firmware gọn nhẹ, bật lên chơi ngay cho TrimUI Brick, Brick Pro, Smart Pro & Smart Pro S.",
        content: "Launcher tối giản hỗ trợ Game Switcher, Netplay, PortMaster và OTA.",
        complete: true,
      },
      en: {
        title: "NX Redux",
        description:
          "Clean, pick-up-and-play custom firmware for TrimUI Brick, Brick Pro, Smart Pro & Smart Pro S.",
        content: "Minimal launcher with Game Switcher, Netplay, PortMaster, and OTA.",
        complete: true,
      },
    },
  },
  {
    id: "sw-brickpro-stock-os",
    slug: "trimui-brick-pro-stock-os",
    section: "software",
    title: "TrimUI Brick Pro Stock OS (TG4040)",
    description: {
      vi: "Firmware gốc (.awimg), SD Recovery (.img) và gói dữ liệu thẻ nhớ nền (SD Base) chính thức cho TrimUI Brick Pro TG4040.",
      en: "Official Stock OS firmware (.awimg), SD Recovery (.img), and SD Base assets package for TrimUI Brick Pro (TG4040).",
    },
    content: {
      vi: "Tổng hợp 3 gói phát hành chính thức từ hai kho trimui/firmware_brickpro (v1.1.1-20260717 sửa lỗi lệch màn hình LCD và độ nhạy joystick) và trimui/assets_brickpro (v1.0.0-20260626 cung cấp thư mục Apps, Emus, RetroArch, Roms cho thẻ nhớ FAT32).",
      en: "Official release packages from trimui/firmware_brickpro (v1.1.1-20260717 fixing LCD screen offset and joystick sensitivity) and trimui/assets_brickpro (v1.0.0-20260626 providing Apps, Emus, RetroArch, and Roms SD card base structure).",
    },
    category: "system",
    tags: ["stock-os", "firmware", "tg4040", "brick-pro", "recovery", "trimui"],
    thumbnail: {
      id: "stock-os-thumb",
      src: "/images/guides/stock-os-brickpro.svg",
      alt: {
        vi: "Gói cài đặt Stock OS chính thức cho TrimUI Brick Pro TG4040",
        en: "Official TrimUI Brick Pro TG4040 Stock OS packages",
      },
      accentVariant: "bar",
      accentSize: "lg",
    },
    screenshots: [
      {
        id: "stock-shot-1",
        src: "/images/guides/stock-os-brickpro.svg",
        alt: {
          vi: "Thông số Firmware v1.1.1-20260717 và SD Base v1.0.0-20260626",
          en: "Firmware v1.1.1-20260717 & SD Base v1.0.0-20260626 overview",
        },
        caption: {
          vi: "Bộ gói cài lại Stock OS chuẩn cho mã máy TG4040",
          en: "Complete Stock OS recovery and SD base packages for TG4040",
        },
        accentVariant: "bar",
        accentSize: "lg",
      },
    ],
    platform: ["stock-os"],
    platformLabel: {
      vi: "TrimUI Brick Pro (TG4040)",
      en: "TrimUI Brick Pro (TG4040)",
    },
    version: "1.1.1-20260717",
    fileSize: "127.1 MB",
    developer: "TrimUI Official",
    releaseDate: "2026-07-18",
    lastUpdated: "2026-11-24",
    downloadLinks: [
      {
        id: "brickpro-fw-awimg",
        label: {
          vi: "Firmware .awimg (v1.1.1)",
          en: "Firmware .awimg (v1.1.1)",
        },
        url: "https://github.com/trimui/firmware_brickpro/releases/download/v1.1.1-20260717/trimui_tg4040_20260717_v1.1.1.7z",
        isPlaceholder: false,
        isPrimary: true,
        fileName: "trimui_tg4040_20260717_v1.1.1.7z",
        manualVerificationStatus: "verified",
      },
      {
        id: "brickpro-sd-recovery",
        label: {
          vi: "SD Recovery .img (v1.1.1)",
          en: "SD Recovery .img (v1.1.1)",
        },
        url: "https://github.com/trimui/firmware_brickpro/releases/download/v1.1.1-20260717/sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z",
        isPlaceholder: false,
        isPrimary: false,
        fileName: "sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z",
        manualVerificationStatus: "verified",
      },
      {
        id: "brickpro-sd-base",
        label: {
          vi: "SD Base Assets (20260626)",
          en: "SD Base Assets (20260626)",
        },
        url: "https://github.com/trimui/assets_brickpro/releases/download/v1.0.0-20260626/trimui_brick_pro_tg4040_sd_base_20260626.7z",
        isPlaceholder: false,
        isPrimary: false,
        fileName: "trimui_brick_pro_tg4040_sd_base_20260626.7z",
        manualVerificationStatus: "verified",
      },
    ],
    installationInstructions: [
      {
        stepNumber: "01",
        description: {
          vi: "Format thẻ nhớ sang FAT32, giải nén trimui_tg4040_20260717_v1.1.1.7z và chép file .awimg ra thư mục gốc thẻ.",
          en: "Format your SD card as FAT32, extract trimui_tg4040_20260717_v1.1.1.7z, and copy the .awimg file to the SD root.",
        },
      },
      {
        stepNumber: "02",
        description: {
          vi: "Tắt hẳn máy, nhấn giữ Volume - và Power đến khi hiện thanh tiến trình màu xanh lá để flash firmware.",
          en: "Power off completely, hold Volume Down + Power until the green progress bar appears to flash firmware.",
        },
      },
      {
        stepNumber: "03",
        description: {
          vi: "Xóa file .awimg rồi giải nén trimui_brick_pro_tg4040_sd_base_20260626.7z vào gốc thẻ FAT32.",
          en: "Delete the .awimg file and extract trimui_brick_pro_tg4040_sd_base_20260626.7z to the FAT32 SD root.",
        },
      },
    ],
    installationNote: {
      vi: "Chỉ dùng cho TrimUI Brick Pro (TG4040). Nếu máy brick không vào được flash .awimg, dùng gói sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z.",
      en: "Strictly for TrimUI Brick Pro (TG4040). Use sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z onto a spare SD card if unbricking.",
    },
    features: [
      {
        title: { vi: "Sửa lệch màn hình LCD", en: "Fix LCD Screen Offset" },
        description: {
          vi: "Bản v1.1.1-20260717 khắc phục lỗi hiển thị lệch khung trên LCD Brick Pro.",
          en: "Firmware v1.1.1-20260717 resolves LCD display offset issues.",
        },
      },
      {
        title: { vi: "Tối ưu độ nhạy Joystick", en: "Joystick Sensitivity Fix" },
        description: {
          vi: "Cân chỉnh lại phản hồi cần analog trong hệ điều hành gốc.",
          en: "Improves analog stick calibration and sensitivity response.",
        },
      },
      {
        title: { vi: "Đủ gói SD Base & Recovery", en: "Full Recovery & SD Base" },
        description: {
          vi: "Tích hợp sẵn liên kết chính thức cho cả cập nhật .awimg, SD Base và SD Recovery.",
          en: "Direct official release assets for .awimg, SD Base, and SD Recovery.",
        },
      },
    ],
    systemRequirements: {
      minimum: {
        os: {
          vi: "TrimUI Brick Pro (TG4040)",
          en: "TrimUI Brick Pro (TG4040)",
        },
        processor: "TG4040 SoC",
        memory: "Thẻ nhớ FAT32",
        storage: "~600 MB trống",
      },
    },
    faq: [],
    featured: true,
    popular: true,
    popularityScore: 92,
    editorialBadge: {
      vi: "Official · TG4040",
      en: "Official · TG4040",
    },
    status: "published",
    relatedGuideSlugs: ["huong-dan-cai-lai-stock-os-trimui-brick-pro"],
    relatedResourceSlugs: ["nt-theme", "nx-redux-handheld"],
    translations: {
      vi: {
        title: "TrimUI Brick Pro Stock OS (TG4040)",
        description:
          "Firmware gốc (.awimg), SD Recovery (.img) và gói dữ liệu thẻ nhớ nền (SD Base) chính thức cho TrimUI Brick Pro TG4040.",
        content: "Tổng hợp firmware và SD base chính thức cho TrimUI Brick Pro.",
        complete: true,
      },
      en: {
        title: "TrimUI Brick Pro Stock OS (TG4040)",
        description:
          "Official Stock OS firmware (.awimg), SD Recovery (.img), and SD Base assets package for TrimUI Brick Pro (TG4040).",
        content: "Official firmware and SD base package for TrimUI Brick Pro.",
        complete: true,
      },
    },
  },
];
