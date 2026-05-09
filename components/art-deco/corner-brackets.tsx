import { cn } from "@/lib/utils";

/**
 * L-shaped bracket decorations placed at opposite corners of a container.
 * The parent must be `position: relative`.
 *
 * Default placement: top-left + bottom-right (matches design-system spec).
 * Sized + offset to feel architectural, not stuck-on.
 */
export function CornerBrackets({
  className,
  size = 16,
  inset = 6,
  thickness = 2,
}: {
  className?: string;
  size?: number;
  inset?: number;
  thickness?: number;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute border-gold/50 group-hover:border-gold transition-colors duration-500",
          className,
        )}
        style={{
          top: inset,
          left: inset,
          width: size,
          height: size,
          borderTopWidth: thickness,
          borderLeftWidth: thickness,
        }}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute border-gold/50 group-hover:border-gold transition-colors duration-500",
          className,
        )}
        style={{
          bottom: inset,
          right: inset,
          width: size,
          height: size,
          borderBottomWidth: thickness,
          borderRightWidth: thickness,
        }}
      />
    </>
  );
}
