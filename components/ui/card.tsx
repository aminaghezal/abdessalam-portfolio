import * as React from "react";
import { cn } from "@/lib/utils";
import { CornerBrackets } from "@/components/art-deco/corner-brackets";

/**
 * Card — a "framed exhibit". Matches design-system spec:
 *   - rich charcoal surface against obsidian page
 *   - 1px gold border at 30% opacity, lifts to 100% on hover
 *   - L-bracket decorations at top-left + bottom-right
 *   - hover lift via -translate-y-2 over 500ms
 *
 * Composed from CornerBrackets (in components/art-deco) so the decoration
 * is reusable elsewhere (e.g., images, forms, buttons that need it).
 */
export const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "group relative bg-card border border-gold/30",
        "transition-all duration-500 ease-out",
        "hover:border-gold hover:-translate-y-2 hover:shadow-glow",
        "rounded-none",
        className,
      )}
      {...props}
    >
      <CornerBrackets />
      {children}
    </div>
  ),
);
Card.displayName = "Card";

export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("p-6 border-b border-gold/20", className)}
      {...props}
    />
  ),
);
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        "font-display text-2xl text-gold uppercase tracking-deco",
        className,
      )}
      {...props}
    />
  ),
);
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("mt-2 text-pewter font-body text-sm", className)} {...props} />
  ),
);
CardDescription.displayName = "CardDescription";

export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6", className)} {...props} />
  ),
);
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("p-6 pt-0 flex items-center", className)}
      {...props}
    />
  ),
);
CardFooter.displayName = "CardFooter";
