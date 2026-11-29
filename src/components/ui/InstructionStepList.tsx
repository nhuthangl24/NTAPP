import { RichText } from "@/components/ui/RichText";
import { cn } from "@/lib/utils";

export interface InstructionStepDisplayItem {
  number: string;
  title?: string;
  text: string;
}

interface InstructionStepListProps {
  steps: InstructionStepDisplayItem[];
  className?: string;
}

export function InstructionStepList({
  steps,
  className,
}: InstructionStepListProps) {
  return (
    <ol className={cn("space-y-3", className)}>
      {steps.map((step) => (
        <li
          key={`${step.number}-${step.title ?? step.text.slice(0, 24)}`}
          className="flex items-start gap-4 border border-hairline bg-surface p-4 transition-colors hover:border-strong sm:p-5"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center border border-accent-border bg-accent-soft font-mono text-xs font-bold text-accent-text"
          >
            {step.number}
          </span>

          <div className="min-w-0 flex-1">
            {step.title ? (
              <h3 className="text-sm font-bold leading-snug text-ink sm:text-[15px]">
                {step.title}
              </h3>
            ) : null}
            <p
              className={cn(
                "text-[13.5px] leading-6 text-ink/85",
                step.title ? "mt-1.5" : "pt-0.5"
              )}
            >
              <RichText text={step.text} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
