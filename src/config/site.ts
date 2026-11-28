import type { Locale } from "@/types/catalog";

export const SITE_CONFIG = {
  brandHeader: "NTAPP",
  brandFooter: "KHO/SỐ",
  defaultLocale: "vi" as Locale,
  locales: ["vi", "en"] as const,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contactEmail: "hello@ntapp.local",
  authorName: "Luu Nhu Thang (nhuthangl24)",
  githubProfileUrl: "https://github.com/nhuthangl24",
  donateUrl: process.env.NEXT_PUBLIC_DONATE_URL ?? null,
  donateBank: {
    bankName: "MB Bank",
    bankFullName: "Ngân hàng TMCP Quân Đội (MB Bank)",
    bin: "970422",
    accountNo: "9704229202172453107",
    accountHolder: "Luu Nhu Thang",
    defaultNote: "Ung ho NTAPP",
  },
  copyrightYear: 2026,
} as const;

export const MAIN_NAV_ITEMS = [
  { key: "home", href: "/" },
  { key: "software", href: "/software" },
  { key: "tools", href: "/tools" },
  { key: "games", href: "/games" },
  { key: "guides", href: "/guides" },
  { key: "about", href: "/about" },
] as const;

export const ADMIN_NAV_ITEMS = [
  { key: "overview", href: "/admin" },
  { key: "resources", href: "/admin/resources" },
  { key: "guides", href: "/admin/guides" },
  { key: "categories", href: "/admin/categories" },
  { key: "translations", href: "/admin/translations" },
  { key: "downloads", href: "/admin/downloads" },
  { key: "settings", href: "/admin/settings" },
] as const;
