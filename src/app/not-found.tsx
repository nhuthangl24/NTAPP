import Link from "next/link";
import { Inter, JetBrains_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export default function RootNotFoundPage() {
  return (
    <html lang="vi" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center text-ink">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
          404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">
          Page not found / Không tìm thấy trang
        </h1>
        <p className="mt-2 max-w-md text-sm text-ink-muted">
          The requested URL does not exist.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/vi"
            className="bg-accent px-5 py-2.5 text-xs font-semibold text-accent-ink"
          >
            Trang chủ (VI)
          </Link>
          <Link
            href="/en"
            className="border border-hairline bg-surface px-5 py-2.5 text-xs text-ink"
          >
            Home (EN)
          </Link>
        </div>
      </body>
    </html>
  );
}
