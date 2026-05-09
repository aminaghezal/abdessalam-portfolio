import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Input — Underlined Elegance.
 * No rounded box, just a 2px gold underline that brightens on focus.
 * Always paired with a small uppercase label (see <Field /> below).
 */

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "w-full bg-transparent text-cream placeholder:text-pewter",
        "h-12 px-3 py-2",
        "border-0 border-b-2 border-gold/70",
        "transition-all duration-300",
        "focus:outline-none focus:border-gold-light focus:shadow-[0_4px_12px_rgba(212,175,55,0.2)]",
        "rounded-none",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, rows = 5, ...props }, ref) => (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(
        "w-full bg-transparent text-cream placeholder:text-pewter",
        "px-3 py-3",
        "border-0 border-b-2 border-gold/70",
        "transition-all duration-300 resize-none",
        "focus:outline-none focus:border-gold-light focus:shadow-[0_4px_12px_rgba(212,175,55,0.2)]",
        "rounded-none",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

/**
 * Field wrapper — uppercase gold label sitting above an input.
 * Use this anywhere you'd compose an input + label pair.
 */
export function Field({
  id,
  label,
  children,
  className,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="text-xs uppercase tracking-deco text-gold font-body"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
