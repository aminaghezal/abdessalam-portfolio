"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { testimonials } from "@/lib/content";
import { SectionHeading } from "@/components/art-deco/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { RotatedDiamond } from "@/components/art-deco/rotated-diamond";

/**
 * Testimonials — Chapter IV.
 * 3-up grid of cards, each with a rotated-diamond quote glyph,
 * the testimonial body, then the author + role line below a hairline.
 */
export function Testimonials() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  return (
    <section id="testimonials" className="py-32 px-6">
      <div className="mx-auto max-w-deco flex flex-col items-center gap-16">
        <SectionHeading
          eyebrow={t(testimonials.eyebrow)}
          heading={t(testimonials.heading)}
          description={t(testimonials.description)}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {testimonials.items.map((item, idx) => (
            <motion.div
              key={item.author}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: "easeOut", delay: idx * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="flex flex-col gap-6 p-8">
                  <RotatedDiamond size={48}>
                    <Quote size={16} />
                  </RotatedDiamond>

                  <p className="text-cream/90 font-body text-base sm:text-lg leading-relaxed italic">
                    “{t(item.quote)}”
                  </p>

                  <div className="flex flex-col gap-1 mt-2 pt-4 border-t border-gold/20">
                    <span className="font-display tracking-deco uppercase text-gold text-sm">
                      {item.author}
                    </span>
                    <span className="text-xs uppercase tracking-deco text-pewter font-body">
                      {t(item.role)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
