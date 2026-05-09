"use client";

import { Instagram } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { brand, footer, nav } from "@/lib/content";
import { GoldDivider } from "@/components/art-deco/gold-divider";

/**
 * Footer — symmetric, ceremonial.
 *  - Top: studio mark centered, with sunburst divider
 *  - Middle: nav anchor links + social icons
 *  - Bottom: copyright + tagline split by a vertical rule
 */
export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/30 mt-24">
      {/* Subtle sunburst at the top edge */}
      <div className="relative">
        <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      </div>

      <div className="mx-auto max-w-decoWide px-6 py-16 flex flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4">
          <span className="font-display tracking-deco uppercase text-cream text-2xl">
            {brand.studio}
          </span>
          <GoldDivider variant="sunburst" width={140} />
          <span className="text-[11px] uppercase tracking-decoWide text-pewter font-body">
            {brand.city}
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] uppercase tracking-deco text-cream/70 hover:text-gold transition-colors font-body"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={brand.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center w-10 h-10 rotate-45 border border-gold/70 hover:border-gold hover:shadow-glow transition-all duration-300 group"
            aria-label="Instagram"
          >
            <Instagram size={14} className="-rotate-45 text-gold" />
          </a>
          <a
            href={brand.studioInstagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center w-10 h-10 rotate-45 border border-gold/70 hover:border-gold hover:shadow-glow transition-all duration-300 group"
            aria-label="ABM Studio Instagram"
          >
            <Instagram size={14} className="-rotate-45 text-gold" />
          </a>
        </div>

        <span aria-hidden className="block w-px h-6 bg-gold/40" />

        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-[11px] uppercase tracking-deco text-pewter font-body">
          <span>© {year} · {brand.studio} · {t(footer.rights)}</span>
          <span aria-hidden className="hidden sm:block w-px h-4 bg-gold/40" />
          <span className="italic normal-case tracking-decoTight text-pewter/80">
            {t(footer.motto)}
          </span>
        </div>
      </div>
    </footer>
  );
}
