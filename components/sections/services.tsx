"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { services } from "@/lib/content";
import { SectionHeading } from "@/components/art-deco/section-heading";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { RomanNumeral } from "@/components/art-deco/roman-numeral";
import { GoldDivider } from "@/components/art-deco/gold-divider";

/**
 * Services — Chapter III.
 * Three tiers in equal-width cards. Roman numeral I/II/III sits inside a
 * rotated diamond at the top of each card. Hover lifts the card.
 */
export function Services() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  return (
    <section id="services" className="py-32 px-6 bg-charcoal/30 relative">
      {/* Top + bottom hairline gold rules to mark "tier" of the page */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto max-w-deco flex flex-col items-center gap-16">
        <SectionHeading
          eyebrow={t(services.eyebrow)}
          heading={t(services.heading)}
          description={t(services.description)}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {services.tiers.map((tier, idx) => (
            <motion.div
              key={tier.numeral}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: "easeOut", delay: idx * 0.1 }}
            >
              <Card className="h-full flex flex-col">
                <CardHeader className="flex flex-col items-center text-center gap-5 py-10">
                  {/* Roman numeral in diamond */}
                  <div className="relative">
                    <span
                      aria-hidden
                      className="block w-20 h-20 rotate-45 border-2 border-gold/70 group-hover:border-gold transition-colors duration-500"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <RomanNumeral value={tier.numeral} size="md" />
                    </span>
                  </div>
                  <GoldDivider variant="line" width={48} />
                  <CardTitle>{t(tier.title)}</CardTitle>
                  <CardDescription className="px-2">
                    {t(tier.pitch)}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col gap-4">
                  {t(tier.bullets).map((b) => (
                    <div key={b} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex items-center justify-center w-5 h-5 rotate-45 border border-gold/80 shrink-0">
                        <Check size={10} className="-rotate-45 text-gold" />
                      </span>
                      <span className="text-sm sm:text-base text-cream/85 font-body leading-relaxed">
                        {b}
                      </span>
                    </div>
                  ))}
                </CardContent>

                <CardFooter className="flex flex-col gap-4 items-stretch">
                  <div className="flex items-baseline justify-between border-t border-gold/20 pt-4">
                    <span className="text-[10px] uppercase tracking-deco text-pewter font-body">
                      {t(tier.priceLabel)}
                    </span>
                  </div>
                  <ButtonLink href="#contact" variant="default" size="md" className="w-full">
                    {t({ en: "Inquire", fr: "Demander" })}
                  </ButtonLink>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
