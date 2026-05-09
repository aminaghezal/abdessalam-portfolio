/**
 * Single source of truth for all site copy.
 *
 * Bilingual: English + French (Algeria's francophone context).
 * Swap text here — components read via the useLanguage() hook.
 *
 * Photography images are Picsum placeholders. Replace `image` URLs
 * with /images/portfolio/yourfile.jpg when Abdessalam delivers his work.
 */

export type Lang = "en" | "fr";

export type Localized<T = string> = Record<Lang, T>;

export interface NavItem {
  href: string;
  label: Localized;
}

export interface PortfolioItem {
  /** Stable slug used as React key + filter id */
  id: string;
  /** Bilingual title overlay */
  title: Localized;
  /** Filter category — must match a key in `portfolio.categories` */
  category: "landscape" | "adventure" | "cinematography" | "portrait" | "travel";
  /** Aspect for the masonry: 'tall' | 'wide' | 'square' */
  aspect: "tall" | "wide" | "square";
  /** Replace with /images/portfolio/your-photo.jpg */
  image: string;
}

export interface Service {
  numeral: number; // Roman numeral display
  title: Localized;
  pitch: Localized;
  bullets: Localized<string[]>;
  priceLabel: Localized;
}

export interface Testimonial {
  quote: Localized;
  author: string;
  role: Localized;
  /** Optional avatar URL */
  avatar?: string;
}

/** ────────────────────────────────────────────────────────────────────
 *  ABM STUDIO — Abdessalam | Documentary & Nature Photography
 *  ──────────────────────────────────────────────────────────────────── */

export const brand = {
  name: "ABDESSALAM",
  studio: "ABM STUDIO",
  tagline: {
    en: "Documentary & Nature Photography",
    fr: "Photographie Documentaire & Nature",
  },
  city: "Oran, Algeria",
  email: "contact@abm.studio",       // placeholder — swap when known
  phone: "+213 0 00 00 00 00",       // placeholder
  instagram: "https://www.instagram.com/abdesslam1/",
  studioInstagram: "https://www.instagram.com/abm.studio1/",
  threads: "https://www.threads.net/@abdesslam1",
};

export const nav: NavItem[] = [
  { href: "#about",        label: { en: "About",        fr: "À propos" } },
  { href: "#portfolio",    label: { en: "Portfolio",    fr: "Portfolio" } },
  { href: "#services",     label: { en: "Services",     fr: "Services" } },
  { href: "#testimonials", label: { en: "Testimonials", fr: "Témoignages" } },
  { href: "#contact",      label: { en: "Contact",      fr: "Contact" } },
];

export const hero = {
  eyebrow: { en: "Est. MMXIX",        fr: "Fondé en MMXIX" },
  title:   { en: "ABDESSALAM",        fr: "ABDESSALAM" },
  subtitle:{
    en: "Documentary & Nature Photography",
    fr: "Photographie Documentaire & Nature",
  },
  intro: {
    en: "A visual chronicle of the wild — mountains, forests, and quiet moments captured with cinematic discipline.",
    fr: "Une chronique visuelle du sauvage — montagnes, forêts et moments silencieux capturés avec une discipline cinématographique.",
  },
  ctaPrimary:   { en: "View Portfolio",  fr: "Voir le portfolio" },
  ctaSecondary: { en: "Book a Session",  fr: "Réserver une séance" },
  scrollCue:    { en: "Scroll",          fr: "Défiler" },
};

