import { cn } from "@/lib/utils";

/**
 * Decorative gold divider. Used liberally above/below section headings,
 * between footer rows, around hero stats, etc. Animates in on scroll-view
 * (parent applies `animate-line-grow` keyframe; this component just paints).
 *
 * variants:
 *   - line     : single thin gold rule
 *   - double   : two parallel rules with a center diamond
 *   - sunburst : three short rays fanning from center
 */

type Variant = "line" | "double" | "sunburst";

export function GoldDivider({
  variant = "line",
  width = 96,
  className,
}: {
  variant?: Variant;
  width?: number;
  className?: string;
}) {
  if (variant === "line") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "block h-px bg-gold/70 origin-center",
          className,
        )}
        style={{ width }}
      />
    );
  }

  if (variant === "double") {
    return (
      <span
        aria-hidden="true"
        className={cn("inline-flex items-center gap-3", className)}
      >
        <span className="h-px bg-gold/70" style={{ width: width / 2 }} />
        <span
          className="block bg-gold rotate-45"
          style={{ width: 6, height: 6 }}
        />
        <span className="h-px bg-gold/70" style={{ width: width / 2 }} />
      </span>
    );
  }

  // sunburst — three rays
  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width, height: 14 }}
    >
      <span className="absolute h-px bg-gold/70" style={{ width: width * 0.9, top: "50%" }} />
      <span
        className="absolute h-px bg-gold/50 rotate-12"
        style={{ width: width * 0.7, top: "50%" }}
      />
      <span
        className="absolute h-px bg-gold/50 -rotate-12"
        style={{ width: width * 0.7, top: "50%" }}
      />
    </span>
  );
}
