import { cn } from "@/lib/utils";
import { toRoman } from "@/lib/utils";

/**
 * Display a Roman numeral in the serif display face. Used for service tiers,
 * "chapter" eyebrows, etc. Defaults to gold; override via className.
 */
export function RomanNumeral({
  value,
  className,
  size = "lg",
}: {
  value: number;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const sizes = {
    sm: "text-xl",
    md: "text-3xl",
    lg: "text-5xl",
    xl: "text-7xl",
  };

  return (
    <span
      className={cn(
        "font-display text-gold tracking-deco leading-none deco-text-glow",
        sizes[size],
        className,
      )}
    >
      {toRoman(value)}
    </span>
  );
}
