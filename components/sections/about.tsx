"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { about } from "@/lib/content";
import { SectionHeading } from "@/components/art-deco/section-heading";
import { DoubleFrame } from "@/components/art-deco/double-frame";
import { GoldDivider } from "@/components/art-deco/gold-divider";

/**
 * About — Chapter I.
 *  - Two-column on desktop: portrait (double-frame, grayscale → color)
 *    on the left, paragraphs + stat row on the right.
 *  - On mobile, portrait stacks on top.
 */
export function About() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  return (
    <section id="about" className="py-32 px-6">
      <div className="mx-auto max-w-deco flex flex-col items-center gap-16">
        <SectionHeading
          eyebrow={t(about.eyebrow)}
          heading={t(about.heading)}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full">
          {/* Portrait */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -24 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <DoubleFrame
              src={about.portraitImage}
              alt="Abdessalam — portrait"
              width={720}
              height={900}
              className="max-w-md w-full"
            />
          </motion.div>

          {/* Body + stats */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 24 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            <div className="flex flex-col gap-5 text-cream/90 font-body text-base sm:text-lg leading-relaxed">
              {t(about.paragraphs).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <GoldDivider variant="double" width={140} className="self-start" />

            {/* Stat row */}
            <dl className="grid grid-cols-3 gap-6">
              {about.stats.map((stat) => (
                <div
                  key={stat.value}
                  className="flex flex-col items-start gap-1 border-l-2 border-gold/60 pl-4"
                >
                  <dt className="font-display text-3xl sm:text-4xl text-gold tracking-deco leading-none">
                    {stat.value}
                  </dt>
                  <dd className="text-[10px] sm:text-xs uppercase tracking-deco text-pewter font-body">
                    {t(stat.label)}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
