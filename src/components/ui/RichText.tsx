import { Fragment } from "react";

interface RichTextProps {
  text: string;
}

const CODE_TOKEN_RE = /(`[^`]+?`)/g;
const INLINE_TOKEN_RE = /(\*\*[^*]+?\*\*|`[^`]+?`)/g;

const CODE_CLASS =
  "mx-0.5 inline-block border border-hairline bg-media px-1.5 py-0.5 font-mono text-[12px] font-medium leading-none text-ink";

function renderCodeSpans(text: string) {
  return text.split(CODE_TOKEN_RE).map((segment, idx) => {
    if (!segment) return null;
    if (segment.startsWith("`") && segment.endsWith("`") && segment.length > 2) {
      return (
        <code key={idx} className={CODE_CLASS}>
          {segment.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={idx}>{segment}</Fragment>;
  });
}

export function RichText({ text }: RichTextProps) {
  const parts = text.split(INLINE_TOKEN_RE);

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;

        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-ink">
              {renderCodeSpans(part.slice(2, -2))}
            </strong>
          );
        }

        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code key={idx} className={CODE_CLASS}>
              {part.slice(1, -1)}
            </code>
          );
        }

        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
