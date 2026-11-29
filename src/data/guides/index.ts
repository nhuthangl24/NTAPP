import type { GuideItem } from "@/types/guide";
import releases from "../releases.json" with { type: "json" };

const ntRelease = releases["nt-theme"];

export const GUIDE_ITEMS: GuideItem[] = [
  {
    id: "gd-nx-redux-install",
    slug: "huong-dan-cai-dat-nx-redux-trimui",
    title: {
      vi: "Hướng dẫn cài đặt NX Redux (Custom Firmware) cho máy TrimUI",
      en: "Getting Started: Installing NX Redux CFW on TrimUI Handhelds",
    },
    description: {
      vi: "Hướng dẫn từ A-Z theo tài liệu chính thức NX Redux: kiểm tra Stock Firmware tối thiểu, format exFAT, giữ nguyên MinUI.zip, nâng cấp Bluetooth và cập nhật OTA.",
      en: "Complete guide from official NX Redux docs: minimum stock firmware check, exFAT setup, keeping MinUI.zip intact, Bluetooth stack upgrade, and OTA updates.",
    },
    thumbnail: {
      id: "gd-nx-redux-thumb",
      src: "/images/guides/nx-redux-cover.jpg",
      alt: {
        vi: "Máy TrimUI Brick và Smart Pro S chạy giao diện NX Redux",
        en: "TrimUI Brick and Smart Pro S running NX Redux",
      },
      accentVariant: "bar",
      accentSize: "lg",
    },
    category: "install-download",
    tags: ["nx-redux", "custom-os", "cfw", "trimui", "brick-pro", "brick", "exfat"],
    author: "nx-redux · Biên tập NTAPP",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingTime: 8,
    featured: true,
    status: "published",
    content: {
      vi: [
        {
          type: "heading",
          id: "gioi-thieu-nx-redux",
          level: 2,
          text: "1. NX Redux là gì & Thiết bị được hỗ trợ",
        },
        {
          type: "paragraph",
          text: "NX Redux (nhánh phát triển từ NextUI / MinUI) là bản Custom Firmware (Custom OS) độc lập dành cho máy chơi game cầm tay TrimUI. Khác với bộ theme chạy ké trên Stock OS, NX Redux thay thế toàn bộ launcher gốc bằng giao diện tối giản tập trung vào trải nghiệm bật máy chơi ngay: Quick Resume, Game Switcher chuyển nhanh giữa các game, RetroAchievements, Netplay, PortMaster, Artwork Manager, Device Sync và cập nhật OTA qua WiFi.",
        },
        {
          type: "list",
          items: [
            "TrimUI Brick — Yêu cầu Stock Firmware tối thiểu trước khi cài: 1.1.1",
            "TrimUI Brick Hammer — Yêu cầu Stock Firmware tối thiểu: 1.1.1",
            "TrimUI Brick Pro (TG4040) — Yêu cầu Stock Firmware tối thiểu: 1.1.1 hoặc 1.1.2",
            "TrimUI Smart Pro S — Yêu cầu Stock Firmware tối thiểu: 1.0.1 hoặc 1.0.2",
            "TrimUI Smart Pro (TG5040) — Tối thiểu 1.1.1 (tương thích về mặt lý thuyết, chưa có máy kiểm thử chính thức)",
          ],
        },
        {
          type: "warning",
          text: "Cảnh báo quan trọng: Mỗi bản zip (brick, brickpro, smartpro, smartpros) được đóng gói riêng theo phần cứng và độ phân giải màn hình nên KHÔNG thể dùng lẫn. Tuyệt đối không rút thẻ SD đã cài từ máy này cắm sang dòng máy khác — hãy dùng Tools → Device Sync để đồng bộ save/cài đặt.",
        },
        {
          type: "heading",
          id: "chuan-bi-nx-redux",
          level: 2,
          text: "2. Chuẩn bị trước khi cài đặt & Format exFAT",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              title: "Kiểm tra phiên bản Stock Firmware gốc",
              text: "Vào `Settings → System → Device Info` trên Stock OS. Nếu thấp hơn bảng ở mục 1, hãy **flash nâng Stock Firmware trước** vì NX Redux phụ thuộc vào thư viện hệ thống mới của TrimUI.",
            },
            {
              number: "02",
              title: "Sao lưu dữ liệu trên thẻ microSD",
              text: "Chuẩn bị thẻ chính hãng (`SanDisk`, `Samsung`, `Lexar`...) và sao lưu toàn bộ `Roms/` và `Saves/` sang máy tính trước khi format.",
            },
            {
              number: "03",
              title: "Format thẻ nhớ sang định dạng exFAT",
              text: "**Windows**: nhấp chuột phải vào thẻ → `Format` → `File system: exFAT` → `Allocation unit size: Default` → **Start**. **macOS**: mở `Disk Utility` → chọn đúng ổ thẻ vật lý → `Erase` → `Format: ExFAT`, `Scheme: Master Boot Record`.",
            },
            {
              number: "04",
              title: "Tải đúng tệp zip theo model máy",
              text: "Chọn đúng bản `NXRedux-v2.5.1-<model>.zip` khớp phần cứng (`brickpro.zip` cho Brick Pro, `brick.zip` cho Brick/Hammer, `smartpros.zip` cho Smart Pro S, `smartpro.zip` cho Smart Pro).",
            },
          ],
        },
        {
          type: "heading",
          id: "cai-dat-nx-redux",
          level: 2,
          text: "3. Các bước cài đặt chi tiết & Chép BIOS / ROM",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              title: "Giải nén gói zip ra thư mục tạm",
              text: "Giải nén tệp `NXRedux-v2.5.1-<model>.zip` vào một thư mục tạm trên máy tính.",
            },
            {
              number: "02",
              title: "Chép toàn bộ ra gốc thẻ — giữ nguyên MinUI.zip",
              text: "Copy toàn bộ bên trong ra thư mục gốc (`root`) của thẻ `exFAT`: gồm `trimui/`, `Bios/`, `Roms/`, `Saves/`, `Tools/`, `Emus/` và `MinUI.zip`. **TUYỆT ĐỐI KHÔNG giải nén `MinUI.zip`.**",
            },
            {
              number: "03",
              title: "Chép BIOS và ROM vào đúng thư mục hệ máy",
              text: "Đặt BIOS đúng tên trong `Bios/` (VD: `Bios/GBA/gba_bios.bin`, `Bios/PS/scph5501.bin`) và chép game vào `Roms/<Hệ máy>/` (VD: `Roms/Game Boy Advance (GBA)/`).",
            },
            {
              number: "04",
              title: "Eject an toàn và bật máy từ trạng thái tắt hẳn",
              text: "Bấm **Eject** thẻ nhớ trên PC/Mac, gắn vào máy TrimUI đang tắt hoàn toàn, sau đó nhấn `Power` để khởi động.",
            },
            {
              number: "05",
              title: "Chờ lần boot đầu nâng cấp Bluetooth stack",
              text: "Kiên nhẫn đợi **1–3 phút** để hệ thống bung `MinUI.zip` và chạy bước `Extracting / Installing` gói `nextui.upgrade_bluez.*.pakz` — **không tắt nguồn giữa chừng**.",
            },
          ],
        },
        {
          type: "code",
          language: "text",
          filename: "Cấu trúc thư mục gốc thẻ nhớ exFAT chuẩn",
          code: `SDCARD (exFAT)/
├── Bios/
│   ├── GBA/
│   └── PS/
├── Emus/
├── Roms/
│   └── Game Boy Advance (GBA)/
├── Saves/
├── Tools/
├── trimui/
└── MinUI.zip   <-- TUYỆT ĐỐI KHÔNG GIẢI NÉN FILE NÀY`,
        },
        {
          type: "note",
          title: "Cơ chế nâng cấp Bluetooth Stack (nextui.upgrade_bluez)",
          text: "Gói nextui.upgrade_bluez.*.pakz ở lần khởi động đầu sẽ nâng cấp BlueZ, bluez-alsa và codec SBC thẳng vào phân vùng hệ thống trên máy (eMMC), giúp tai nghe/tay cầm Bluetooth ổn định hơn. Bước này chỉ chạy một lần; nếu muốn khôi phục stack Bluetooth gốc của hãng, chỉ cần flash lại file .awimg Stock Firmware.",
        },
        {
          type: "heading",
          id: "cap-nhat-va-su-dung",
          level: 2,
          text: "4. Phím tắt, Device Sync & Cập nhật OTA",
        },
        {
          type: "list",
          items: [
            "Điều hướng 4 tab (Home, Consoles, Collections, Tools): dùng L1 / R1 chuyển tab, A mở mục hoặc game, B quay lại, START tìm kiếm toàn thư viện game, SELECT (bấm nhanh) mở Game Switcher.",
            "Trong khi chơi game: bấm phím MENU để mở bảng Save State, Load State, chỉnh tỷ lệ màn hình, shader, fast-forward hoặc thoát game.",
            "Tải ảnh bìa (Box Art): kết nối Wi-Fi trong Settings rồi mở Tools → Artwork Manager để tải ảnh bìa cho kho ROM.",
            "Cập nhật OTA qua Wi-Fi: mở Settings → About; máy sẽ tự kiểm tra bản mới, tải về và cài đặt trực tiếp không cần rút thẻ.",
            "Cập nhật thủ công: tải gói release mới, chỉ cần copy đè tệp MinUI.zip (vẫn giữ nguyên nén .zip) vào gốc thẻ nhớ chứa ROM rồi bật máy; toàn bộ Emulator & Tool pak mặc định tự cập nhật theo.",
            "Đồng bộ nhiều máy (Device Sync): mở Tools → Device Sync trên cả hai máy TrimUI (qua cùng Wi-Fi hoặc cắm cáp USB-C), bấm X bật/tắt sync ROM rồi bấm A Start để đồng bộ non-destructive save state & collection.",
            "Cài thêm pak cộng đồng: chép *.pak vào /Emus hoặc /Tools với tên khác các pak mặc định để không bị ghi đè khi update.",
          ],
        },
        {
          type: "heading",
          id: "quay-ve-stock-os",
          level: 2,
          text: "5. Cách quay về Stock OS khi cần",
        },
        {
          type: "paragraph",
          text: "Do NX Redux nằm trên thẻ exFAT riêng nên hệ điều hành trên máy vẫn còn nguyên: muốn chạy Stock OS chỉ cần lắp thẻ microSD FAT32 chứa bộ SD Base Stock OS vào. Nếu muốn đưa cả phân vùng Bluetooth/eMMC về nguyên bản nhà máy sau bước upgrade_bluez, hãy làm theo hướng dẫn flash lại Stock Firmware (.awimg) ở bài viết Stock OS TrimUI Brick Pro.",
        },
        {
          type: "heading",
          id: "tai-nx-redux",
          level: 2,
          text: "6. Tải xuống NX Redux v2.5.1",
        },
        {
          type: "relatedDownload",
          resourceSlug: "nx-redux-handheld",
          section: "software",
        },
      ],
      en: [
        {
          type: "heading",
          id: "supported-devices",
          level: 2,
          text: "1. What is NX Redux & Supported Devices",
        },
        {
          type: "paragraph",
          text: "NX Redux (descended from NextUI / MinUI) is a standalone Custom Firmware (Custom OS) built for TrimUI retro handhelds. Rather than modifying the stock frontend, it boots its own lightweight launcher focused on pick-up-and-play speed, featuring Quick Resume, Game Switcher, RetroAchievements, Netplay, PortMaster, Artwork Manager, cross-device sync, and Wi-Fi OTA updates.",
        },
        {
          type: "list",
          items: [
            "TrimUI Brick — Minimum Stock Firmware: 1.1.1",
            "TrimUI Brick Hammer — Minimum Stock Firmware: 1.1.1",
            "TrimUI Brick Pro (TG4040) — Minimum Stock Firmware: 1.1.1 or 1.1.2",
            "TrimUI Smart Pro S — Minimum Stock Firmware: 1.0.1 or 1.0.2",
            "TrimUI Smart Pro (TG5040) — Minimum 1.1.1 (works in theory, unconfirmed without test device)",
          ],
        },
        {
          type: "warning",
          text: "Important: Each release zip (brick, brickpro, smartpro, smartpros) is tailored to specific hardware/display layouts and is NOT interchangeable. Never swap an installed SD card between different TrimUI models—use Tools → Device Sync instead.",
        },
        {
          type: "heading",
          id: "before-install",
          level: 2,
          text: "2. Prerequisites & Formatting microSD as exFAT",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              title: "Check your current Stock Firmware version",
              text: "Open `Settings → System → Device Info` on Stock OS. If older than the minimums in Section 1, **flash official Stock Firmware first** because NX Redux depends on updated system libraries.",
            },
            {
              number: "02",
              title: "Back up existing card contents",
              text: "Use a reliable branded microSD card and back up any existing `Roms/` and `Saves/` folders before formatting.",
            },
            {
              number: "03",
              title: "Format microSD card as exFAT",
              text: "Format the card to **`exFAT`** (preferred over FAT32): **Windows** right-click → `Format → exFAT`; **macOS** `Disk Utility` erase physical drive as `ExFAT` with `Master Boot Record (MBR)`.",
            },
            {
              number: "04",
              title: "Download the model-specific v2.5.1 zip",
              text: "Pick the exact zip matching your model (for example `NXRedux-v2.5.1-brickpro.zip` for **TrimUI Brick Pro**).",
            },
          ],
        },
        {
          type: "heading",
          id: "installing-steps",
          level: 2,
          text: "3. Step-by-Step Installation & BIOS / ROM Setup",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              title: "Extract the downloaded zip to a temp folder",
              text: "Extract `NXRedux-v2.5.1-<model>.zip` into a temporary folder on your computer.",
            },
            {
              number: "02",
              title: "Copy everything to SD root — keep MinUI.zip zipped",
              text: "Copy `trimui/`, `Bios/`, `Roms/`, `Saves/`, `Tools/`, `Emus/`, and `MinUI.zip` directly onto your `exFAT` SD card root. **DO NOT extract `MinUI.zip`.**",
            },
            {
              number: "03",
              title: "Add BIOS & ROM files to matching subfolders",
              text: "Copy BIOS files into `Bios/` (e.g., `Bios/GBA/gba_bios.bin`, `Bios/PS/scph5501.bin`) and games into `Roms/<Console>/` (e.g., `Roms/Game Boy Advance (GBA)/`).",
            },
            {
              number: "04",
              title: "Safely eject & power on",
              text: "Safely eject the SD card, insert it into your powered-off TrimUI handheld, and press `Power`.",
            },
            {
              number: "05",
              title: "Wait for first-boot & BlueZ upgrade",
              text: "Wait **1–3 minutes** on initial boot while NX Redux unpacks `MinUI.zip` and runs `Extracting / Installing` for `nextui.upgrade_bluez.*.pakz` — **do not interrupt power**.",
            },
          ],
        },
        {
          type: "code",
          language: "text",
          filename: "exFAT SD card root layout",
          code: `SDCARD (exFAT)/
├── Bios/
│   ├── GBA/
│   └── PS/
├── Emus/
├── Roms/
│   └── Game Boy Advance (GBA)/
├── Saves/
├── Tools/
├── trimui/
└── MinUI.zip   <-- DO NOT UNZIP THIS FILE`,
        },
        {
          type: "note",
          title: "First Boot & Bluetooth Stack Upgrade (nextui.upgrade_bluez)",
          text: "On first boot, nextui.upgrade_bluez.*.pakz upgrades BlueZ, bluez-alsa, and the SBC codec directly onto internal device flash (eMMC) for improved wireless headphones/controller support. It runs once; reflashing Stock Firmware (.awimg) is the only way to revert internal partitions.",
        },
        {
          type: "heading",
          id: "updating-controls",
          level: 2,
          text: "4. Controls, Device Sync & OTA Updates",
        },
        {
          type: "list",
          items: [
            "Launcher Navigation (Home, Consoles, Collections, Tools): L1 / R1 switches tabs, A opens items/games, B goes back, START searches your library, SELECT (short tap) launches Game Switcher.",
            "In-Game Menu: Press MENU anytime for Save/Load States, scaling/shaders, fast-forward, or exiting cleanly.",
            "Artwork Scraper: Connect Wi-Fi in Settings, then run Tools → Artwork Manager to fetch box art.",
            "Wi-Fi OTA Updates: Open Settings → About to check, download, and apply firmware updates directly on-device.",
            "Manual Updates: Copy only the new release's MinUI.zip (still zipped) to the SD root and reboot; built-in Emulator & Tool paks update automatically.",
            "Device Sync: Open Tools → Device Sync on two TrimUI handhelds over Wi-Fi or USB-C cable, press X to toggle ROM payloads, and press A to sync saves, save states, and collections safely.",
            "Community Paks: Place custom *.pak bundles in /Emus or /Tools with distinct folder names so OTA updates leave them untouched.",
          ],
        },
        {
          type: "heading",
          id: "revert-to-stock",
          level: 2,
          text: "5. Reverting Back to Stock OS",
        },
        {
          type: "paragraph",
          text: "Because NX Redux runs off your exFAT SD card, inserting a FAT32 SD Base Stock OS card returns you to the stock frontend immediately. If you also want to restore factory Bluetooth/eMMC libraries modified by nextui.upgrade_bluez, simply reflash Stock OS (.awimg) as covered in our Brick Pro Stock OS guide.",
        },
        {
          type: "heading",
          id: "download-nx-redux",
          level: 2,
          text: "6. Download NX Redux v2.5.1",
        },
        {
          type: "relatedDownload",
          resourceSlug: "nx-redux-handheld",
          section: "software",
        },
      ],
    },
    tableOfContents: {
      vi: [
        { id: "gioi-thieu-nx-redux", text: "1. NX Redux & Thiết bị hỗ trợ", level: 2 },
        { id: "chuan-bi-nx-redux", text: "2. Chuẩn bị & Format exFAT", level: 2 },
        { id: "cai-dat-nx-redux", text: "3. Cài đặt, BIOS & ROM", level: 2 },
        { id: "cap-nhat-va-su-dung", text: "4. Phím tắt, Device Sync & OTA", level: 2 },
        { id: "quay-ve-stock-os", text: "5. Cách quay về Stock OS", level: 2 },
        { id: "tai-nx-redux", text: "6. Tải xuống NX Redux v2.5.1", level: 2 },
      ],
      en: [
        { id: "supported-devices", text: "1. Supported Devices", level: 2 },
        { id: "before-install", text: "2. Prerequisites & exFAT", level: 2 },
        { id: "installing-steps", text: "3. Installation, BIOS & ROMs", level: 2 },
        { id: "updating-controls", text: "4. Controls, Sync & OTA", level: 2 },
        { id: "revert-to-stock", text: "5. Reverting to Stock OS", level: 2 },
        { id: "download-nx-redux", text: "6. Download NX Redux v2.5.1", level: 2 },
      ],
    },
    relatedItems: [
      { slug: "nx-redux-handheld", section: "software" },
      { slug: "trimui-brick-pro-stock-os", section: "software" },
    ],
    relatedGuideSlugs: ["huong-dan-cai-lai-stock-os-trimui-brick-pro"],
    prevGuideSlug: "huong-dan-cai-lai-stock-os-trimui-brick-pro",
    nextGuideSlug: "huong-dan-cai-dat-va-su-dung-nt-theme",
    translations: {
      vi: {
        title: "Hướng dẫn cài đặt NX Redux (Custom Firmware) cho máy TrimUI",
        description:
          "Kiểm tra Stock Firmware tối thiểu, format exFAT, giữ nguyên MinUI.zip, nâng cấp Bluetooth, Device Sync và cập nhật OTA cho TrimUI.",
        complete: true,
      },
      en: {
        title: "Getting Started: Installing NX Redux CFW on TrimUI Handhelds",
        description:
          "Minimum stock firmware check, exFAT setup, keeping MinUI.zip intact, Bluetooth stack upgrade, Device Sync, and OTA updates.",
        complete: true,
      },
    },
  },
  {
    id: "gd-brickpro-stock-os",
    slug: "huong-dan-cai-lai-stock-os-trimui-brick-pro",
    title: {
      vi: "Hướng dẫn cài lại Stock OS cho TrimUI Brick Pro (TG4040) từ đầu",
      en: "How to Reinstall Stock OS on TrimUI Brick Pro (TG4040) from Scratch",
    },
    description: {
      vi: "Hướng dẫn khôi phục và cài mới hoàn toàn Stock OS v1.1.1-20260717 cùng gói thẻ nhớ gốc assets_brickpro (v1.0.0-20260626), bao gồm cả cách format FAT32 thẻ lớn và cứu máy bằng sd_recovery.",
      en: "Complete Stock OS v1.1.1-20260717 reinstallation and recovery guide using official trimui/firmware_brickpro and trimui/assets_brickpro packages, including large FAT32 formatting and sd_recovery.",
    },
    thumbnail: {
      id: "gd-stock-os-thumb",
      src: "/images/guides/stock-os-brickpro.svg",
      alt: {
        vi: "Sơ đồ cài đặt Stock OS TrimUI Brick Pro TG4040",
        en: "TrimUI Brick Pro TG4040 Stock OS installation diagram",
      },
      accentVariant: "bar",
      accentSize: "lg",
    },
    category: "install-download",
    tags: ["stock-os", "trimui", "brick-pro", "tg4040", "firmware", "recovery"],
    author: "Biên tập NTAPP",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingTime: 8,
    featured: true,
    status: "published",
    content: {
      vi: [
        {
          type: "heading",
          id: "cac-goi-chinh-thuc",
          level: 2,
          text: "1. Giải thích 3 tệp chính thức từ TrimUI (TG4040)",
        },
        {
          type: "paragraph",
          text: "Để cài lại hoàn toàn Stock OS cho TrimUI Brick Pro (mã phần cứng TG4040) trên thẻ nhớ trắng hoặc quay về hệ điều hành gốc từ Custom OS (như NX Redux), bạn cần kết hợp 2 kho phát hành chính thức của TrimUI là firmware_brickpro (v1.1.1-20260717 vá lỗi lệch màn hình LCD & cân chỉnh độ nhạy joystick) và assets_brickpro (v1.0.0-20260626 cung cấp thư mục nền thẻ nhớ).",
        },
        {
          type: "list",
          items: [
            "trimui_tg4040_20260717_v1.1.1.7z (~127.1 MB) — Chứa file .awimg dùng để flash firmware vào bộ nhớ eMMC trong máy qua tổ hợp phím Volume - + Power.",
            "sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z (~147.1 MB) — Chứa file ảnh đĩa .img dùng ghi lên thẻ phụ (qua Rufus/BalenaEtcher) để cứu máy khi treo logo hoặc không vào được chế độ flash .awimg.",
            "trimui_brick_pro_tg4040_sd_base_20260626.7z (~399.2 MB) — Chứa trọn bộ thư mục thẻ nhớ gốc Stock OS (Apps, Emus, RetroArch, Roms, Themes, cấu hình giả lập).",
          ],
        },
        {
          type: "warning",
          text: "Cảnh báo: Chỉ dùng đúng gói cho TrimUI Brick Pro (TG4040). Tuyệt đối không dùng nhầm firmware của Brick thường (TG3040) hay Smart Pro (TG5040) vì sẽ gây lỗi màn hình hoặc brick máy. Nhớ backup Roms/ và Saves/ trước khi format.",
        },
        {
          type: "heading",
          id: "chuan-bi-fat32",
          level: 2,
          text: "2. Chuẩn bị & Format thẻ nhớ FAT32 (kể cả thẻ 64GB+)",
        },
        {
          type: "paragraph",
          text: "Khác với NX Redux (dùng exFAT), bootloader và Stock OS của TrimUI bắt buộc đọc định dạng FAT32 chuẩn MBR. Nếu dùng thẻ từ 64 GB trở lên, công cụ format mặc định của Windows sẽ ẩn lựa chọn FAT32 — hãy làm đúng như sau:",
        },
        {
          type: "list",
          items: [
            "Trên Windows: Tải và mở phần mềm Rufus → mục Device chọn đúng thẻ nhớ → Boot selection chọn 'Non bootable' → Partition scheme chọn 'MBR' → File system chọn 'Large FAT32' → bấm START.",
            "Trên macOS: Mở Disk Utility → bấm View → Show All Devices → chọn ổ thẻ microSD cấp gốc → bấm Erase → Name đặt tùy ý (không dấu), Format chọn 'MS-DOS (FAT)', Scheme chọn 'Master Boot Record'.",
            "Dùng 7-Zip (Windows) hoặc Keka / Unarchiver (macOS) để giải nén các tệp đuôi .7z.",
          ],
        },
        {
          type: "heading",
          id: "cai-moi-awimg",
          level: 2,
          text: "3. Cách 1: Cài sạch Stock OS từ đầu (.awimg + SD Base)",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              title: "Giải nén và chép file .awimg ra gốc thẻ FAT32",
              text: "Giải nén `trimui_tg4040_20260717_v1.1.1.7z` và copy **duy nhất** tệp `.awimg` ra thư mục gốc (`root`) của thẻ microSD `FAT32` (tuyệt đối không bỏ vào thư mục con).",
            },
            {
              number: "02",
              title: "Sạc pin > 50% và tắt hẳn nguồn máy",
              text: "Đảm bảo pin **Brick Pro** trên **50%**, bấm giữ nguồn chọn `Power Off` để tắt hẳn (đợi màn hình & dải đèn LED tắt hoàn toàn).",
            },
            {
              number: "03",
              title: "Giữ Volume - + Power để kích hoạt Flash",
              text: "Cắm thẻ `FAT32` vào máy, nhấn giữ đồng thời phím `Volume -` + `Power` cho đến khi màn hình hiện Logo kèm **thanh tiến trình màu xanh lá** thì mới thả tay.",
            },
            {
              number: "04",
              title: "Đợi máy flash xong và khởi động lại",
              text: "Chờ **2–3 phút** để máy nạp xong `v1.1.1-20260717` và tự reboot. Sau đó tắt hẳn nguồn máy rồi cắm thẻ lại vào PC/Mac.",
            },
            {
              number: "05",
              title: "XÓA bỏ tệp .awimg khỏi gốc thẻ nhớ",
              text: "**XÓA** tệp `.awimg` ở thư mục gốc thẻ nhớ (nếu giữ lại máy có thể tự kích hoạt flash lại khi khởi động).",
            },
            {
              number: "06",
              title: "Giải nén gói SD Base trực tiếp vào gốc thẻ FAT32",
              text: "Giải nén `trimui_brick_pro_tg4040_sd_base_20260626.7z` thẳng vào gốc thẻ `FAT32` sao cho `Apps/`, `Emus/`, `RetroArch/`, `Roms/` nằm ngoài root (**không lồng thêm thư mục cha**).",
            },
            {
              number: "07",
              title: "Chép lại ROM/Save & bấm Refresh Roms",
              text: "Chép lại ROM & Save vào đúng thư mục con, gắn thẻ bật máy → vào tab **Games** bấm `MENU → Refresh Roms` và kiểm tra phiên bản tại `Settings → System → Device Info`.",
            },
          ],
        },
        {
          type: "code",
          language: "text",
          filename: "Cấu trúc thẻ nhớ FAT32 chuẩn sau Bước 7",
          code: `SDCARD (FAT32 · MBR)/
├── Apps/
├── Emus/
├── RetroArch/
├── Roms/
├── Themes/
└── ... (không còn file .awimg và không lồng thư mục cha)`,
        },
        {
          type: "heading",
          id: "cuu-may-sd-recovery",
          level: 2,
          text: "4. Cách 2: Cứu máy bằng thẻ SD Recovery (.img)",
        },
        {
          type: "paragraph",
          text: "Nếu TrimUI Brick Pro bị treo logo, lỗi bootloop hoặc bấm Volume - + Power không lên thanh tiến trình xanh lá, bạn cần tạo một thẻ nhớ cứu máy cấp thấp từ file .img (lưu ý dùng thẻ phụ trống vì mọi dữ liệu cũ trên thẻ đó sẽ bị ghi đè mất hết):",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              title: "Giải nén lấy ảnh đĩa .img",
              text: "Giải nén tệp `sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z` (**147.1 MB**) để lấy file `.img` bên trong.",
            },
            {
              number: "02",
              title: "Flash file .img lên thẻ microSD phụ",
              text: "Mở **BalenaEtcher**, **Rufus** hoặc **Win32DiskImager** → chọn file `.img` và chọn đúng thẻ phụ trống → bấm **Flash / Write**.",
            },
            {
              number: "03",
              title: "Cắm thẻ Recovery vào máy và bật nguồn",
              text: "Tắt hẳn nguồn (hoặc giữ `Power` **8–10 giây** để ngắt cưỡng bức nếu đang treo), gắn thẻ Recovery rồi bật máy bình thường.",
            },
            {
              number: "04",
              title: "Hoàn tất cứu máy & đổi về thẻ chính SD Base",
              text: "Đợi quá trình khôi phục eMMC tự chạy xong, sau đó tắt máy, rút thẻ Recovery ra và lắp thẻ chính chứa **SD Base** vào sử dụng bình thường.",
            },
          ],
        },
        {
          type: "heading",
          id: "xu-ly-loi-thuong-gap",
          level: 2,
          text: "5. Xử lý sự cố thường gặp",
        },
        {
          type: "list",
          items: [
            "Nhấn Volume - + Power nhưng máy chỉ vào thẳng OS bình thường: hãy tắt nguồn hoàn toàn (Power Off, không phải Sleep), rút cáp sạc ra rồi giữ trước Volume - trước 1 giây sau đó mới nhấn giữ kèm Power.",
            "Cài xong Stock OS nhưng tab Games / Apps trống trơn: do giải nén SD Base bị lồng thêm 1 lớp thư mục cha (VD: SDCARD/trimui_brick_pro.../Apps/). Hãy cắt toàn bộ thư mục con ra thẳng gốc thẻ SDCARD/ rồi chạy MENU → Refresh Roms.",
            "Từ NX Redux muốn quay về Stock OS: NX Redux dùng thẻ exFAT và đã nâng cấp BlueZ, nên hãy flash lại .awimg trên thẻ FAT32 trước rồi nạp SD Base FAT32 để mọi tính năng Bluetooth và App hoạt động chuẩn.",
          ],
        },
        {
          type: "heading",
          id: "tai-stock-os",
          level: 2,
          text: "6. Tải gói Firmware & SD Base chính thức",
        },
        {
          type: "relatedDownload",
          resourceSlug: "trimui-brick-pro-stock-os",
          section: "software",
        },
      ],
      en: [
        {
          type: "heading",
          id: "official-packages",
          level: 2,
          text: "1. Three Official TrimUI Packages Explained (TG4040)",
        },
        {
          type: "paragraph",
          text: "To reinstall Stock OS cleanly on the TrimUI Brick Pro (hardware code TG4040) on a blank SD card—or revert to stock after trying a Custom OS like NX Redux—you need files from two official TrimUI repositories: firmware_brickpro (v1.1.1-20260717 fixing LCD screen offset and analog stick sensitivity) and assets_brickpro (v1.0.0-20260626 providing the FAT32 SD base skeleton).",
        },
        {
          type: "list",
          items: [
            "trimui_tg4040_20260717_v1.1.1.7z (~127.1 MB) — Contains the .awimg firmware flashed onto internal eMMC via Volume Down + Power.",
            "sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z (~147.1 MB) — Contains a raw .img disk image flashed onto a spare card to unbrick devices stuck on bootlogo.",
            "trimui_brick_pro_tg4040_sd_base_20260626.7z (~399.2 MB) — Official Stock OS SD base structure (Apps, Emus, RetroArch, Roms, default Themes).",
          ],
        },
        {
          type: "warning",
          text: "Warning: Use ONLY TG4040 packages built for TrimUI Brick Pro. Mixing files from standard Brick (TG3040) or Smart Pro (TG5040) risks bricking or display failure. Back up your Roms/ and Saves/ first.",
        },
        {
          type: "heading",
          id: "fat32-formatting",
          level: 2,
          text: "2. Formatting Your microSD Card to FAT32 (Including 64GB+)",
        },
        {
          type: "paragraph",
          text: "Unlike NX Redux (which prefers exFAT), the TrimUI bootloader and Stock OS require FAT32 with an MBR partition table. Windows hides FAT32 on drives 64 GB and larger, so follow these exact steps:",
        },
        {
          type: "list",
          items: [
            "Windows: Open Rufus → select your microSD card → Boot selection: 'Non bootable' → Partition scheme: 'MBR' → File system: 'Large FAT32' → START.",
            "macOS: Open Disk Utility → View → Show All Devices → select the physical card root → Erase → Format: 'MS-DOS (FAT)', Scheme: 'Master Boot Record'.",
            "Use 7-Zip (Windows) or Keka / The Unarchiver (macOS) to extract .7z archives cleanly.",
          ],
        },
        {
          type: "heading",
          id: "clean-awimg-install",
          level: 2,
          text: "3. Method 1: Fresh Stock OS Install (.awimg + SD Base)",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              title: "Copy .awimg to FAT32 SD root",
              text: "Extract `trimui_tg4040_20260717_v1.1.1.7z` and copy **only** the `.awimg` file directly to your formatted `FAT32` SD card root.",
            },
            {
              number: "02",
              title: "Charge > 50% & fully power off",
              text: "Ensure battery is above **50%** and run a full **Power Off** (not Sleep — wait until screen & LEDs turn completely dark).",
            },
            {
              number: "03",
              title: "Hold Volume Down + Power to flash",
              text: "Insert the `FAT32` card, hold `Volume -` + `Power` together until the logo and **green flashing progress bar** appear, then release.",
            },
            {
              number: "04",
              title: "Wait for reboot & reconnect card",
              text: "Wait **2–3 minutes** for eMMC flashing (`v1.1.1-20260717`) and automatic reboot, then power off and plug the card back into your computer.",
            },
            {
              number: "05",
              title: "DELETE the .awimg file from SD root",
              text: "**DELETE** `.awimg` from the `FAT32` SD root so it won't re-trigger on future startups or consume space.",
            },
            {
              number: "06",
              title: "Extract SD Base straight to FAT32 root",
              text: "Extract `trimui_brick_pro_tg4040_sd_base_20260626.7z` directly into `FAT32` root so `Apps/`, `Emus/`, `RetroArch/`, `Roms/`, and `Themes/` sit at top level (**no wrapper folder**).",
            },
            {
              number: "07",
              title: "Restore ROMs & run Refresh Roms",
              text: "Restore backed-up ROMs and saves, boot into Stock OS, open **Games** and press `MENU → Refresh Roms`, then verify `v1.1.1-20260717` under `Settings → System → Device Info`.",
            },
          ],
        },
        {
          type: "code",
          language: "text",
          filename: "Expected FAT32 SD card structure after Step 7",
          code: `SDCARD (FAT32 · MBR)/
├── Apps/
├── Emus/
├── RetroArch/
├── Roms/
├── Themes/
└── ... (no .awimg left behind, no extra wrapper folder)`,
        },
        {
          type: "heading",
          id: "sd-recovery-unbrick",
          level: 2,
          text: "4. Method 2: Low-Level Unbrick via SD Recovery (.img)",
        },
        {
          type: "paragraph",
          text: "If your Brick Pro hangs on the boot logo, loops, or refuses to enter .awimg flashing mode, build a recovery card using a spare blank microSD card (all data on that card will be erased):",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              title: "Extract the raw .img recovery image",
              text: "Extract `sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z` (**147.1 MB**) to get the `.img` disk image.",
            },
            {
              number: "02",
              title: "Write .img onto a spare microSD card",
              text: "Flash `.img` directly onto your blank spare card using **BalenaEtcher**, **Rufus**, or **Win32DiskImager**.",
            },
            {
              number: "03",
              title: "Boot the handheld with Recovery card",
              text: "Force power off if stuck (hold `Power` **8–10 seconds**), insert the recovery card, and turn the device on normally.",
            },
            {
              number: "04",
              title: "Swap back to your main SD Base card",
              text: "Wait for internal eMMC restoration to complete, then power off, remove the recovery card, and insert your main `FAT32` **SD Base** card.",
            },
          ],
        },
        {
          type: "heading",
          id: "troubleshooting-stock",
          level: 2,
          text: "5. Common Troubleshooting",
        },
        {
          type: "list",
          items: [
            "Holding Volume - + Power boots normally instead of flashing: ensure the console is fully powered off (not suspended), unplug USB cables, hold Volume - one second first, then hold Power.",
            "Games or Apps show empty after extracting SD Base: you probably extracted into an extra parent folder (SDCARD/trimui_brick_pro.../Apps/). Move all subfolders directly to SDCARD/ root and run MENU → Refresh Roms.",
            "Returning from NX Redux / Custom OS: reflash the .awimg on a FAT32 card to restore factory Bluetooth/system partitions, then prepare your FAT32 SD Base card (NX Redux uses exFAT while Stock OS requires FAT32).",
          ],
        },
        {
          type: "heading",
          id: "download-stock-os",
          level: 2,
          text: "6. Download Official Stock OS Packages",
        },
        {
          type: "relatedDownload",
          resourceSlug: "trimui-brick-pro-stock-os",
          section: "software",
        },
      ],
    },
    tableOfContents: {
      vi: [
        { id: "cac-goi-chinh-thuc", text: "1. Giải thích 3 tệp (TG4040)", level: 2 },
        { id: "chuan-bi-fat32", text: "2. Format FAT32 thẻ 64GB+", level: 2 },
        { id: "cai-moi-awimg", text: "3. Cách 1: Cài Stock OS (.awimg)", level: 2 },
        { id: "cuu-may-sd-recovery", text: "4. Cách 2: Cứu máy (.img)", level: 2 },
        { id: "xu-ly-loi-thuong-gap", text: "5. Xử lý sự cố thường gặp", level: 2 },
        { id: "tai-stock-os", text: "6. Tải gói Stock OS chính thức", level: 2 },
      ],
      en: [
        { id: "official-packages", text: "1. Official Packages (TG4040)", level: 2 },
        { id: "fat32-formatting", text: "2. Formatting FAT32 (64GB+)", level: 2 },
        { id: "clean-awimg-install", text: "3. Method 1: Fresh .awimg Install", level: 2 },
        { id: "sd-recovery-unbrick", text: "4. Method 2: SD Recovery (.img)", level: 2 },
        { id: "troubleshooting-stock", text: "5. Troubleshooting", level: 2 },
        { id: "download-stock-os", text: "6. Download Stock OS Packages", level: 2 },
      ],
    },
    relatedItems: [
      { slug: "trimui-brick-pro-stock-os", section: "software" },
      { slug: "nt-theme", section: "software" },
    ],
    relatedGuideSlugs: [
      "huong-dan-cai-dat-nx-redux-trimui",
      "huong-dan-cai-dat-va-su-dung-nt-theme",
    ],
    prevGuideSlug: "huong-dan-cai-dat-va-su-dung-nt-theme",
    nextGuideSlug: "huong-dan-cai-dat-nx-redux-trimui",
    translations: {
      vi: {
        title: "Hướng dẫn cài lại Stock OS cho TrimUI Brick Pro (TG4040) từ đầu",
        description:
          "Cài mới Stock OS v1.1.1-20260717 cùng SD Base assets_brickpro và cứu máy bằng sd_recovery.",
        complete: true,
      },
      en: {
        title: "How to Reinstall Stock OS on TrimUI Brick Pro (TG4040) from Scratch",
        description:
          "Reinstall Stock OS v1.1.1-20260717 with assets_brickpro SD base and unbrick using sd_recovery.",
        complete: true,
      },
    },
  },
  {
    id: "gd-nt-theme-guide",
    slug: "huong-dan-cai-dat-va-su-dung-nt-theme",
    title: {
      vi: "Hướng dẫn cài đặt & sử dụng NT Theme cho TrimUI Brick Pro",
      en: "Installing & Using NT Theme on TrimUI Brick Pro (Stock OS)",
    },
    description: {
      vi: `Cách cài đặt gói ${ntRelease.fileName} đúng cấu trúc thẻ nhớ, tắt/bật Âm thanh Theme (BGM), thao tác phím bấm, áp dụng 9 bộ theme và cập nhật OTA qua WiFi.`,
      en: `Step-by-step SD card setup for ${ntRelease.fileName}, Theme Audio / BGM toggle, button controls, direct theme applying across 9 themes, and WiFi OTA updates.`,
    },
    thumbnail: {
      id: "gd-nt-theme-thumb",
      src: "/images/nt-theme/01-kho-theme.png",
      alt: {
        vi: `Màn hình Kho Theme của ứng dụng NT Theme ${ntRelease.tag} trên TrimUI Brick Pro`,
        en: `NT Theme ${ntRelease.tag} Theme Store UI on TrimUI Brick Pro`,
      },
      accentVariant: "bar",
      accentSize: "lg",
    },
    category: "install-download",
    tags: ["nt-theme", "trimui", "brick-pro", "stock-os", "ota", "bgm"],
    author: "nhuthangl24",
    publishedAt: "2026-11-28",
    updatedAt: ntRelease.releaseDate,
    readingTime: 5,
    featured: true,
    status: "published",
    content: {
      vi: [
        {
          type: "heading",
          id: "gioi-thieu",
          level: 2,
          text: `Tổng quan ứng dụng (${ntRelease.tag})`,
        },
        {
          type: "paragraph",
          text: `NT Theme (${ntRelease.tag}) là ứng dụng tải Theme trực tuyến, xem trước giao diện, tùy chỉnh Âm thanh Theme (BGM), áp dụng/đồng bộ trực tiếp và tự động cập nhật App (OTA) dành riêng cho TrimUI Brick Pro (Stock OS / tg5040 · 1024×768). Kho có sẵn 9 bộ theme gồm: Argentina Campeon, Messi GOAT 10, Messi Inter Miami, T1 Bard Keria, T1 Dynasty, T1 Faker, T1 Keria, Viet Nam Pride và NT Cyber Neon.`,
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
              title: `Tải gói ${ntRelease.fileName}`,
              text: `Tải tệp \`${ntRelease.fileName}\` (**${ntRelease.fileSize}**) từ bản phát hành **${ntRelease.tag}** chính thức trên GitHub.`,
            },
            {
              number: "02",
              title: "Giải nén đúng cấu trúc vào thư mục Apps",
              text: "Giải nén vào thư mục `Apps` trên thẻ nhớ sao cho cấu trúc đúng là `SDCARD/Apps/NT_Theme/`.",
            },
            {
              number: "03",
              title: "Kết nối Wi-Fi và mở NT Theme trên máy",
              text: "Bật **TrimUI Brick Pro**, kết nối Wi-Fi trong **Settings**, sau đó mở `Apps → NT Theme`.",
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
          text: "2. Phím điều khiển, Áp dụng & Âm thanh Theme",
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
            "START: Mở / Đóng màn hình Cài đặt (Âm thanh Theme, Cập nhật App OTA, Đồng bộ & Làm mới).",
            "MENU: Mở hộp thoại Thoát ứng dụng.",
          ],
        },
        {
          type: "note",
          title: "Âm thanh Theme (Tính năng mới từ v1.3.4) & Cách bật Theme",
          text: "Vào START → Cài đặt → Âm thanh Theme để tắt nhạc nền BGM hoặc tắt toàn bộ âm thanh trên mọi theme (hệ thống tự sao lưu nhạc gốc không mất dữ liệu để bật lại bất cứ lúc nào và tự áp dụng cho theme mới tải). Để bật theme: vào tab ĐÃ CÀI → chọn ÁP DỤNG THEME → bấm A.",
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
              title: "Nhận diện thông báo CÓ BẢN CẬP NHẬT MỚI",
              text: "Khi mở app có Wi-Fi và có bản mới, thanh **CÓ BẢN CẬP NHẬT MỚI** sẽ hiện ở đầu màn hình (cùng badge **CÓ BẢN MỚI** ở góc phải).",
            },
            {
              number: "02",
              title: "Bấm START → CẬP NHẬT NGAY",
              text: "Bấm `START` → chọn **Kiểm tra cập nhật App** → bấm `A` (**CẬP NHẬT NGAY**) để tự tải, giải nén và khởi động lại app.",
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
          text: `4. Tải xuống NT Theme ${ntRelease.tag}`,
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
          text: `Overview (${ntRelease.tag})`,
        },
        {
          type: "paragraph",
          text: `NT Theme (${ntRelease.tag}) is an online theme store, previewer, Theme Audio / BGM controller, direct SD applier/sync tool, and WiFi OTA app updater built specifically for TrimUI Brick Pro (Stock OS / tg5040 · 1024×768). It ships with 9 curated themes: Argentina Campeon, Messi GOAT 10, Messi Inter Miami, T1 Bard Keria, T1 Dynasty, T1 Faker, T1 Keria, Viet Nam Pride, and NT Cyber Neon.`,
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
              title: `Download ${ntRelease.fileName}`,
              text: `Download \`${ntRelease.fileName}\` (**${ntRelease.fileSize}**) from the official GitHub Release **${ntRelease.tag}**.`,
            },
            {
              number: "02",
              title: "Extract to SDCARD/Apps/NT_Theme/",
              text: "Extract it into your SD card `Apps` directory so the layout matches `SDCARD/Apps/NT_Theme/`.",
            },
            {
              number: "03",
              title: "Connect Wi-Fi and open NT Theme",
              text: "Boot your **TrimUI Brick Pro**, connect Wi-Fi in **Settings**, and launch `Apps → NT Theme`.",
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
          text: "2. Controls, Theme Audio (BGM) & Applying Themes",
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
            "START: Open / Close Settings (Theme Audio, OTA App Update, Sync & Refresh).",
            "MENU: Open exit confirmation dialog.",
          ],
        },
        {
          type: "note",
          title: "Theme Audio (New in v1.3.4) & Applying Themes",
          text: "Open START → Settings → Theme Audio to mute background BGM or mute all sound across every theme non-destructively (backs up original audio for lossless restore and auto-applies to newly downloaded themes). To activate a theme: go to INSTALLED → APPLY THEME → press A.",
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
              title: "Watch for the update banner",
              text: "When Wi-Fi is connected and a newer release exists, an **update banner and badge** appear automatically.",
            },
            {
              number: "02",
              title: "Press START → Check App Update",
              text: "Press `START` → select **Check App Update** → press `A` to download, extract, and relaunch automatically.",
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
          text: `4. Download NT Theme ${ntRelease.tag}`,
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
        { id: "gioi-thieu", text: `Tổng quan ứng dụng (${ntRelease.tag})`, level: 2 },
        { id: "cai-dat", text: "1. Hướng dẫn cài đặt lên thẻ nhớ", level: 2 },
        { id: "su-dung", text: "2. Phím điều khiển, Áp dụng & BGM", level: 2 },
        { id: "cap-nhat-ota", text: "3. Cập nhật App OTA & Xử lý lỗi", level: 2 },
        { id: "tai-lien-quan", text: `4. Tải xuống NT Theme ${ntRelease.tag}`, level: 2 },
      ],
      en: [
        { id: "overview", text: `Overview (${ntRelease.tag})`, level: 2 },
        { id: "installation", text: "1. Installing to your SD Card", level: 2 },
        { id: "controls-usage", text: "2. Controls, Audio & Applying", level: 2 },
        { id: "ota-troubleshooting", text: "3. OTA Updates & Troubleshooting", level: 2 },
        { id: "related-download", text: `4. Download NT Theme ${ntRelease.tag}`, level: 2 },
      ],
    },
    relatedItems: [{ slug: "nt-theme", section: "software" }],
    relatedGuideSlugs: [
      "huong-dan-cai-lai-stock-os-trimui-brick-pro",
      "huong-dan-cai-dat-nx-redux-trimui",
    ],
    prevGuideSlug: "huong-dan-cai-dat-nx-redux-trimui",
    nextGuideSlug: "huong-dan-cai-lai-stock-os-trimui-brick-pro",
    translations: {
      vi: {
        title: "Hướng dẫn cài đặt & sử dụng NT Theme cho TrimUI Brick Pro",
        description: `Cách cài đặt gói ${ntRelease.fileName}, tắt/bật Âm thanh Theme (BGM), thao tác phím bấm, áp dụng 9 bộ theme và cập nhật OTA.`,
        complete: true,
      },
      en: {
        title: "Installing & Using NT Theme on TrimUI Brick Pro (Stock OS)",
        description: `Step-by-step SD card setup for ${ntRelease.fileName}, Theme Audio / BGM toggle, button controls, 9 themes, and WiFi OTA updates.`,
        complete: true,
      },
    },
  },
];
