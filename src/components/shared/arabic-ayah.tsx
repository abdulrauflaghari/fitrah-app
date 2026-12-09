import { cn } from "@/lib/utils";

type ArabicAyahProps = {
  text: string;
  active?: boolean;
  size?: "sm" | "lg";
  className?: string;
  /** Seconds before first word animates */
  baseDelay?: number;
  /** Seconds between each word (RTL order: last word first) */
  wordStagger?: number;
};

export function ArabicAyah({
  text,
  active = false,
  size = "sm",
  className,
  baseDelay = 0.08,
  wordStagger = 0.11,
}: ArabicAyahProps) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  return (
    <div
      className={cn(
        "ayah-panel",
        size === "lg" ? "ayah-panel--lg" : "ayah-panel--sm",
        active && "ayah-active",
        className,
      )}
    >
      <span className="ayah-ornament ayah-ornament--tl" aria-hidden />
      <span className="ayah-ornament ayah-ornament--br" aria-hidden />
      <span className="ayah-shimmer" aria-hidden />
      <p className="ayah-line" lang="ar" dir="rtl">
        {words.map((word, index) => {
          const rtlIndex = wordCount - 1 - index;
          const delay = baseDelay + rtlIndex * wordStagger;
          return (
            <span
              key={`${word}-${index}`}
              className="ayah-word"
              style={{ transitionDelay: `${delay}s` }}
            >
              {word}
              {index < wordCount - 1 ? "\u00a0" : ""}
            </span>
          );
        })}
      </p>
    </div>
  );
}