import type { ResourceItem } from "@/types/catalog";
import releases from "../releases.json" with { type: "json" };

const ntRelease = releases["nt-theme"];
const nxRelease = releases["nx-redux-handheld"];
const stockRelease = releases["trimui-brick-pro-stock-os"];

export const SOFTWARE_ITEMS: ResourceItem[] = [
  {
    id: "sw-nt-theme",
    slug: "nt-theme",
    section: "software",
    title: "NT Theme",
    description: {
      vi: "Kho Theme trực tuyến, xem trước giao diện, tắt/bật Âm thanh Theme (BGM), áp dụng/đồng bộ trực tiếp và tự động cập nhật App (OTA) cho TrimUI Brick Pro (Stock OS).",
      en: "Online theme store, live UI preview, Theme Audio / BGM controls, direct apply & sync, and built-in WiFi OTA updates for TrimUI Brick Pro (Stock OS).",
    },
    content: {
      vi: `NT Theme (${ntRelease.tag}) là ứng dụng quản lý và tải Theme trực tuyến dành riêng cho TrimUI Brick Pro chạy Stock OS (tg5040 · độ phân giải 1024×768). Ứng dụng cho phép duyệt kho gồm 9 bộ theme tùy biến sẵn, xem trước trực tiếp trước khi cài, áp dụng/gỡ bỏ nhanh trên thẻ nhớ, quản lý Âm thanh Theme (tắt nhạc nền BGM hoặc toàn bộ âm thanh không mất dữ liệu gốc), đồng bộ thư mục chỉ với phím Y và tự động cập nhật OTA qua WiFi.`,
      en: `NT Theme (${ntRelease.tag}) is an online theme store and manager built exclusively for TrimUI Brick Pro running Stock OS (tg5040 · 1024×768). Browse 9 curated custom themes, preview UI layouts live, apply or remove themes on your SD card, mute Theme BGM/Audio non-destructively (keeping original backups and auto-applying to newly downloaded themes), resync nested folders with Y, and update automatically via WiFi OTA.`,
    },
    category: "utilities",
    tags: ["trimui", "brick-pro", "stock-os", "themes", "ota", "tg5040", "bgm"],
    thumbnail: {
      id: "nt-theme-thumb",
      src: "/images/nt-theme/01-kho-theme.png",
      alt: {
        vi: `Giao diện Kho Theme của ứng dụng NT Theme ${ntRelease.tag} trên TrimUI Brick Pro`,
        en: `NT Theme ${ntRelease.tag} Theme Store interface on TrimUI Brick Pro`,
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
    version: ntRelease.version,
    fileSize: ntRelease.fileSize,
    developer: "nhuthangl24",
    releaseDate: ntRelease.releaseDate,
    lastUpdated: ntRelease.releaseDate,
    downloadLinks: [
      {
        id: "nt-theme-zip-latest",
        label: {
          vi: `GitHub Release (${ntRelease.tag})`,
          en: `GitHub Release (${ntRelease.tag})`,
        },
        url: ntRelease.downloadUrl,
        isPlaceholder: false,
        isPrimary: true,
        fileName: ntRelease.fileName,
        manualVerificationStatus: "verified",
      },
      {
        id: "nt-theme-release-page",
        label: {
          vi: `Trang phát hành ${ntRelease.tag}`,
          en: `Release ${ntRelease.tag} Page`,
        },
        url: ntRelease.releasePageUrl,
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
        url: `https://github.com/${ntRelease.repo}`,
        isPlaceholder: false,
        isPrimary: false,
        manualVerificationStatus: "verified",
      },
    ],
    installationInstructions: [
      {
        stepNumber: "01",
        description: {
          vi: `Tải tệp ${ntRelease.fileName} (${ntRelease.fileSize}) trực tiếp từ mục GitHub Release ở cột bên phải.`,
          en: `Download ${ntRelease.fileName} (${ntRelease.fileSize}) from the verified GitHub Release link on the right.`,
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
          vi: "Vào Cài đặt (START) → Âm thanh Theme để tắt nhạc nền BGM hoặc toàn bộ âm thanh trên mọi theme (hệ thống tự sao lưu nhạc gốc để bật lại bất kỳ lúc nào & tự áp dụng cho theme tải mới).",
          en: "Open Settings (START) → Theme Audio to mute background BGM or all UI audio non-destructively (keeps original audio backups and auto-applies to newly downloaded themes).",
        },
      },
      {
        stepNumber: "05",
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
        title: { vi: "Âm thanh Theme & Kho 9 Theme", en: "Theme Audio & 9 Themes" },
        description: {
          vi: "Tắt BGM/âm thanh trên mọi theme không mất file gốc (Cài đặt > Âm thanh Theme) & 9 theme cài sẵn.",
          en: "Mute BGM or all theme sound non-destructively (Settings > Theme Audio) across 9 curated themes.",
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
        storage: "~14 MB + dung lượng theme",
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
      vi: `TrimUI Brick Pro · ${ntRelease.tag}`,
      en: `TrimUI Brick Pro · ${ntRelease.tag}`,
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
      vi: "NX Redux (phát triển từ NextUI / MinUI) là Custom Firmware (CFW) độc lập thay thế hoàn toàn giao diện mặc định của TrimUI bằng launcher tối giản tập trung vào trải nghiệm bật máy chơi ngay: ghi nhớ game gần nhất (Quick Resume), Game Switcher đổi game tức thì, RetroAchievements, Netplay, PortMaster, Artwork Manager, Device Sync đồng bộ giữa nhiều máy và cập nhật OTA trực tiếp qua WiFi.",
      en: "NX Redux (descended from NextUI / MinUI) is a standalone Custom Firmware (CFW) that replaces TrimUI's default interface with a pick-up-and-play launcher featuring Quick Resume, instant Game Switcher, RetroAchievements, Netplay, PortMaster, Artwork Manager, cross-handheld Device Sync, and Wi-Fi OTA updates.",
    },
    category: "system",
    tags: ["nx-redux", "custom-os", "cfw", "trimui", "brick-pro", "brick", "smart-pro-s", "ota"],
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
    platform: ["custom-os"],
    platformLabel: {
      vi: "Custom OS · TrimUI Brick / Brick Pro / Smart Pro",
      en: "Custom OS · TrimUI Brick / Brick Pro / Smart Pro",
    },
    version: nxRelease.version,
    fileSize: nxRelease.fileSize,
    developer: "nx-redux",
    releaseDate: nxRelease.releaseDate,
    lastUpdated: nxRelease.releaseDate,
    downloadLinks: [
      {
        id: "nx-brickpro-latest",
        label: {
          vi: `Brick Pro (${nxRelease.tag})`,
          en: `Brick Pro (${nxRelease.tag})`,
        },
        url: nxRelease.assets.brickpro.downloadUrl,
        isPlaceholder: false,
        isPrimary: true,
        fileName: nxRelease.assets.brickpro.fileName,
        manualVerificationStatus: "verified",
      },
      {
        id: "nx-brick-latest",
        label: {
          vi: "Brick / Brick Hammer",
          en: "Brick / Brick Hammer",
        },
        url: nxRelease.assets.brick.downloadUrl,
        isPlaceholder: false,
        isPrimary: false,
        fileName: nxRelease.assets.brick.fileName,
        manualVerificationStatus: "verified",
      },
      {
        id: "nx-smartpros-latest",
        label: {
          vi: "Smart Pro S",
          en: "Smart Pro S",
        },
        url: nxRelease.assets.smartpros.downloadUrl,
        isPlaceholder: false,
        isPrimary: false,
        fileName: nxRelease.assets.smartpros.fileName,
        manualVerificationStatus: "verified",
      },
      {
        id: "nx-smartpro-latest",
        label: {
          vi: "Smart Pro",
          en: "Smart Pro",
        },
        url: nxRelease.assets.smartpro.downloadUrl,
        isPlaceholder: false,
        isPrimary: false,
        fileName: nxRelease.assets.smartpro.fileName,
        manualVerificationStatus: "verified",
      },
    ],
    installationInstructions: [
      {
        stepNumber: "01",
        description: {
          vi: "Kiểm tra & nâng cấp Stock Firmware tối thiểu trước khi cài NX Redux: vào Settings → System → Device Info trên máy gốc, đảm bảo Brick / Brick Hammer từ 1.1.1+, Brick Pro từ 1.1.1 hoặc 1.1.2, Smart Pro S từ 1.0.1 hoặc 1.0.2 (Smart Pro tối thiểu 1.1.1). Firmware thấp hơn sẽ thiếu thư viện hệ thống cho âm thanh/Bluetooth.",
          en: "Check & update minimum Stock Firmware before installing NX Redux: go to Settings → System → Device Info and verify Brick/Brick Hammer >= 1.1.1, Brick Pro 1.1.1/1.1.2, Smart Pro S 1.0.1/1.0.2 (Smart Pro >= 1.1.1). Older stock firmware lacks required system libraries.",
        },
      },
      {
        stepNumber: "02",
        description: {
          vi: "Chuẩn bị thẻ microSD chính hãng và format sang định dạng exFAT (khuyên dùng thay cho FAT32 để chứa ROM dung lượng lớn > 4 GB ổn định hơn). Trên Windows chọn Format → File system: exFAT; trên macOS mở Disk Utility → Erase → Format: ExFAT (Scheme: Master Boot Record).",
          en: "Format a reputable microSD card as exFAT (preferred over FAT32 for > 4 GB ROMs and stability). On Windows pick File system: exFAT; on macOS Disk Utility choose Format: ExFAT, Scheme: Master Boot Record.",
        },
      },
      {
        stepNumber: "03",
        description: {
          vi: "Tải đúng tệp NXRedux-v2.5.1-<model>.zip khớp chính xác phần cứng của bạn (brickpro.zip cho Brick Pro, brick.zip cho Brick/Hammer, smartpros.zip cho Smart Pro S, smartpro.zip cho Smart Pro). Không dùng chung gói giữa các dòng máy.",
          en: "Download the exact NXRedux-v2.5.1-<model>.zip matching your handheld hardware (brickpro, brick, smartpros, or smartpro). Releases are model-specific and never interchangeable.",
        },
      },
      {
        stepNumber: "04",
        description: {
          vi: "Giải nén gói zip vừa tải ra máy tính rồi copy toàn bộ thư mục/file bên trong vào thư mục gốc thẻ nhớ (SDCARD/). Kiểm tra trong gốc thẻ phải có thư mục trimui/, Bios/, Roms/, Saves/, Tools/, Emus/ và tệp MinUI.zip (TUYỆT ĐỐI KHÔNG giải nén MinUI.zip).",
          en: "Extract the release archive on your computer and copy all contents directly to the SD card root (SDCARD/). Confirm the root holds trimui/, Bios/, Roms/, Saves/, Tools/, Emus/, and MinUI.zip (DO NOT unzip MinUI.zip).",
        },
      },
      {
        stepNumber: "05",
        description: {
          vi: "Chép sẵn ROM và BIOS của bạn vào đúng thư mục con theo hệ máy (ví dụ Roms/Game Boy Advance (GBA)/game.gba và Bios/GBA/gba_bios.bin, Bios/PS/scph5501.bin). Bộ cài NX Redux sạch không kèm sẵn game hay BIOS.",
          en: "Preload your own games into system subfolders under Roms/ (e.g., Roms/Game Boy Advance (GBA)/) and required BIOS files under Bios/<SYSTEM>/ (NX Redux ships without ROMs or copyrighted BIOS files).",
        },
      },
      {
        stepNumber: "06",
        description: {
          vi: "Eject thẻ an toàn khỏi máy tính, gắn vào máy TrimUI đang tắt nguồn rồi bật máy. Lần khởi động đầu tiên máy sẽ tự bung MinUI.zip và chạy thêm bước Extracting / Installing gói nextui.upgrade_bluez.*.pakz để nâng cấp Bluetooth stack (BlueZ, bluez-alsa, SBC codec) vào bộ nhớ hệ thống — chờ chạy xong hoàn toàn không tắt nguồn.",
          en: "Safely eject and insert the card into your powered-off TrimUI, then boot. First startup extracts MinUI.zip and runs a one-time Extracting / Installing pass for nextui.upgrade_bluez.*.pakz to flash the upgraded BlueZ/SBC Bluetooth stack onto internal storage—do not interrupt power.",
        },
      },
      {
        stepNumber: "07",
        description: {
          vi: "Khi vào launcher 4 tab (Home, Consoles, Collections, Tools): dùng L1/R1 đổi tab, A mở game, SELECT (bấm nhanh) mở Game Switcher, START tìm kiếm nhanh, MENU (trong game) để lưu/load state và chỉnh shader. Vào Tools → Wi-Fi kết nối mạng, sau đó dùng Settings → About để cập nhật OTA hoặc Tools → Artwork Manager tải ảnh bìa.",
          en: "On the 4-tab launcher (Home, Consoles, Collections, Tools), use L1/R1 to switch tabs, A to launch, SELECT (short press) for Game Switcher, START to search, and MENU in-game for saves/shaders. Connect Wi-Fi in Settings to run Settings → About OTA updates or Tools → Artwork Manager.",
        },
      },
      {
        stepNumber: "08",
        description: {
          vi: "Khi dùng nhiều máy TrimUI khác nhau (VD: Brick và Smart Pro S), tuyệt đối không rút thẻ SD từ máy này cắm qua máy kia. Hãy mở Tools → Device Sync trên cả 2 máy qua cùng mạng Wi-Fi hoặc dây USB-C để đồng bộ Saves, Collections và ROM (bấm X bật/tắt sync ROM).",
          en: "If you own multiple TrimUI models (e.g. Brick and Smart Pro S), never swap SD cards between hardware models. Open Tools → Device Sync on both handhelds over Wi-Fi or USB-C cable to safely sync saves, collections, and optional ROMs (press X to toggle ROM sync).",
        },
      },
    ],
    installationNote: {
      vi: "Quan trọng: Không giải nén tệp MinUI.zip. Lần cài đầu có nâng cấp BlueZ vào bộ nhớ trong; nếu muốn quay về Stack Bluetooth/OS mặc định chỉ cần flash lại Stock OS (.awimg).",
      en: "Important: Never unzip MinUI.zip. First boot updates internal BlueZ Bluetooth libraries; to revert completely back to factory stack/UI, simply reflash Stock OS (.awimg).",
    },
    features: [
      {
        title: { vi: "Launcher 4 Tab & Game Switcher", en: "4-Tab UI & Game Switcher" },
        description: {
          vi: "Home, Consoles, Collections và Tools chuyển tab bằng L1/R1; bấm SELECT đổi nhanh giữa các game đang chơi.",
          en: "Home, Consoles, Collections, and Tools with L1/R1 navigation and instant SELECT Game Switcher.",
        },
      },
      {
        title: { vi: "Nâng cấp Bluetooth Stack", en: "BlueZ Bluetooth Stack" },
        description: {
          vi: "Tự động nâng cấp BlueZ, bluez-alsa và SBC codec cho tai nghe/tay cầm không dây ngay lần boot đầu.",
          en: "Automatically upgrades BlueZ, bluez-alsa, and SBC audio codec on first boot for wireless audio/pads.",
        },
      },
      {
        title: { vi: "OTA, PortMaster & Device Sync", en: "OTA, PortMaster & Device Sync" },
        description: {
          vi: "Cập nhật Wi-Fi trực tiếp trong Settings → About, tải box art và đồng bộ save giữa các máy TrimUI.",
          en: "On-device Wi-Fi OTA in Settings → About, PortMaster, Artwork Manager, and multi-handheld Device Sync.",
        },
      },
    ],
    systemRequirements: {
      minimum: {
        os: {
          vi: "Nền Stock FW trước khi cài: Brick 1.1.1+ / Brick Pro 1.1.1+ / Smart Pro S 1.0.1+",
          en: "Prerequisite Stock FW: Brick 1.1.1+ / Brick Pro 1.1.1+ / Smart Pro S 1.0.1+",
        },
        processor: "TrimUI Handheld SoC",
        memory: "Thẻ microSD exFAT",
        storage: "~250 MB + Roms/Bios",
      },
    },
    faq: [
      {
        question: {
          vi: "NX Redux có chạy chung thẻ với Stock OS không, hay là Custom OS độc lập?",
          en: "Does NX Redux run inside Stock OS or is it a standalone Custom OS?",
        },
        answer: {
          vi: "NX Redux là Custom Firmware (CFW / Custom OS) độc lập khởi động thay cho launcher mặc định của TrimUI ngay khi gắn thẻ nhớ chứa bộ cài. Để quay lại Stock OS, chỉ cần gắn thẻ FAT32 chạy Stock OS (hoặc flash lại .awimg nếu muốn khôi phục stack Bluetooth gốc).",
          en: "NX Redux is a standalone Custom Firmware (Custom OS) that boots directly instead of the stock launcher whenever its SD card is inserted. Swap back to a Stock OS FAT32 SD card (or reflash Stock .awimg to revert internal BlueZ changes) to return to Stock OS.",
        },
      },
      {
        question: {
          vi: "Có thể cập nhật NX Redux bằng tay hoặc cài đè bản mới không?",
          en: "Can I update NX Redux manually without WiFi?",
        },
        answer: {
          vi: "Có. Với bản cập nhật thường, bạn chỉ cần vào Settings → About chọn cập nhật OTA qua Wi-Fi, hoặc tải bản release mới trên GitHub và copy tệp MinUI.zip mới (giữ nguyên nén .zip) chép đè vào thư mục gốc thẻ nhớ rồi bật máy.",
          en: "Yes. Use Settings → About for Wi-Fi OTA updates, or download the new release and copy only its MinUI.zip (without extracting) over the existing MinUI.zip at the SD root before booting.",
        },
      },
      {
        question: {
          vi: "Tại sao tuyệt đối không giải nén MinUI.zip và không đổi thẻ giữa 2 máy?",
          en: "Why must I avoid unzipping MinUI.zip or swapping SD cards between models?",
        },
        answer: {
          vi: "Trình khởi động trimui/ trên thẻ được lập trình để tự đọc, bung và cập nhật các pak hệ thống từ tệp nén MinUI.zip. Đồng thời mỗi máy (Brick, Brick Pro, Smart Pro S) có độ phân giải/driver riêng nên dùng chung thẻ sẽ gây lỗi giao diện — hãy dùng Tools → Device Sync để đồng bộ save.",
          en: "NX Redux's bootloader expects MinUI.zip compressed so it can unpack and update built-in emulator/tool paks cleanly. Also each handheld has model-specific binaries/resolutions—always use Tools → Device Sync instead of swapping cards.",
        },
      },
      {
        question: {
          vi: "Làm sao thêm Emulator hoặc Tool pak cộng đồng vào NX Redux?",
          en: "How do I add custom Emulator or Tool paks?",
        },
        answer: {
          vi: "Chép thư mục *.pak vào /Emus (theo kiến trúc máy) hoặc /Tools trên thẻ nhớ, nhưng phải đặt tên khác với các pak tích hợp sẵn để không bị bộ cập nhật NX Redux ghi đè.",
          en: "Place custom *.pak folders in /Emus (matching your model architecture) or /Tools, using unique folder names different from NX Redux's built-in paks so OTA updates don't overwrite them.",
        },
      },
    ],
    featured: true,
    popular: true,
    popularityScore: 95,
    editorialBadge: {
      vi: `Custom OS · ${nxRelease.tag}`,
      en: `Custom OS · ${nxRelease.tag}`,
    },
    status: "published",
    relatedGuideSlugs: ["huong-dan-cai-dat-nx-redux-trimui"],
    relatedResourceSlugs: ["trimui-brick-pro-stock-os", "nt-theme"],
    translations: {
      vi: {
        title: "NX Redux",
        description:
          "Custom Firmware gọn nhẹ, bật lên chơi ngay cho TrimUI Brick, Brick Pro, Smart Pro & Smart Pro S.",
        content: "Custom OS tối giản hỗ trợ Game Switcher, BlueZ, Netplay, PortMaster, Device Sync và OTA.",
        complete: true,
      },
      en: {
        title: "NX Redux",
        description:
          "Clean, pick-up-and-play custom firmware for TrimUI Brick, Brick Pro, Smart Pro & Smart Pro S.",
        content: "Minimal Custom OS launcher with Game Switcher, BlueZ, Netplay, PortMaster, Device Sync, and OTA.",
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
      vi: "Trọn bộ 3 tệp phát hành chính thức từ hai kho GitHub của TrimUI dành riêng cho mã phần cứng TG4040 (Brick Pro): firmware_brickpro v1.1.1-20260717 (gồm file flash .awimg vá lỗi lệch màn hình LCD & tối ưu cần joystick, kèm file cứu máy sd_recovery .img) và assets_brickpro v1.0.0-20260626 (chứa trọn bộ cấu trúc thẻ nhớ FAT32 gồm Apps, Emus, RetroArch, Roms, Themes mặc định).",
      en: "Complete official TrimUI release set exclusively for Brick Pro hardware code TG4040: firmware_brickpro v1.1.1-20260717 (.awimg updater fixing LCD screen offset and analog stick sensitivity, plus low-level sd_recovery .img) and assets_brickpro v1.0.0-20260626 (complete FAT32 SD base skeleton with Apps, Emus, RetroArch, Roms, and stock themes).",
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
      vi: "Stock OS · TrimUI Brick Pro (TG4040)",
      en: "Stock OS · TrimUI Brick Pro (TG4040)",
    },
    version: stockRelease.version,
    fileSize: stockRelease.fileSize,
    developer: "TrimUI Official",
    releaseDate: stockRelease.releaseDate,
    lastUpdated: "2026-11-24",
    downloadLinks: [
      {
        id: "brickpro-fw-awimg",
        label: {
          vi: `Firmware .awimg (${stockRelease.firmwareTag})`,
          en: `Firmware .awimg (${stockRelease.firmwareTag})`,
        },
        url: stockRelease.awimg.downloadUrl,
        isPlaceholder: false,
        isPrimary: true,
        fileName: stockRelease.awimg.fileName,
        manualVerificationStatus: "verified",
      },
      {
        id: "brickpro-sd-recovery",
        label: {
          vi: `SD Recovery .img (${stockRelease.firmwareTag})`,
          en: `SD Recovery .img (${stockRelease.firmwareTag})`,
        },
        url: stockRelease.sdRecovery.downloadUrl,
        isPlaceholder: false,
        isPrimary: false,
        fileName: stockRelease.sdRecovery.fileName,
        manualVerificationStatus: "verified",
      },
      {
        id: "brickpro-sd-base",
        label: {
          vi: `SD Base Assets (${stockRelease.assetsTag})`,
          en: `SD Base Assets (${stockRelease.assetsTag})`,
        },
        url: stockRelease.sdBase.downloadUrl,
        isPlaceholder: false,
        isPrimary: false,
        fileName: stockRelease.sdBase.fileName,
        manualVerificationStatus: "verified",
      },
    ],
    installationInstructions: [
      {
        stepNumber: "01",
        description: {
          vi: "Kiểm tra đúng máy là TrimUI Brick Pro (TG4040) — không dùng file của Brick thường (TG3040) hay Smart Pro (TG5040). Sao lưu toàn bộ Roms/, Bios/, Saves/ sang máy tính trước khi làm sạch thẻ nhớ.",
          en: "Confirm your handheld is strictly TrimUI Brick Pro (TG4040)—never mix TG3040 or TG5040 files. Back up existing Roms/, Bios/, and Saves/ before formatting.",
        },
      },
      {
        stepNumber: "02",
        description: {
          vi: "Sạc pin máy trên 50% và format thẻ nhớ chính sang FAT32 (MBR). Trên Windows với thẻ >= 64 GB: dùng Rufus chọn Boot selection = Non bootable, Partition scheme = MBR, File system = Large FAT32; trên macOS Disk Utility chọn Format = MS-DOS (FAT), Scheme = Master Boot Record.",
          en: "Charge battery > 50% and format your primary microSD card to FAT32 (MBR). On Windows for >= 64 GB cards use Rufus (Non bootable + MBR + Large FAT32); on macOS Disk Utility pick MS-DOS (FAT) + Master Boot Record.",
        },
      },
      {
        stepNumber: "03",
        description: {
          vi: "Tải trimui_tg4040_20260717_v1.1.1.7z (~127.1 MB), giải nén bằng 7-Zip hoặc Keka để lấy tệp .awimg rồi chép duy nhất tệp .awimg đó vào thư mục gốc (root) của thẻ FAT32 (không bỏ trong thư mục con).",
          en: "Download and extract trimui_tg4040_20260717_v1.1.1.7z (~127.1 MB), then copy the extracted .awimg file directly into the FAT32 SD card root (not inside a subfolder).",
        },
      },
      {
        stepNumber: "04",
        description: {
          vi: "Tắt hẳn nguồn TrimUI Brick Pro (đợi màn hình & đèn LED tắt hoàn toàn), gắn thẻ FAT32 chứa .awimg vào máy, sau đó nhấn giữ đồng thời phím Volume - (Giảm âm lượng) + Power cho đến khi hiện thanh tiến trình flash màu xanh lá thì thả tay.",
          en: "Power off the TrimUI Brick Pro completely, insert the FAT32 card containing .awimg, then press and hold Volume Down (-) + Power together until the green flashing progress bar appears before releasing.",
        },
      },
      {
        stepNumber: "05",
        description: {
          vi: "Đợi khoảng 2–3 phút để máy nạp xong Firmware v1.1.1-20260717 (sửa lệch LCD & tối ưu joystick) và tự khởi động vào màn hình chính. Sau đó tắt máy, cắm lại thẻ vào PC/Mac và XÓA tệp .awimg ở gốc thẻ để tránh máy tự nạp lại.",
          en: "Wait 2–3 minutes for v1.1.1-20260717 (LCD alignment + joystick sensitivity fix) to finish flashing and reboot. Afterward power off, reconnect the card to your computer, and DELETE the .awimg file from SD root.",
        },
      },
      {
        stepNumber: "06",
        description: {
          vi: "Giải nén trimui_brick_pro_tg4040_sd_base_20260626.7z (~399.2 MB) trực tiếp vào thư mục gốc thẻ FAT32 sao cho các thư mục Apps/, Emus/, RetroArch/, Roms/, Themes/ nằm thẳng ngoài root (không bị lồng trong thư mục cha trimui_brick_pro_.../). Chép lại ROM & Save của bạn.",
          en: "Extract trimui_brick_pro_tg4040_sd_base_20260626.7z (~399.2 MB) directly into the FAT32 SD root so Apps/, Emus/, RetroArch/, Roms/, and Themes/ sit at top level (not nested inside an extra wrapper folder), then restore your ROMs and saves.",
        },
      },
      {
        stepNumber: "07",
        description: {
          vi: "Cắm thẻ lại vào TrimUI Brick Pro, bật máy, vào tab Games bấm MENU → Refresh Roms để hệ thống nhận game mới. Kiểm tra lại phiên bản tại Settings → System → Device Info để xác nhận đang ở v1.1.1-20260717.",
          en: "Reinsert the card into TrimUI Brick Pro, boot into Stock OS, open Games and press MENU → Refresh Roms. Verify the installed build under Settings → System → Device Info (v1.1.1-20260717).",
        },
      },
      {
        stepNumber: "08",
        description: {
          vi: "[Cách 2 — Cứu máy khi treo logo / brick không nhận Volume - + Power]: Dùng một thẻ nhớ phụ TRỐNG (dữ liệu trên thẻ phụ sẽ bị xóa sạch), giải nén sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z lấy file .img và dùng BalenaEtcher / Rufus / Win32DiskImager flash file .img vào thẻ phụ. Gắn thẻ phụ vào máy bật nguồn bình thường cho máy tự cứu eMMC, xong tắt máy và lắp lại thẻ chính ở Bước 6.",
          en: "[Method 2 — Unbrick if stuck on logo / .awimg trigger fails]: Use a blank SPARE microSD card (all data erased), extract sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z to get the .img, and flash it onto the spare card with BalenaEtcher / Rufus / Win32DiskImager. Insert into powered-off handheld, boot to complete eMMC recovery, then swap back to your main SD Base card.",
        },
      },
    ],
    installationNote: {
      vi: "Chỉ dùng cho TrimUI Brick Pro (TG4040). Khi giải nén SD Base, hãy chắc chắn Apps/, Emus/, Roms/ nằm thẳng ở gốc thẻ FAT32 và nhớ xóa file .awimg sau khi flash xong.",
      en: "Strictly for TrimUI Brick Pro (TG4040). Ensure Apps/, Emus/, and Roms/ sit directly at the FAT32 root (not nested) and delete .awimg after flashing completes.",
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
        memory: "Thẻ nhớ FAT32 (MBR)",
        storage: "~600 MB trống",
      },
    },
    faq: [
      {
        question: {
          vi: "Khác nhau giữa .awimg, SD Base và SD Recovery .img là gì?",
          en: "What is the difference between .awimg, SD Base, and SD Recovery .img?",
        },
        answer: {
          vi: "Tệp .awimg là firmware nâng cấp/cài lại nạp vào bộ nhớ trong máy qua tổ hợp Volume - + Power. Gói SD Base chứa thư mục Apps/Emus/RetroArch/Roms trên thẻ nhớ FAT32 để chạy Stock OS. Còn SD Recovery .img là ảnh đĩa cấp thấp để boot cứu máy khi treo logo hoặc hỏng phân vùng.",
          en: ".awimg flashes the internal eMMC firmware via Volume Down + Power. SD Base populates the FAT32 microSD card with Apps, Emus, RetroArch, and Roms. SD Recovery .img is a raw bootable card image for unbricking stuck/corrupted handhelds.",
        },
      },
      {
        question: {
          vi: "Thẻ 64 GB / 128 GB trở lên trên Windows không cho format FAT32 thì làm sao?",
          en: "Windows won't let me format a 64 GB+ SD card as FAT32—what should I do?",
        },
        answer: {
          vi: "Công cụ mặc định của Windows chỉ hiện exFAT/NTFS cho thẻ trên 32 GB. Hãy tải Rufus (miễn phí), chọn ổ thẻ nhớ, Boot selection chọn 'Non bootable', Partition scheme chọn 'MBR', File system chọn 'Large FAT32' rồi bấm START.",
          en: "Windows' built-in formatter hides FAT32 on >32 GB drives. Use Rufus (Non bootable, Partition scheme: MBR, File system: Large FAT32) to format cleanly.",
        },
      },
      {
        question: {
          vi: "Cài xong nhưng vào máy bị trống trơn không thấy Apps hoặc game?",
          en: "Installed SD Base but Apps or games are missing on the handheld?",
        },
        answer: {
          vi: "Kiểm tra lại gốc thẻ FAT32 xem thư mục Apps/, Emus/, Roms/ có bị giải nén lồng thêm 1 lớp thư mục cha như trimui_brick_pro_tg4040_sd_base.../Apps/ hay không. Nếu bị lồng hãy dời toàn bộ ra thẳng gốc thẻ, rồi trên máy vào Games bấm MENU → Refresh Roms.",
          en: "Check that Apps/, Emus/, and Roms/ are directly on the FAT32 root rather than nested inside trimui_brick_pro_tg4040_sd_base.../. Move them to root if nested, then run MENU → Refresh Roms.",
        },
      },
      {
        question: {
          vi: "Đang dùng NX Redux / Custom OS có dùng gói này quay về Stock OS được không?",
          en: "Can I use this package to go back to Stock OS from NX Redux / CFW?",
        },
        answer: {
          vi: "Được. Hãy flash lại tệp .awimg v1.1.1 bằng thẻ FAT32 (nhằm đưa Bluetooth stack & hệ thống về nguyên bản) rồi giải nén gói SD Base v1.0.0 vào thẻ nhớ FAT32 (lưu ý NX Redux dùng exFAT, còn Stock OS dùng FAT32).",
          en: "Yes. Reflashing the v1.1.1 .awimg restores internal firmware and Bluetooth libraries to factory state, and extracting the FAT32 SD Base restores stock launcher apps and folders.",
        },
      },
    ],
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
