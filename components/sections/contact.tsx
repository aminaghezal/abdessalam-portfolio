"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Instagram, Mail, Phone, Send } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { brand, contact } from "@/lib/content";
import { SectionHeading } from "@/components/art-deco/section-heading";
import { Input, Textarea, Field } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { GoldDivider } from "@/components/art-deco/gold-divider";

/**
 * Contact — Chapter V.
 * Two columns: copy + direct-contact strip on the left, form on the right.
 *
 * The form is a non-functional scaffold — it `preventDefault`s and shows
 * a success state. Wire up to your API route, Formspree, or mailto when ready.
 */
export function Contact() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-32 px-6 relative">
      <div className="mx-auto max-w-deco flex flex-col items-center gap-16">
        <SectionHeading
          eyebrow={t(contact.eyebrow)}
          heading={t(contact.heading)}
          description={t(contact.description)}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full">
          {/* Direct contact column */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -16 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <p className="text-pewter font-body text-base sm:text-lg leading-relaxed">
              {t(contact.alt)}
            </p>

            <GoldDivider variant="double" width={120} />

            <ul className="flex flex-col gap-5">
              <ContactRow
                icon={<Mail size={16} />}
                label={t({ en: "Email", fr: "Email" })}
                value={brand.email}
                href={`mailto:${brand.email}`}
              />
              <ContactRow
                icon={<Phone size={16} />}
                label={t({ en: "Phone", fr: "Téléphone" })}
                value={brand.phone}
                href={`tel:${brand.phone.replace(/\s+/g, "")}`}
              />
              <ContactRow
                icon={<Instagram size={16} />}
                label={t({ en: "Instagram", fr: "Instagram" })}
                value="@abdesslam1"
                href={brand.instagram}
              />
              <ContactRow
                icon={<Instagram size={16} />}
                label={t({ en: "Studio", fr: "Studio" })}
                value="@abm.studio1"
                href={brand.studioInstagram}
              />
            </ul>
          </motion.div>

          {/* Form column */}
          <motion.form
            initial={reduce ? false : { opacity: 0, x: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="lg:col-span-7 relative bg-charcoal/60 border border-gold/30 p-8 sm:p-10 flex flex-col gap-6"
          >
            <span aria-hidden className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-gold/60" />
            <span aria-hidden className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-gold/60" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Field id="name" label={t(contact.fields.name)}>
                <Input id="name" name="name" required autoComplete="name" />
              </Field>
              <Field id="email" label={t(contact.fields.email)}>
                <Input id="email" name="email" type="email" required autoComplete="email" />
              </Field>
            </div>

            <Field id="subject" label={t(contact.fields.subject)}>
              <Input id="subject" name="subject" required />
            </Field>

            <Field id="message" label={t(contact.fields.message)}>
              <Textarea id="message" name="message" rows={6} required />
            </Field>

            <div className="flex items-center justify-between gap-4 pt-2">
              <span className="text-[10px] uppercase tracking-deco text-pewter font-body">
                {submitted
                  ? t({
                      en: "Message received — thank you.",
                      fr: "Message reçu — merci.",
                    })
                  : ""}
              </span>
              <Button
                type="submit"
                variant="solid"
                size="lg"
                disabled={submitted}
                className="gap-3"
              >
                <Send size={14} />
                {t(contact.fields.submit)}
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <li className="group flex items-center gap-5 border-l-2 border-gold/40 pl-4 hover:border-gold transition-colors">
      <span className="inline-flex items-center justify-center w-10 h-10 rotate-45 border border-gold/70 group-hover:border-gold transition-colors">
        <span className="-rotate-45 text-gold">{icon}</span>
      </span>
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className="flex flex-col"
      >
        <span className="text-[10px] uppercase tracking-deco text-pewter font-body">
          {label}
        </span>
        <span className="font-body text-cream group-hover:text-gold transition-colors text-sm sm:text-base">
          {value}
        </span>
      </a>
    </li>
  );
}
