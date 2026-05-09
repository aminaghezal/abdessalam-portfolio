import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * Rotated-Diamond container.
 * The outer square is rotated 45°; children counter-rotate -45° so they
 * remain visually upright. Use to frame icons, numerals, avatars.
 */
export function RotatedDiamond({
  size = 56,
  filled = false,
  className,
  children,
}: {
  size?: number;
  filled?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex items-center justify-center rotate-45 border-2",
        filled
          ? "deco-metal-gradient border-gold-light"
          : "border-gold bg-charcoal",
        "transition-all duration-500 ease-out",
        "group-hover:shadow-glow-md",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <span className="-rotate-45 inline-flex items-center justify-center text-gold">
        {children}
      </span>
    </span>
  );
}
