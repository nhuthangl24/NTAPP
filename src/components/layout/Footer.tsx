import { getTranslations } from "next-intl/server";
import { SITE_CONFIG } from "@/config/site";
import { Link } from "@/lib/i18n/navigation";

export async function Footer() {
  const tFooter = await getTranslations("footer");
  const tNav = await getTranslations("nav");

  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          {/* Column 1: Brand + Tagline */}
          <div>
            <Link
              href="/"
              className="font-mono text-base font-bold tracking-[0.06em] text-ink"
            >
              {SITE_CONFIG.brandFooter}
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-ink-muted">
              {tFooter("tagline")}
            </p>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-text">
              {tFooter("categoriesHeading")}
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <Link
                  href="/software"
                  className="font-mono uppercase tracking-[0.08em] text-ink-muted transition-colors hover:text-ink"
                >
                  {tNav("software")}
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="font-mono uppercase tracking-[0.08em] text-ink-muted transition-colors hover:text-ink"
                >
                  {tNav("tools")}
                </Link>
              </li>
              <li>
                <Link
                  href="/games"
                  className="font-mono uppercase tracking-[0.08em] text-ink-muted transition-colors hover:text-ink"
                >
                  {tNav("games")}
                </Link>
              </li>
              <li>
                <Link
                  href="/guides"
                  className="font-mono uppercase tracking-[0.08em] text-ink-muted transition-colors hover:text-ink"
                >
                  {tNav("guides")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-text">
              {tFooter("contactHeading")}
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs text-ink-muted">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-ink"
                >
                  {tNav("about")}
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="transition-colors hover:text-ink"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="transition-colors hover:text-accent-text"
                >
                  {tFooter("adminDemoLabel")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-text">
              {tFooter("legalHeading")}
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs text-ink-muted">
              <li>
                <Link
                  href="/legal/terms"
                  className="transition-colors hover:text-ink"
                >
                  {tFooter("terms")}
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/privacy"
                  className="transition-colors hover:text-ink"
                >
                  {tFooter("privacy")}
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/disclaimer"
                  className="transition-colors hover:text-ink"
                >
                  {tFooter("disclaimer")}
                </Link>
              </li>
              <li className="pt-1 font-mono text-[11px] text-ink-subtle">
                © {SITE_CONFIG.copyrightYear}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
