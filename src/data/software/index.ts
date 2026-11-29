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
        title: {
          vi: "Tải gói phát hành chính thức mới nhất",
          en: "Download the latest release archive",
        },
        description: {
          vi: `Tải tệp \`${ntRelease.fileName}\` (**${ntRelease.fileSize}**) trực tiếp từ nút **GitHub Release** ở cột bên phải.`,
          en: `Download \`${ntRelease.fileName}\` (**${ntRelease.fileSize}**) from the verified **GitHub Release** link on the right.`,
        },
      },
      {
        stepNumber: "02",
        title: {
          vi: "Giải nén đúng đường dẫn vào thẻ nhớ",
          en: "Extract to the SD card Apps directory",
        },
        description: {
          vi: "Giải nén vào thư mục `Apps` trên thẻ nhớ sao cho đúng cấu trúc `SDCARD/Apps/NT_Theme/` (chứa `config.json`, `icon.png`, `launch.sh`).",
          en: "Extract into the `Apps` folder on your SD card matching `SDCARD/Apps/NT_Theme/` (containing `config.json`, `icon.png`, `launch.sh`).",
        },
      },
      {
        stepNumber: "03",
        title: {
          vi: "Kết nối Wi-Fi và mở ứng dụng trên máy",
          en: "Connect Wi-Fi and launch NT Theme",
        },
        description: {
          vi: "Bật **TrimUI Brick Pro**, kết nối Wi-Fi trong **Settings**, sau đó mở `Apps → NT Theme`.",
          en: "Boot **TrimUI Brick Pro**, connect Wi-Fi in **Settings**, then open `Apps → NT Theme`.",
        },
      },
      {
        stepNumber: "04",
        title: {
          vi: "Tùy chỉnh Âm thanh Theme (BGM) & sao lưu gốc",
          en: "Configure Theme Audio (BGM) safely",
        },
        description: {
          vi: "Bấm `START` → **Âm thanh Theme** để tắt nhạc nền **BGM** hoặc toàn bộ âm thanh trên mọi theme (hệ thống tự **sao lưu nhạc gốc** để bật lại bất kỳ lúc nào & tự áp dụng cho theme tải mới).",
          en: "Press `START` → **Theme Audio** to mute background **BGM** or all sound non-destructively (keeps **lossless audio backups** and auto-applies to newly downloaded themes).",
        },
      },
      {
        stepNumber: "05",
        title: {
          vi: "Phím điều khiển & cập nhật OTA nhanh",
          en: "Controls & Wi-Fi OTA updates",
        },
        description: {
          vi: "`D-Pad` chọn mục · `A` cài/áp dụng · `B` quay lại · `X` gỡ theme · `Y` **đồng bộ thẻ nhớ & làm mới kho** · `L1`/`R1` đổi tab · `SELECT` đảo A/B · `START` mở **Cài đặt & OTA** · `MENU` thoát.",
          en: "`D-Pad` navigate · `A` install/apply · `B` back · `X` uninstall · `Y` **sync SD & refresh store** · `L1`/`R1` switch tabs · `SELECT` swap A/B · `START` **Settings & OTA** · `MENU` exit.",
        },
      },
    ],
    installationNote: {
      vi: "**Lưu ý:** Không giải nén bị lồng 2 lớp thư mục `Apps/NT_Theme/NT_Theme/`. Nếu gặp lỗi đồng bộ, bấm phím `Y` trong ứng dụng.",
      en: "**Note:** Do not double-nest folders as `Apps/NT_Theme/NT_Theme/`. Press `Y` inside the app anytime to clean and resync SD folders.",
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
        title: {
          vi: "Kiểm tra & nâng Stock Firmware tối thiểu",
          en: "Verify minimum Stock Firmware prerequisite",
        },
        description: {
          vi: "Vào `Settings → System → Device Info` trên máy gốc, đảm bảo đạt mức tối thiểu: **Brick / Brick Hammer** `>= 1.1.1`, **Brick Pro** `1.1.1` hoặc `1.1.2`, **Smart Pro S** `1.0.1` hoặc `1.0.2` (**Smart Pro** `>= 1.1.1`). Firmware cũ hơn sẽ thiếu thư viện âm thanh & Bluetooth.",
          en: "Check `Settings → System → Device Info` and confirm at least: **Brick / Brick Hammer** `>= 1.1.1`, **Brick Pro** `1.1.1` or `1.1.2`, **Smart Pro S** `1.0.1` or `1.0.2` (**Smart Pro** `>= 1.1.1`). Older firmware lacks required libraries.",
        },
      },
      {
        stepNumber: "02",
        title: {
          vi: "Format thẻ microSD sang định dạng exFAT",
          en: "Format your microSD card as exFAT",
        },
        description: {
          vi: "Dùng thẻ chính hãng và format sang **`exFAT`** (ưu tiên thay FAT32 để chép ROM `> 4 GB` ổn định). Trên **Windows**: `Format → exFAT`; trên **macOS**: mở `Disk Utility → Erase → Format: ExFAT` (`Scheme: Master Boot Record`).",
          en: "Use a branded card formatted as **`exFAT`** (preferred over FAT32 for `> 4 GB` ROMs). On **Windows**: `Format → exFAT`; on **macOS**: `Disk Utility → Erase → Format: ExFAT` (`Master Boot Record`).",
        },
      },
      {
        stepNumber: "03",
        title: {
          vi: "Tải đúng tệp .zip theo dòng máy TrimUI",
          en: "Download the model-specific archive",
        },
        description: {
          vi: "Chọn đúng gói ở cột tải bên phải: `brickpro.zip` (**Brick Pro**), `brick.zip` (**Brick / Hammer**), `smartpros.zip` (**Smart Pro S**), `smartpro.zip` (**Smart Pro**). **Không dùng lẫn** gói giữa các dòng máy.",
          en: "Download the exact archive on the right: `brickpro.zip` (**Brick Pro**), `brick.zip` (**Brick / Hammer**), `smartpros.zip` (**Smart Pro S**), `smartpro.zip` (**Smart Pro**). Releases are **not interchangeable**.",
        },
      },
      {
        stepNumber: "04",
        title: {
          vi: "Chép toàn bộ ra gốc thẻ nhớ — giữ nguyên MinUI.zip",
          en: "Copy files to SD root — keep MinUI.zip zipped",
        },
        description: {
          vi: "Giải nén gói zip vừa tải trên máy tính rồi copy toàn bộ vào gốc thẻ (`SDCARD/`), gồm `trimui/`, `Bios/`, `Roms/`, `Saves/`, `Tools/`, `Emus/` và tệp `MinUI.zip`. **TUYỆT ĐỐI KHÔNG giải nén `MinUI.zip`.**",
          en: "Extract the release archive on your computer and copy everything to SD root (`SDCARD/`), including `trimui/`, `Bios/`, `Roms/`, `Saves/`, `Tools/`, `Emus/`, and `MinUI.zip`. **DO NOT unzip `MinUI.zip`.**",
        },
      },
      {
        stepNumber: "05",
        title: {
          vi: "Chép sẵn ROM và BIOS đúng thư mục hệ máy",
          en: "Preload your ROM and BIOS subfolders",
        },
        description: {
          vi: "Chép game vào `Roms/<Hệ máy>/` (VD: `Roms/Game Boy Advance (GBA)/game.gba`) và BIOS vào `Bios/<HỆ>/` (VD: `Bios/GBA/gba_bios.bin`, `Bios/PS/scph5501.bin`). Bộ cài sạch không kèm sẵn ROM/BIOS.",
          en: "Add games to `Roms/<Console>/` (e.g. `Roms/Game Boy Advance (GBA)/`) and BIOS files to `Bios/<SYSTEM>/` (clean build omits ROMs and copyrighted BIOS files).",
        },
      },
      {
        stepNumber: "06",
        title: {
          vi: "Khởi động lần đầu & nâng cấp Bluetooth stack",
          en: "First boot & BlueZ Bluetooth stack upgrade",
        },
        description: {
          vi: "Eject thẻ an toàn, cắm vào máy đang tắt nguồn rồi bật máy. Chờ **1–3 phút** để trình cài bung `MinUI.zip` và chạy bước `Extracting / Installing` gói `nextui.upgrade_bluez.*.pakz` nâng cấp **BlueZ / SBC codec** vào bộ nhớ trong — **không tắt nguồn giữa chừng**.",
          en: "Safely eject, insert into your powered-off TrimUI, and boot. Wait **1–3 minutes** while it unpacks `MinUI.zip` and installs `nextui.upgrade_bluez.*.pakz` (**BlueZ / SBC codec** onto internal storage)—**do not power off**.",
        },
      },
      {
        stepNumber: "07",
        title: {
          vi: "Phím tắt 4 tab, Box Art & cập nhật OTA Wi-Fi",
          en: "Launcher shortcuts, Artwork & Wi-Fi OTA",
        },
        description: {
          vi: "`L1`/`R1` chuyển tab (`Home · Consoles · Collections · Tools`) · `A` mở game · `SELECT` **Game Switcher** · `START` tìm kiếm · `MENU` lưu/thoát game. Vào `Settings → Wi-Fi` để dùng `Settings → About` (**OTA**) hoặc `Tools → Artwork Manager`.",
          en: "`L1`/`R1` switch tabs (`Home · Consoles · Collections · Tools`) · `A` launch · `SELECT` **Game Switcher** · `START` search · `MENU` in-game menu. Enable Wi-Fi for `Settings → About` (**OTA**) and `Tools → Artwork Manager`.",
        },
      },
      {
        stepNumber: "08",
        title: {
          vi: "Đồng bộ nhiều máy qua Device Sync (không đổi thẻ)",
          en: "Sync multiple handhelds with Device Sync",
        },
        description: {
          vi: "Nếu sở hữu nhiều model TrimUI (VD: **Brick** và **Smart Pro S**), **không rút thẻ SD cắm sang dòng máy khác**. Hãy mở `Tools → Device Sync` trên cả 2 máy qua Wi-Fi hoặc cáp USB-C (`X` bật/tắt sync ROM) để đồng bộ Saves & Collections.",
          en: "Own two TrimUI models (e.g. **Brick** & **Smart Pro S**)? **Never swap SD cards between models.** Open `Tools → Device Sync` on both over Wi-Fi or USB-C (`X` toggles ROM sync) to transfer saves & collections.",
        },
      },
    ],
    installationNote: {
      vi: "**Quan trọng:** Không giải nén tệp `MinUI.zip`. Lần cài đầu có nâng cấp **BlueZ** vào bộ nhớ trong; nếu muốn quay về Stack Bluetooth/OS mặc định chỉ cần flash lại Stock OS (`.awimg`).",
      en: "**Important:** Never unzip `MinUI.zip`. First boot updates internal **BlueZ** Bluetooth libraries; to revert completely back to factory stack/UI, simply reflash Stock OS (`.awimg`).",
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
        title: {
          vi: "Kiểm tra đúng mã máy TG4040 & sao lưu dữ liệu",
          en: "Confirm TG4040 hardware & back up data",
        },
        description: {
          vi: "Chỉ sử dụng cho **TrimUI Brick Pro (`TG4040`)** — tuyệt đối không dùng file của Brick thường (`TG3040`) hay Smart Pro (`TG5040`). Hãy sao lưu toàn bộ `Roms/`, `Bios/`, `Saves/` ra máy tính trước khi format thẻ.",
          en: "Strictly for **TrimUI Brick Pro (`TG4040`)**—never mix `TG3040` or `TG5040` files. Back up existing `Roms/`, `Bios/`, and `Saves/` to your PC/Mac before formatting.",
        },
      },
      {
        stepNumber: "02",
        title: {
          vi: "Sạc pin > 50% & Format thẻ sang FAT32 (MBR)",
          en: "Charge > 50% & format microSD as FAT32 (MBR)",
        },
        description: {
          vi: "Với thẻ `>= 64 GB` trên **Windows**, mở **Rufus** chọn `Non bootable` + `Partition scheme: MBR` + `File system: Large FAT32`. Trên **macOS**, mở `Disk Utility → Erase → Format: MS-DOS (FAT)` (`Scheme: Master Boot Record`).",
          en: "For `>= 64 GB` cards on **Windows**, use **Rufus** set to `Non bootable`, `Partition scheme: MBR`, and `File system: Large FAT32`. On **macOS**, use `Disk Utility → MS-DOS (FAT)` + `Master Boot Record`.",
        },
      },
      {
        stepNumber: "03",
        title: {
          vi: "Giải nén và chép file .awimg ra gốc thẻ FAT32",
          en: "Extract & copy .awimg file to FAT32 root",
        },
        description: {
          vi: "Tải `trimui_tg4040_20260717_v1.1.1.7z` (**127.1 MB**), giải nén bằng `7-Zip` hoặc `Keka` lấy tệp `.awimg` và chép **duy nhất** tệp `.awimg` đó thẳng ra thư mục gốc thẻ FAT32 (không bỏ vào thư mục con).",
          en: "Extract `trimui_tg4040_20260717_v1.1.1.7z` (**127.1 MB**) via `7-Zip` or `Keka`, then copy **only** the extracted `.awimg` file directly into the FAT32 SD card root.",
        },
      },
      {
        stepNumber: "04",
        title: {
          vi: "Kích hoạt chế độ Flash bằng Volume - + Power",
          en: "Trigger firmware flash via Volume Down + Power",
        },
        description: {
          vi: "**Tắt hẳn nguồn máy** (chờ màn hình & đèn LED tắt hoàn toàn), gắn thẻ FAT32 chứa `.awimg`, rồi nhấn giữ đồng thời `Volume -` + `Power` cho đến khi hiện **thanh tiến trình màu xanh lá** mới thả tay.",
          en: "**Power off completely** (wait for screen & LEDs to turn dark), insert the FAT32 card, and hold `Volume -` + `Power` together until the **green flashing progress bar** appears.",
        },
      },
      {
        stepNumber: "05",
        title: {
          vi: "Đợi nạp xong Firmware & XÓA tệp .awimg",
          en: "Wait for reboot & DELETE the .awimg file",
        },
        description: {
          vi: "Đợi **2–3 phút** để máy flash xong `v1.1.1-20260717` (sửa lệch LCD & cân chỉnh joystick) và tự khởi động lại. Sau đó tắt máy, cắm thẻ lại vào PC/Mac và **XÓA tệp `.awimg`** ở gốc thẻ để tránh flash lại.",
          en: "Wait **2–3 minutes** for `v1.1.1-20260717` (LCD alignment & joystick fix) to finish and reboot. Then power off, reconnect the SD card, and **DELETE `.awimg`** from the root.",
        },
      },
      {
        stepNumber: "06",
        title: {
          vi: "Giải nén gói SD Base thẳng vào gốc thẻ nhớ",
          en: "Extract SD Base assets straight to SD root",
        },
        description: {
          vi: "Giải nén `trimui_brick_pro_tg4040_sd_base_20260626.7z` (**399.2 MB**) trực tiếp vào gốc thẻ FAT32 sao cho `Apps/`, `Emus/`, `RetroArch/`, `Roms/`, `Themes/` nằm thẳng ngoài root (**không lồng thêm thư mục cha**). Chép lại ROM & Save của bạn.",
          en: "Extract `trimui_brick_pro_tg4040_sd_base_20260626.7z` (**399.2 MB**) directly onto FAT32 root so `Apps/`, `Emus/`, `RetroArch/`, `Roms/`, and `Themes/` sit at top level (**avoid nesting**), then restore your ROMs & saves.",
        },
      },
      {
        stepNumber: "07",
        title: {
          vi: "Quét lại thư viện & kiểm tra phiên bản Stock OS",
          en: "Refresh ROM list & verify Firmware version",
        },
        description: {
          vi: "Gắn thẻ lại vào Brick Pro, bật nguồn → vào tab **Games** bấm `MENU → Refresh Roms`. Kiểm tra xác nhận phiên bản tại `Settings → System → Device Info` (`v1.1.1-20260717`).",
          en: "Insert the card back into Brick Pro, boot into Stock OS, open **Games**, and run `MENU → Refresh Roms`. Verify `v1.1.1-20260717` in `Settings → System → Device Info`.",
        },
      },
      {
        stepNumber: "08",
        title: {
          vi: "[Cách 2] Cứu máy bằng SD Recovery (.img) nếu bị Brick",
          en: "[Method 2] Unbrick stuck device using SD Recovery (.img)",
        },
        description: {
          vi: "Nếu máy treo logo hoặc không nhận `Volume - + Power`: dùng một **thẻ phụ TRỐNG** (sẽ bị xóa sạch), giải nén `sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z` lấy file `.img` rồi flash lên thẻ phụ bằng **BalenaEtcher** / **Rufus** / **Win32DiskImager**. Gắn thẻ phụ bật máy chờ cứu xong, rồi tắt máy thay lại thẻ chính ở Bước 6.",
          en: "If stuck on logo or `.awimg` fails: extract `sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z` to get `.img`, flash it onto a **blank SPARE card** via **BalenaEtcher** / **Rufus** / **Win32DiskImager**, boot from that card to restore internal eMMC, then swap back to your main SD Base card.",
        },
      },
    ],
    installationNote: {
      vi: "**Lưu ý:** Chỉ dùng cho TrimUI Brick Pro (`TG4040`). Khi giải nén SD Base, hãy chắc chắn `Apps/`, `Emus/`, `Roms/` nằm thẳng ở gốc thẻ FAT32 và nhớ **xóa file `.awimg`** sau khi flash xong.",
      en: "**Note:** Strictly for TrimUI Brick Pro (`TG4040`). Ensure `Apps/`, `Emus/`, and `Roms/` sit directly at the FAT32 root (not nested) and **delete `.awimg`** after flashing completes.",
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
