"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { GoldDivider } from "./gold-divider";

/**
 * SectionHeading — the canonical heading pattern for every page section:
 *
 *   ┌─ small uppercase eyebrow (gold)
 *   │
 *   ├─ ──── ◆ ──── (decorative double divider)
 *   │
 *   ├─ DISPLAY HEADING (Marcellus, all-caps, very wide tracking)
 *   │
 *   ├─ ──── (single rule)
 *   │
 *   └─ optional muted description
 *
 * Animates in with a soft fade-up + line-grow on dividers when scrolled into view.
 */

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const initial = reduce ? false : { opacity: 0, y: 16 };
  const inView = reduce ? undefined : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={inView}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && (
        <span className="text-xs uppercase tracking-decoWide text-gold font-body">
          {eyebrow}
        </span>
      )}

      <GoldDivider variant="double" width={120} />

      <h2 className="font-display uppercase tracking-deco text-cream text-4xl sm:text-5xl md:text-6xl deco-text-glow">
        {heading}
      </h2>

      <GoldDivider variant="line" width={64} />

      {description && (
        <p className="max-w-2xl text-pewter font-body text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
