"use client";

import { useMemo, useState } from "react";
import { Check, Copy, QrCode } from "lucide-react";
import { useTranslations } from "next-intl";
import QRCode from "qrcode";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";
import { buildVietQrPayload } from "@/lib/utils/vietqr";

const PRESET_AMOUNTS = [0, 20000, 50000, 100000] as const;

interface VietQrDonatePanelProps {
  compact?: boolean;
}

export function VietQrDonatePanel({ compact = false }: VietQrDonatePanelProps) {
  const t = useTranslations("support");
  const { bankName, bin, accountNo, accountHolder, defaultNote } =
    SITE_CONFIG.donateBank;

  const [amount, setAmount] = useState<number>(0);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const { viewSize, pathData } = useMemo(() => {
    const payload = buildVietQrPayload({
      bin,
      accountNo,
      amount: amount > 0 ? amount : undefined,
      note: defaultNote,
    });
    const qr = QRCode.create(payload, { errorCorrectionLevel: "M" });
    const size = qr.modules.size;
    const quiet = 2;
    const commands: string[] = [];
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        if (qr.modules.data[y * size + x]) {
          commands.push(`M${x + quiet},${y + quiet}h1v1h-1z`);
        }
      }
    }
    return {
      viewSize: size + quiet * 2,
      pathData: commands.join(""),
    };
  }, [bin, accountNo, amount, defaultNote]);

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(accountNo);
      setCopiedAccount(true);
      window.setTimeout(() => setCopiedAccount(false), 1800);
    } catch {
      setCopiedAccount(false);
    }
  };

  const formatAmountChip = (val: number) => {
    if (val === 0) return t("amountCustom");
    return `${val / 1000}k`;
  };

  return (
    <div className="border border-hairline bg-canvas p-4">
      <div className="flex items-center justify-between gap-2 border-b border-hairline pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-text">
          <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
          <span>VietQR · {bankName}</span>
        </span>
        <span className="font-mono text-[10px] text-ink-muted">BIN {bin}</span>
      </div>

      <div
        className={cn(
          "mt-3.5 flex gap-4",
          compact
            ? "flex-col items-center"
            : "flex-col items-center sm:flex-row sm:items-start"
        )}
      >
        {/* Synchronous SSR-safe VietQR SVG */}
        <div className="shrink-0 border border-hairline bg-white p-2">
          <svg
            role="img"
            aria-label={`VietQR ${bankName} ${accountNo}`}
            viewBox={`0 0 ${viewSize} ${viewSize}`}
            shapeRendering="crispEdges"
            className={cn("block h-auto", compact ? "w-40" : "w-44")}
          >
            <rect width={viewSize} height={viewSize} fill="#ffffff" />
            <path d={pathData} fill="#090909" />
          </svg>
        </div>

        {/* Account Details & Quick Amount Selector */}
        <div className="w-full min-w-0 flex-1 space-y-3 text-xs">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-muted">{t("bankLabel")}</span>
              <span className="font-semibold text-ink">{bankName}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-muted">{t("holderLabel")}</span>
              <span className="font-medium text-ink">{accountHolder}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-muted">{t("noteLabel")}</span>
              <span className="font-mono text-[11px] text-ink">
                {defaultNote}
              </span>
            </div>
          </div>

          <div className="border border-hairline bg-surface p-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                {t("accountLabel")}
              </p>
              <button
                type="button"
                onClick={handleCopyAccount}
                className="inline-flex shrink-0 items-center gap-1 border border-hairline bg-media px-2 py-0.5 font-mono text-[10px] text-ink transition-colors hover:border-accent-border hover:text-accent-text"
              >
                {copiedAccount ? (
                  <>
                    <Check className="h-3 w-3 text-accent-text" aria-hidden="true" />
                    <span className="text-accent-text">{t("copied")}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>{t("copyAccount")}</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-1.5 select-all break-all font-mono text-xs font-semibold tracking-wider text-ink">
              {accountNo}
            </p>
          </div>

          <div>
            <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              {t("quickAmount")}
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {PRESET_AMOUNTS.map((preset) => {
                const active = amount === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(preset)}
                    className={cn(
                      "border py-1 font-mono text-[11px] transition-colors",
                      active
                        ? "border-accent-border bg-accent font-semibold text-accent-ink"
                        : "border-hairline bg-surface text-ink-muted hover:text-ink"
                    )}
                  >
                    {formatAmountChip(preset)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