export const about = {
  eyebrow: { en: "Chapter I",         fr: "Chapitre I" },
  heading: { en: "The Photographer",  fr: "Le Photographe" },
  paragraphs: {
    en: [
      "Born of restless curiosity and a love of the open frame, Abdessalam treats every shoot as fieldwork — equal parts patience, pursuit, and reverence for the subject.",
      "Operating under ABM Studio, his work moves between still photography and cinematography: documenting expeditions, landscapes, and the people who inhabit them. Each frame is composed with the geometry of classical cinema and the honesty of long-form documentary.",
      "Available for editorial commissions, brand campaigns, and bespoke documentary projects across North Africa and beyond.",
    ],
    fr: [
      "Né d'une curiosité sans repos et de l'amour du cadre ouvert, Abdessalam aborde chaque séance comme un travail de terrain — entre patience, poursuite et respect du sujet.",
      "Au sein d'ABM Studio, son travail oscille entre la photographie et la cinématographie : il documente expéditions, paysages et ceux qui les habitent. Chaque image est composée avec la géométrie du cinéma classique et l'honnêteté du documentaire au long cours.",
      "Disponible pour des commandes éditoriales, des campagnes de marque et des projets documentaires sur mesure en Afrique du Nord et au-delà.",
    ],
  },
  stats: [
    { value: "VI",  label: { en: "Years on the field", fr: "Années sur le terrain" } },
    { value: "120", label: { en: "Expeditions",        fr: "Expéditions" } },
    { value: "40+", label: { en: "Editorial features", fr: "Publications" } },
  ],
  /**
   * About-section image. Currently reuses the strongest "field shot" from
   * the May 2026 batch. When a true portrait of Abdessalam is delivered,
   * drop it at /images/about/portrait.jpg and update this path.
   */
  portraitImage: "/images/portfolio/3.PNG",
};

export const portfolio = {
  eyebrow: { en: "Chapter II",         fr: "Chapitre II" },
  heading: { en: "Selected Works",     fr: "Œuvres choisies" },
  description: {
    en: "A curated cross-section of recent commissions and personal explorations.",
    fr: "Une sélection de commandes récentes et d'explorations personnelles.",
  },
  // Filter chips
  categories: {
    all:           { en: "All",            fr: "Tout" },
    landscape:     { en: "Landscape",      fr: "Paysage" },
    adventure:     { en: "Adventure",      fr: "Aventure" },
    cinematography:{ en: "Cinematography", fr: "Cinématographie" },
    portrait:      { en: "Portrait",       fr: "Portrait" },
    travel:        { en: "Travel",         fr: "Voyage" },
  } as Record<string, Localized>,
  // ────────────────────────────────────────────────────────────────
  // Real work delivered by Abdessalam (May 2026 batch).
  // To add more, drop files in /public/images/portfolio/ and append
  // entries below. Aspects: 'tall' | 'wide' | 'square' control the
  // masonry layout (tall items span 2 rows on lg+).
  // ────────────────────────────────────────────────────────────────
  items: [
    {
      id: "p1",
      category: "landscape",
      aspect: "square",
      title: { en: "Coastal Sentinel", fr: "Sentinelle côtière" },
      image: "/images/portfolio/1.PNG",
    },
    {
      id: "p2",
      category: "adventure",
      aspect: "square",
      title: { en: "Off the Rocks", fr: "Au fil des roches" },
      image: "/images/portfolio/2.PNG",
    },
    {
      id: "p3",
      category: "cinematography",
      aspect: "tall",
      title: { en: "The Long Walk", fr: "La longue marche" },
      image: "/images/portfolio/3.PNG",
    },
    {
      id: "p4",
      category: "travel",
      aspect: "wide",
      title: { en: "Among Stones", fr: "Parmi les pierres" },
      image: "/images/portfolio/4.PNG",
    },
    {
      id: "p5",
      category: "cinematography",
      aspect: "tall",
      title: { en: "Hours of Rust", fr: "Heures de rouille" },
      image: "/images/portfolio/5.PNG",
    },
  ] satisfies PortfolioItem[],
};

