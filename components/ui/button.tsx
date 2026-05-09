import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Art Deco Button — architectural, never soft.
 *
 * Variants per design system:
 *  - default : transparent + 2px gold border, gold text → fills gold on hover
 *  - solid   : metallic gold sheen, obsidian text → brightens on hover
 *  - outline : 1px gold border → midnight blue fill on hover
 *  - ghost   : no border, gold text, underline grows on hover
 *
 * Sizes default to h-12 to satisfy the 48px touch target rule.
 */

type Variant = "default" | "solid" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean; // future-proofing if you add a Radix Slot later
}

const base = [
  "relative inline-flex items-center justify-center select-none",
  "font-body uppercase tracking-deco",
  "transition-all duration-300 ease-out",
  "rounded-none",
  "focus-visible:outline-none",
  "focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian",
  "disabled:opacity-50 disabled:pointer-events-none",
].join(" ");

const variants: Record<Variant, string> = {
  default: [
    "border-2 border-gold/80 text-gold bg-transparent",
    "shadow-glow",
    "hover:bg-gold hover:text-obsidian hover:border-gold hover:shadow-glow-md",
  ].join(" "),
  solid: [
    "deco-metal-gradient text-obsidian border-2 border-gold",
    "shadow-glow",
    "hover:brightness-110 hover:shadow-glow-md",
  ].join(" "),
  outline: [
    "border border-gold/70 text-cream bg-transparent",
    "hover:bg-midnight hover:border-gold hover:text-cream",
  ].join(" "),
  ghost: [
    "text-gold bg-transparent border-0",
    "after:content-[''] after:absolute after:left-3 after:right-3 after:bottom-2",
    "after:h-px after:bg-gold/0 after:transition-all after:duration-300",
    "hover:after:bg-gold hover:text-gold-light",
  ].join(" "),
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-xs",
  md: "h-12 px-7 text-sm",
  lg: "h-14 px-9 text-sm",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

/**
 * ButtonLink — same visual treatment as <Button /> but renders an <a>.
 * Use for in-page anchor jumps and external links so we don't nest
 * an <a> inside a <button> (invalid HTML and bad a11y).
 */
export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
}

export const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => (
    <a
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  ),
);
ButtonLink.displayName = "ButtonLink";
