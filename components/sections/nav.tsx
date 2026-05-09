"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { brand, nav } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Sticky navigation bar.
 *  - On scroll: gains a charcoal backdrop + bottom gold rule
 *  - Right side: anchor links + EN/FR toggle pill
 *  - Mobile: hamburger that opens a full-height drawer
 */

export function Nav() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-obsidian/85 backdrop-blur-md border-b border-gold/30 shadow-glow"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <div className="mx-auto max-w-decoWide px-6 lg:px-10 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#top"
          className="font-display tracking-deco uppercase text-cream text-base sm:text-lg flex items-center gap-3"
          aria-label={brand.studio}
        >
          <span className="inline-block w-2 h-2 rotate-45 bg-gold" aria-hidden />
          {brand.studio}
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-xs uppercase tracking-deco text-cream/80 hover:text-gold transition-colors duration-300 font-body
                         after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-1.5 after:h-px after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-500 after:origin-left"
            >
              {t(item.label)}
            </a>
          ))}
          <LangToggle lang={lang} onChange={setLang} />
        </nav>

        {/* Mobile trigger */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden p-2 text-gold hover:text-gold-light transition-colors"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50 bg-obsidian/98 backdrop-blur-lg flex flex-col">
          <div className="h-16 flex items-center justify-between px-6 border-b border-gold/30">
            <span className="font-display tracking-deco uppercase text-cream">
              {brand.studio}
            </span>
            <button
              onClick={() => setOpen(false)}
              className="p-2 text-gold hover:text-gold-light"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          <nav className="flex-1 flex flex-col items-center justify-center gap-8 px-6">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl uppercase tracking-deco text-cream hover:text-gold transition-colors"
              >
                {t(item.label)}
              </a>
            ))}
            <LangToggle lang={lang} onChange={setLang} className="mt-6" />
          </nav>
        </div>
      )}
    </header>
  );
}

/** EN / FR pill toggle — split by a vertical gold rule */
function LangToggle({
  lang,
  onChange,
  className,
}: {
  lang: "en" | "fr";
  onChange: (l: "en" | "fr") => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "inline-flex items-center border border-gold/60 px-1 h-9 select-none",
        className,
      )}
    >
      <LangButton active={lang === "en"} onClick={() => onChange("en")}>EN</LangButton>
      <span className="w-px h-4 bg-gold/50" aria-hidden />
      <LangButton active={lang === "fr"} onClick={() => onChange("fr")}>FR</LangButton>
    </div>
  );
}

function LangButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-7 px-3 text-[10px] tracking-deco uppercase font-body transition-colors duration-300",
        active ? "text-obsidian bg-gold" : "text-cream/70 hover:text-gold",
      )}
    >
      {children}
    </button>
  );
}