export const services = {
  eyebrow: { en: "Chapter III",       fr: "Chapitre III" },
  heading: { en: "Commissions",       fr: "Commandes" },
  description: {
    en: "Three tiers of engagement. Custom projects always welcome.",
    fr: "Trois niveaux d'engagement. Projets sur mesure toujours bienvenus.",
  },
  tiers: [
    {
      numeral: 1,
      title: { en: "The Single Frame",     fr: "L'image unique" },
      pitch: {
        en: "Editorial portrait or single-location commission. Half-day shoot.",
        fr: "Portrait éditorial ou commande sur un seul lieu. Demi-journée.",
      },
      bullets: {
        en: [
          "Pre-production consultation",
          "4-hour shoot, one location",
          "20 fully-retouched images",
          "Personal-use license",
        ],
        fr: [
          "Consultation pré-production",
          "Séance de 4 h, un lieu",
          "20 images retouchées",
          "Licence usage personnel",
        ],
      },
      priceLabel: { en: "On request", fr: "Sur demande" },
    },
    {
      numeral: 2,
      title: { en: "The Expedition",       fr: "L'expédition" },
      pitch: {
        en: "Multi-day documentary or campaign across one or two locations.",
        fr: "Documentaire ou campagne sur plusieurs jours, un à deux lieux.",
      },
      bullets: {
        en: [
          "Treatment + storyboarding",
          "Up to 3 shoot days",
          "60 retouched images + B-roll",
          "Commercial license, regional",
        ],
        fr: [
          "Traitement + storyboard",
          "Jusqu'à 3 jours de tournage",
          "60 images retouchées + B-roll",
          "Licence commerciale, régionale",
        ],
      },
      priceLabel: { en: "On request", fr: "Sur demande" },
    },
    {
      numeral: 3,
      title: { en: "The Long Form",        fr: "Le long-métrage" },
      pitch: {
        en: "Brand films and long-form documentary projects, end to end.",
        fr: "Films de marque et documentaires longs, de bout en bout.",
      },
      bullets: {
        en: [
          "Concept-to-delivery production",
          "Director-led crew",
          "Full image + motion package",
          "Worldwide commercial license",
        ],
        fr: [
          "Production de A à Z",
          "Équipe sous direction artistique",
          "Pack image + motion complet",
          "Licence commerciale mondiale",
        ],
      },
      priceLabel: { en: "On request", fr: "Sur demande" },
    },
  ] satisfies Service[],
};

export const testimonials = {
  eyebrow: { en: "Chapter IV",        fr: "Chapitre IV" },
  heading: { en: "Kind Words",        fr: "Témoignages" },
  description: {
    en: "Trusted by editors, agencies, and adventurous brands.",
    fr: "La confiance d'éditeurs, d'agences et de marques aventureuses.",
  },
  items: [
    {
      quote: {
        en: "Abdessalam delivered a documentary set that completely shaped our launch story. Patient on the field, precise in post.",
        fr: "Abdessalam a livré un reportage qui a entièrement façonné le récit de notre lancement. Patient sur le terrain, précis en post.",
      },
      author: "S. Benhamza",
      role: { en: "Brand Director, Maison Verte", fr: "Directrice de marque, Maison Verte" },
    },
    {
      quote: {
        en: "Rare to find a photographer who reads light like a cinematographer. Hired twice, will hire again.",
        fr: "Rare de trouver un photographe qui lit la lumière comme un chef opérateur. Engagé deux fois, je le rappellerai.",
      },
      author: "Y. Ouahab",
      role: { en: "Editor, Atlas Quarterly", fr: "Rédacteur, Atlas Quarterly" },
    },
    {
      quote: {
        en: "The expedition coverage was honest, beautiful, and on time. ABM Studio is a serious operation.",
        fr: "La couverture d'expédition fut honnête, belle et livrée à temps. ABM Studio est une équipe sérieuse.",
      },
      author: "L. Mokrane",
      role: { en: "Producer, Sahara Films", fr: "Productrice, Sahara Films" },
    },
  ] satisfies Testimonial[],
};

export const contact = {
  eyebrow: { en: "Chapter V",          fr: "Chapitre V" },
  heading: { en: "Begin a Project",    fr: "Lancer un projet" },
  description: {
    en: "Tell me about your story. I respond within two business days.",
    fr: "Parlez-moi de votre projet. Je réponds sous deux jours ouvrés.",
  },
  fields: {
    name:    { en: "Full Name",    fr: "Nom complet" },
    email:   { en: "Email",        fr: "Adresse email" },
    subject: { en: "Subject",      fr: "Sujet" },
    message: { en: "Your Project", fr: "Votre projet" },
    submit:  { en: "Send Inquiry", fr: "Envoyer la demande" },
  },
  alt: {
    en: "Or reach out directly via Instagram or email.",
    fr: "Ou contactez-moi directement via Instagram ou email.",
  },
};

export const footer = {
  rights: {
    en: "All rights reserved.",
    fr: "Tous droits réservés.",
  },
  motto: {
    en: "Crafted with discipline. Delivered with care.",
    fr: "Conçu avec discipline. Livré avec soin.",
  },
};
