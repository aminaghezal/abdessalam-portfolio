"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { portfolio } from "@/lib/content";
import { SectionHeading } from "@/components/art-deco/section-heading";
import { DoubleFrame } from "@/components/art-deco/double-frame";
import { cn } from "@/lib/utils";

/**
 * Portfolio — Chapter II.
 *
 * Filterable masonry of works:
 *  - Stepped-corner filter chips
 *  - 3-column CSS grid masonry on desktop, 2-col / 1-col responsive
 *  - Items: <DoubleFrame /> with title overlay on hover (gold caption)
 *  - Filter changes are animated (AnimatePresence + layout)
 */

export function Portfolio() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return portfolio.items;
    return portfolio.items.filter((it) => it.category === filter);
  }, [filter]);

  // Filter chips — "portrait" is hidden until a portrait image is added
  // to the portfolio.items array (currently no portraits in the May 2026 batch).
  const filterIds = ["all", "landscape", "adventure", "cinematography", "travel"];

  return (
    <section id="portfolio" className="py-32 px-6">
      <div className="mx-auto max-w-decoWide flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow={t(portfolio.eyebrow)}
          heading={t(portfolio.heading)}
          description={t(portfolio.description)}
        />

        {/* Filter chips */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {filterIds.map((id) => {
            const active = filter === id;
            return (
              <button
                key={id}
                onClick={() => setFilter(id)}
                aria-pressed={active}
                className={cn(
                  "relative px-5 h-10 text-[11px] uppercase tracking-deco font-body",
                  "border transition-all duration-300",
                  active
                    ? "bg-gold text-obsidian border-gold shadow-glow"
                    : "border-gold/40 text-cream/80 hover:border-gold hover:text-gold",
                )}
              >
                {t(portfolio.categories[id])}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -16 }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: reduce ? 0 : Math.min(idx * 0.04, 0.3),
                }}
                className={cn(
                  // Aspect-driven row spans for visual rhythm
                  item.aspect === "tall" && "lg:row-span-2",
                )}
              >
                <PortfolioItem item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function PortfolioItem({
  item,
}: {
  item: (typeof portfolio.items)[number];
}) {
  const { t } = useLanguage();

  // Match each aspect ratio to a frame size
  const dims =
    item.aspect === "tall"
      ? { w: 640, h: 900 }
      : item.aspect === "wide"
      ? { w: 960, h: 640 }
      : { w: 720, h: 720 };

  return (
    <div className="group relative">
      <DoubleFrame
        src={item.image}
        alt={t(item.title)}
        width={dims.w}
        height={dims.h}
        className="w-full"
      />
      {/* Title overlay — appears on hover */}
      <div
        className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4
                   flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3
                   bg-obsidian/85 border border-gold/60 backdrop-blur-sm
                   opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0
                   transition-all duration-500"
      >
        <span className="font-display text-gold uppercase tracking-deco text-xs sm:text-sm">
          {t(item.title)}
        </span>
        <span className="text-[10px] uppercase tracking-deco text-pewter font-body">
          {t(portfolio.categories[item.category])}
        </span>
      </div>
    </div>
  );
}
