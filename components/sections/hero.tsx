"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { hero, brand } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { GoldDivider } from "@/components/art-deco/gold-divider";
import { SunburstRadial } from "@/components/art-deco/sunburst-radial";

/**
 * Hero — full-viewport theatrical opening.
 *  - Sunburst radial behind the headline
 *  - Eyebrow (Roman date) → display name → subtitle → intro → CTAs
 *  - Bilateral symmetry, centered axis
 *  - Scroll cue at bottom
 *  - Vertical gold rules left/right of viewport (architectural columns)
 */
export function Hero() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: reduce ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden pt-24 pb-12"
    >
      <SunburstRadial />

      {/* Architectural vertical columns flanking the content */}
      <span aria-hidden className="hidden lg:block absolute top-0 bottom-0 left-12 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
      <span aria-hidden className="hidden lg:block absolute top-0 bottom-0 right-12 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent" />

      <div className="relative mx-auto max-w-deco px-6 flex flex-col items-center text-center gap-8">
        {/* Eyebrow */}
        <motion.span
          {...fade(0.05)}
          className="text-xs sm:text-sm uppercase tracking-decoWide text-gold font-body"
        >
          {t(hero.eyebrow)}
        </motion.span>

        <motion.div {...fade(0.15)}>
          <GoldDivider variant="sunburst" width={140} />
        </motion.div>

        {/* Display name */}
        <motion.h1
          {...fade(0.25)}
          className="font-display uppercase tracking-deco text-cream deco-text-glow leading-[0.95]
                     text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem]"
        >
          {t(hero.title)}
        </motion.h1>

        <motion.div {...fade(0.4)}>
          <GoldDivider variant="double" width={180} />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          {...fade(0.5)}
          className="font-display text-gold uppercase tracking-decoWide text-sm sm:text-base md:text-lg"
        >
          {t(hero.subtitle)}
        </motion.p>

        {/* Intro paragraph */}
        <motion.p
          {...fade(0.65)}
          className="max-w-2xl text-pewter font-body leading-relaxed text-base sm:text-lg"
        >
          {t(hero.intro)}
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fade(0.8)}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4"
        >
          <ButtonLink href="#portfolio" variant="solid" size="lg">
            {t(hero.ctaPrimary)}
          </ButtonLink>
          <ButtonLink href="#contact" variant="default" size="lg">
            {t(hero.ctaSecondary)}
          </ButtonLink>
        </motion.div>

        {/* Studio mark */}
        <motion.span
          {...fade(0.95)}
          className="mt-10 text-[10px] sm:text-xs uppercase tracking-decoWide text-pewter font-body"
        >
          — {brand.studio} —
        </motion.span>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        {...fade(1.1)}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-pewter hover:text-gold transition-colors duration-300 group"
        aria-label={t(hero.scrollCue)}
      >
        <span className="text-[10px] uppercase tracking-deco font-body">
          {t(hero.scrollCue)}
        </span>
        <span className="block w-px h-10 bg-gradient-to-b from-gold/0 to-gold/80" aria-hidden />
        <ChevronDown size={16} className="group-hover:translate-y-1 transition-transform duration-500" />
      </motion.a>
    </section>
  );
}
