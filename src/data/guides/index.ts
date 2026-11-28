import type { GuideItem } from "@/types/guide";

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
    tags: ["nx-redux", "cfw", "trimui", "brick-pro", "brick", "exfat"],
    author: "nx-redux · Biên tập NTAPP",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingTime: 6,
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
          text: "NX Redux (phát triển từ NextUI / MinUI) là bản Custom Firmware dành cho máy chơi game cầm tay TrimUI. Nó thay thế giao diện gốc bằng launcher tối giản tập trung vào trải nghiệm bật máy là chơi ngay, kèm Game Switcher, Netplay, PortMaster, RetroAchievements và cập nhật OTA.",
        },
        {
          type: "list",
          items: [
            "TrimUI Brick — Yêu cầu Stock Firmware tối thiểu: 1.1.1",
            "TrimUI Brick Hammer — Yêu cầu Stock Firmware tối thiểu: 1.1.1",
            "TrimUI Brick Pro — Yêu cầu Stock Firmware tối thiểu: 1.1.1 hoặc 1.1.2",
            "TrimUI Smart Pro S — Yêu cầu Stock Firmware tối thiểu: 1.0.1 hoặc 1.0.2",
            "TrimUI Smart Pro — Tối thiểu 1.1.1 (tương thích về mặt lý thuyết, chưa có máy kiểm thử chính thức)",
          ],
        },
        {
          type: "warning",
          text: "Cảnh báo quan trọng: Mỗi bản zip được đóng gói riêng theo từng model máy (brick, brickpro, smartpro, smartpros) và KHÔNG thể dùng lẫn. Không được rút thẻ SD đã cài từ máy này cắm sang dòng máy khác — hãy dùng công cụ Device Sync tích hợp để đồng bộ save/cài đặt.",
        },
        {
          type: "heading",
          id: "chuan-bi-nx-redux",
          level: 2,
          text: "2. Chuẩn bị trước khi cài đặt",
        },
        {
          type: "list",
          items: [
            "Cập nhật Stock Firmware của máy lên tối thiểu phiên bản ở bảng trên (firmware cũ thiếu thư viện hệ thống sẽ làm lỗi một số tính năng).",
            "Một thẻ microSD thương hiệu uy tín được format mới sang định dạng exFAT (được NX Redux khuyên dùng).",
            "Tải đúng file release zip mới nhất (v2.5.1) theo đúng model máy của bạn tại GitHub nx-redux/nx-handheld.",
          ],
        },
        {
          type: "heading",
          id: "cai-dat-nx-redux",
          level: 2,
          text: "3. Các bước cài đặt từ đầu",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              text: "Format thẻ nhớ microSD sang định dạng exFAT.",
            },
            {
              number: "02",
              text: "Giải nén gói release zip (ví dụ NXRedux-v2.5.1-brickpro.zip) và copy toàn bộ vào thư mục gốc (root) của thẻ nhớ — gồm các thư mục hệ thống, thư mục trimui và file MinUI.zip.",
            },
            {
              number: "03",
              text: "Chép sẵn BIOS và ROM vào đúng thư mục con theo hệ máy (ví dụ: Roms/Game Boy Advance (GBA)/ và Bios/GBA/).",
            },
            {
              number: "04",
              text: "Cắm thẻ vào máy và bật nguồn. Bộ cài đặt sẽ tự động chạy ngay trong lần khởi động đầu tiên.",
            },
          ],
        },
        {
          type: "code",
          language: "text",
          filename: "Cấu trúc thư mục gốc thẻ nhớ exFAT",
          code: `SDCARD (exFAT)/
├── Bios/
│   └── GBA/
├── Roms/
│   └── Game Boy Advance (GBA)/
├── Saves/
├── trimui/
└── MinUI.zip   <-- TUYỆT ĐỐI KHÔNG GIẢI NÉN FILE NÀY`,
        },
        {
          type: "note",
          title: "Lưu ý lần khởi động đầu & Nâng cấp Bluetooth",
          text: "Ở lần boot đầu tiên, màn hình sẽ chạy thêm bước Extracting / Installing gói nextui.upgrade_bluez.*.pakz để nâng cấp stack Bluetooth (BlueZ, bluez-alsa và SBC codec) thẳng vào phân vùng hệ thống máy (không phải trên thẻ SD). Quá trình này chỉ chạy một lần duy nhất; cách duy nhất để quay lại stack cũ là flash lại Stock Firmware.",
        },
        {
          type: "heading",
          id: "cap-nhat-va-su-dung",
          level: 2,
          text: "4. Cách cập nhật & Phím bấm cơ bản",
        },
        {
          type: "list",
          items: [
            "Cập nhật OTA qua WiFi: Mở Settings → About trên máy; hệ thống tự kiểm tra bản mới, tải về và cài đặt trực tiếp.",
            "Cập nhật thủ công: Copy file MinUI.zip mới (giữ nguyên nén .zip) đè vào thư mục gốc thẻ nhớ chứa ROM rồi bật máy (các Emulator và Tool pak mặc định tự cập nhật theo).",
            "Pak tự thêm: Đặt trong /Emus và /Tools nhưng phải đặt tên khác các pak có sẵn của NX Redux.",
            "Điều khiển tại màn hình Home (4 tab: Home, Consoles, Collections, Tools): L1 / R1 chuyển tab · A mở hệ máy hoặc game · START tìm kiếm toàn thư viện · SELECT (bấm nhanh) mở Game Switcher · MENU (trên game) mở menu tùy chọn.",
          ],
        },
        {
          type: "heading",
          id: "tai-nx-redux",
          level: 2,
          text: "5. Tải xuống NX Redux v2.5.1",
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
          text: "NX Redux (descended from NextUI / MinUI) is custom firmware for TrimUI retro handhelds. It replaces the stock launcher with a streamlined pick-up-and-play interface featuring Game Switcher, Netplay, RetroAchievements, PortMaster, and built-in OTA updates.",
        },
        {
          type: "list",
          items: [
            "TrimUI Brick — Minimum stock firmware: 1.1.1",
            "TrimUI Brick Hammer — Minimum stock firmware: 1.1.1",
            "TrimUI Brick Pro — Minimum stock firmware: 1.1.1 or 1.1.2",
            "TrimUI Smart Pro S — Minimum stock firmware: 1.0.1 or 1.0.2",
            "TrimUI Smart Pro — Minimum 1.1.1 (works in theory, unconfirmed — no test device)",
          ],
        },
        {
          type: "warning",
          text: "Important: Releases are packaged per device (brick, brickpro, smartpro, smartpros) and are NOT interchangeable. Never move a configured SD card into a different device model — use the built-in Device Sync tool instead.",
        },
        {
          type: "heading",
          id: "before-install",
          level: 2,
          text: "2. Before You Install",
        },
        {
          type: "list",
          items: [
            "Update your handheld to at least the official TrimUI stock firmware listed above (older firmware lacks required system libraries).",
            "Prepare a reputable microSD card freshly formatted as exFAT (preferred).",
            "Download the exact v2.5.1 release zip matching your hardware model from nx-redux/nx-handheld.",
          ],
        },
        {
          type: "heading",
          id: "installing-steps",
          level: 2,
          text: "3. Step-by-Step Installation",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              text: "Format your microSD card as exFAT.",
            },
            {
              number: "02",
              text: "Extract the release zip and copy everything to the root of your SD card — including the skeleton folders, the trimui folder, and MinUI.zip.",
            },
            {
              number: "03",
              text: "Preload your Bios and Roms subfolders (for example: Roms/Game Boy Advance (GBA)/ and Bios/GBA/).",
            },
            {
              number: "04",
              text: "Insert the SD card and power on. The installer runs automatically on first boot.",
            },
          ],
        },
        {
          type: "code",
          language: "text",
          filename: "exFAT SD card root layout",
          code: `SDCARD (exFAT)/
├── Bios/
│   └── GBA/
├── Roms/
│   └── Game Boy Advance (GBA)/
├── Saves/
├── trimui/
└── MinUI.zip   <-- DO NOT UNZIP THIS FILE`,
        },
        {
          type: "note",
          title: "First Boot & Bluetooth Stack Upgrade",
          text: "On first boot, the splash screen runs an extra Extracting / Installing pass for nextui.upgrade_bluez.*.pakz, upgrading BlueZ, bluez-alsa, and the SBC codec onto the device's internal system partition (not the SD card). It runs only once; the only way to revert is reflashing stock firmware.",
        },
        {
          type: "heading",
          id: "updating-controls",
          level: 2,
          text: "4. Updating & First-Boot Controls",
        },
        {
          type: "list",
          items: [
            "OTA Updater: Open Settings → About with Wi-Fi enabled to check, download, and install updates on-device.",
            "Manual Update: Copy the newer release's MinUI.zip (without unzipping) to the SD root and boot (built-in emulator and tool paks update automatically).",
            "Custom paks: Community paks go in /Emus or /Tools with unique names different from built-in paks.",
            "Controls: L1 / R1 switches tabs (Home, Consoles, Collections, Tools) · A opens · START searches library · SELECT opens Game Switcher · MENU opens game context menu.",
          ],
        },
        {
          type: "heading",
          id: "download-nx-redux",
          level: 2,
          text: "5. Download NX Redux v2.5.1",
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
        { id: "chuan-bi-nx-redux", text: "2. Chuẩn bị trước khi cài", level: 2 },
        { id: "cai-dat-nx-redux", text: "3. Các bước cài đặt từ đầu", level: 2 },
        { id: "cap-nhat-va-su-dung", text: "4. Cập nhật & Phím cơ bản", level: 2 },
        { id: "tai-nx-redux", text: "5. Tải xuống NX Redux v2.5.1", level: 2 },
      ],
      en: [
        { id: "supported-devices", text: "1. Supported Devices", level: 2 },
        { id: "before-install", text: "2. Before You Install", level: 2 },
        { id: "installing-steps", text: "3. Installation Steps", level: 2 },
        { id: "updating-controls", text: "4. Updating & Controls", level: 2 },
        { id: "download-nx-redux", text: "5. Download NX Redux v2.5.1", level: 2 },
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
          "Kiểm tra Stock Firmware tối thiểu, format exFAT, giữ nguyên MinUI.zip, nâng cấp Bluetooth và cập nhật OTA cho TrimUI.",
        complete: true,
      },
      en: {
        title: "Getting Started: Installing NX Redux CFW on TrimUI Handhelds",
        description:
          "Minimum stock firmware check, exFAT setup, keeping MinUI.zip intact, Bluetooth stack upgrade, and OTA updates.",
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
      vi: "Hướng dẫn khôi phục và cài mới hoàn toàn Stock OS v1.1.1-20260717 cùng gói thẻ nhớ gốc assets_brickpro (v1.0.0-20260626), bao gồm cả cách cứu máy bằng sd_recovery.",
      en: "Complete Stock OS v1.1.1-20260717 reinstallation and recovery guide using official trimui/firmware_brickpro and trimui/assets_brickpro packages.",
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
    readingTime: 6,
    featured: true,
    status: "published",
    content: {
      vi: [
        {
          type: "heading",
          id: "cac-goi-chinh-thuc",
          level: 2,
          text: "1. Các tệp chính thức từ TrimUI (TG4040)",
        },
        {
          type: "paragraph",
          text: "Để cài lại Stock OS cho TrimUI Brick Pro (mã phần cứng TG4040) từ đầu hoặc quay về hệ điều hành gốc từ Custom Firmware, bạn cần lấy đúng 2 kho phát hành chính thức của TrimUI là firmware_brickpro (v1.1.1-20260717 sửa lỗi lệch màn hình LCD và tối ưu độ nhạy joystick) và assets_brickpro (v1.0.0-20260626 chứa cấu trúc thẻ nhớ gốc).",
        },
        {
          type: "list",
          items: [
            "trimui_tg4040_20260717_v1.1.1.7z (~127.1 MB) — Firmware .awimg để nạp qua thẻ nhớ.",
            "sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z (~147.1 MB) — Image thẻ nhớ cứu máy (dùng khi máy treo logo hoặc brick).",
            "trimui_brick_pro_tg4040_sd_base_20260626.7z (~399.2 MB) — Gói thư mục gốc thẻ nhớ Stock OS (Apps, Emus, RetroArch, Roms, theme mặc định).",
          ],
        },
        {
          type: "warning",
          text: "Cảnh báo: Chỉ sử dụng đúng gói dành cho TrimUI Brick Pro (TG4040). Tuyệt đối không dùng nhầm file của Brick thường (TG3040) hay Smart Pro (TG5040). Hãy sao lưu thư mục Roms/ và file save trước khi format thẻ nhớ.",
        },
        {
          type: "heading",
          id: "cai-moi-awimg",
          level: 2,
          text: "2. Cách 1: Cài sạch Stock OS từ đầu (.awimg + SD Base)",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              text: "Format thẻ microSD sang định dạng FAT32 (nếu thẻ từ 64 GB trở lên trên Windows, dùng Rufus chọn Non bootable + Large FAT32; trên macOS chọn MS-DOS (FAT) + Master Boot Record).",
            },
            {
              number: "02",
              text: "Giải nén trimui_tg4040_20260717_v1.1.1.7z bằng 7-Zip / Keka và copy duy nhất tệp .awimg ra thư mục gốc (root) của thẻ FAT32.",
            },
            {
              number: "03",
              text: "Sạc pin máy trên 50%, tắt hẳn máy, gắn thẻ và nhấn giữ đồng thời Volume - + Power cho đến khi hiện thanh tiến trình màu xanh lá thì thả tay.",
            },
            {
              number: "04",
              text: "Chờ máy flash xong và khởi động vào Stock OS, sau đó cắm thẻ lại máy tính và xóa file .awimg ở gốc thẻ nhớ.",
            },
            {
              number: "05",
              text: "Giải nén trimui_brick_pro_tg4040_sd_base_20260626.7z trực tiếp vào thư mục gốc thẻ FAT32, chép lại Roms/ của bạn rồi vào máy bấm MENU → Refresh Roms.",
            },
          ],
        },
        {
          type: "code",
          language: "text",
          filename: "Cấu trúc thẻ nhớ FAT32 sau Bước 5",
          code: `SDCARD (FAT32)/
├── Apps/
├── Emus/
├── RetroArch/
├── Roms/
└── ... (không được lồng thêm thư mục cha ở ngoài)`,
        },
        {
          type: "heading",
          id: "cuu-may-sd-recovery",
          level: 2,
          text: "3. Cách 2: Cứu máy bằng thẻ SD Recovery (.img)",
        },
        {
          type: "paragraph",
          text: "Nếu máy bị treo logo, lỗi bootloop hoặc không nhận tổ hợp phím flash .awimg, hãy dùng một thẻ nhớ phụ trống (mọi dữ liệu trên thẻ phụ sẽ bị ghi đè mất hết) để tạo thẻ cứu máy:",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              text: "Giải nén tệp sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z để lấy file ảnh đĩa .img.",
            },
            {
              number: "02",
              text: "Dùng BalenaEtcher, Rufus hoặc Win32DiskImager để flash file .img trực tiếp lên thẻ microSD phụ.",
            },
            {
              number: "03",
              text: "Tắt hẳn máy, gắn thẻ recovery vào rồi bật nguồn bình thường. Chờ máy tự khôi phục bộ nhớ trong cho đến khi hoàn tất.",
            },
            {
              number: "04",
              text: "Tắt máy, rút thẻ recovery ra, lắp thẻ chính đã giải nén trimui_brick_pro_tg4040_sd_base_20260626.7z vào để sử dụng bình thường.",
            },
          ],
        },
        {
          type: "heading",
          id: "tai-stock-os",
          level: 2,
          text: "4. Tải gói Firmware & SD Base chính thức",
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
          text: "1. Official TrimUI Packages (TG4040)",
        },
        {
          type: "paragraph",
          text: "To cleanly reinstall Stock OS on the TrimUI Brick Pro (TG4040) or restore factory firmware after using CFW, you need both official TrimUI repositories: firmware_brickpro (v1.1.1-20260717 fixing LCD screen offset and joystick sensitivity) and assets_brickpro (v1.0.0-20260626 providing the FAT32 SD base skeleton).",
        },
        {
          type: "list",
          items: [
            "trimui_tg4040_20260717_v1.1.1.7z (~127.1 MB) — Firmware .awimg package for flashing.",
            "sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z (~147.1 MB) — Low-level SD recovery .img for unbricking.",
            "trimui_brick_pro_tg4040_sd_base_20260626.7z (~399.2 MB) — Stock OS SD card base folders (Apps, Emus, RetroArch, Roms).",
          ],
        },
        {
          type: "warning",
          text: "Warning: Use ONLY packages built for TrimUI Brick Pro (TG4040). Do not mix files from the standard Brick (TG3040) or Smart Pro (TG5040). Back up your Roms/ and save files before formatting.",
        },
        {
          type: "heading",
          id: "clean-awimg-install",
          level: 2,
          text: "2. Method 1: Fresh Stock OS Install (.awimg + SD Base)",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              text: "Format your microSD card as FAT32 (for cards 64 GB+, use Rufus set to Non-bootable + Large FAT32 on Windows, or Disk Utility MS-DOS FAT + MBR on macOS).",
            },
            {
              number: "02",
              text: "Extract trimui_tg4040_20260717_v1.1.1.7z and copy the .awimg file directly to the FAT32 SD root.",
            },
            {
              number: "03",
              text: "With battery > 50%, power off completely, insert the card, and hold Volume Down + Power together until the green progress bar appears.",
            },
            {
              number: "04",
              text: "Wait for flashing and reboot to finish, then remove the .awimg file from your SD card root.",
            },
            {
              number: "05",
              text: "Extract trimui_brick_pro_tg4040_sd_base_20260626.7z directly to the FAT32 SD root, restore your Roms, and press MENU → Refresh Roms on the handheld.",
            },
          ],
        },
        {
          type: "code",
          language: "text",
          filename: "FAT32 SD card structure after Step 5",
          code: `SDCARD (FAT32)/
├── Apps/
├── Emus/
├── RetroArch/
├── Roms/
└── ... (avoid wrapping inside an extra parent folder)`,
        },
        {
          type: "heading",
          id: "sd-recovery-unbrick",
          level: 2,
          text: "3. Method 2: Unbrick via SD Recovery (.img)",
        },
        {
          type: "paragraph",
          text: "If the device is stuck in a bootloop or fails to trigger .awimg flashing, use a spare blank microSD card (all data on that card will be erased):",
        },
        {
          type: "steps",
          items: [
            {
              number: "01",
              text: "Extract sd_recovery_tg4040_brick_pro_v1.1.1_20260717.7z to obtain the .img disk image.",
            },
            {
              number: "02",
              text: "Flash the .img onto a spare microSD card using BalenaEtcher, Rufus, or Win32DiskImager.",
            },
            {
              number: "03",
              text: "Power off completely, insert the recovery card, and turn on normally until internal flash recovery completes.",
            },
            {
              number: "04",
              text: "Power off, swap back to your main FAT32 card containing trimui_brick_pro_tg4040_sd_base_20260626.7z, and boot normally.",
            },
          ],
        },
        {
          type: "heading",
          id: "download-stock-os",
          level: 2,
          text: "4. Download Official Stock OS Packages",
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
        { id: "cac-goi-chinh-thuc", text: "1. Các tệp chính thức (TG4040)", level: 2 },
        { id: "cai-moi-awimg", text: "2. Cách 1: Cài sạch Stock OS (.awimg)", level: 2 },
        { id: "cuu-may-sd-recovery", text: "3. Cách 2: Cứu máy SD Recovery (.img)", level: 2 },
        { id: "tai-stock-os", text: "4. Tải gói Stock OS chính thức", level: 2 },
      ],
      en: [
        { id: "official-packages", text: "1. Official Packages (TG4040)", level: 2 },
        { id: "clean-awimg-install", text: "2. Method 1: Fresh .awimg Install", level: 2 },
        { id: "sd-recovery-unbrick", text: "3. Method 2: SD Recovery (.img)", level: 2 },
        { id: "download-stock-os", text: "4. Download Stock OS Packages", level: 2 },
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
    relatedGuideSlugs: [
      "huong-dan-cai-lai-stock-os-trimui-brick-pro",
      "huong-dan-cai-dat-nx-redux-trimui",
    ],
    prevGuideSlug: "huong-dan-cai-dat-nx-redux-trimui",
    nextGuideSlug: "huong-dan-cai-lai-stock-os-trimui-brick-pro",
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
