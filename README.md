# Abdessalam · ABM Studio — Portfolio Landing Page

An Art Deco portfolio landing page for **Abdessalam**, documentary & nature photographer based in Oran, Algeria, operating under **ABM Studio** ([@abdesslam1](https://www.instagram.com/abdesslam1/) · [@abm.studio1](https://www.instagram.com/abm.studio1/)).

Built with Next.js 15, TypeScript, Tailwind CSS v3.4, and Framer Motion. Bilingual **English / French** with a runtime toggle.

---

## Quick start

```bash
cd abdessalam-portfolio
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build && npm start   # production build + local preview
```

---

## Stack

| Layer            | Choice                                                |
| ---------------- | ----------------------------------------------------- |
| Framework        | Next.js 15 (App Router) + TypeScript                  |
| Styling          | Tailwind CSS 3.4 — tokens centralized via CSS vars    |
| Animation        | Framer Motion 11                                      |
| Icons            | Lucide React                                          |
| Fonts            | Marcellus (display) + Josefin Sans (body) via `next/font` |
| i18n             | Lightweight context (`components/language-provider`)  |
| Placeholder imgs | `picsum.photos` — swap to `/public/images` for real ones |

---

## Project structure

```
abdessalam-portfolio/
├── app/
│   ├── globals.css          # Tokens, crosshatch, grain, base styles
│   ├── layout.tsx           # Fonts + LanguageProvider + metadata
│   └── page.tsx             # Composes every section
├── components/
│   ├── language-provider.tsx
│   ├── ui/                  # Design-system primitives
│   │   ├── button.tsx       # <Button> + <ButtonLink>
│   │   ├── card.tsx
│   │   └── input.tsx        # <Input>, <Textarea>, <Field>
│   ├── art-deco/            # Decorative building blocks
│   │   ├── corner-brackets.tsx
│   │   ├── gold-divider.tsx
│   │   ├── rotated-diamond.tsx
│   │   ├── double-frame.tsx
│   │   ├── roman-numeral.tsx
│   │   ├── sunburst-radial.tsx
│   │   └── section-heading.tsx
│   └── sections/            # Page sections
│       ├── nav.tsx          # Sticky nav + mobile drawer + EN/FR toggle
│       ├── hero.tsx
│       ├── about.tsx
│       ├── portfolio.tsx    # Filterable masonry
│       ├── services.tsx     # I / II / III tiers
│       ├── testimonials.tsx
│       ├── contact.tsx      # Form scaffolded; wire up your backend
│       └── footer.tsx
├── lib/
│   ├── utils.ts             # cn() + toRoman()
│   └── content.ts           # ⭐ All copy + image URLs live here
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── hero/
│       ├── about/
│       └── portfolio/
├── tailwind.config.ts
└── next.config.ts
```

---

## Where to swap placeholders

Everything is in **`lib/content.ts`** — one file. No need to touch components for normal edits.

### 1. Change copy

The whole site is keyed off this file. Each piece of text is `{ en: "…", fr: "…" }`:

```ts
export const hero = {
  title: { en: "ABDESSALAM", fr: "ABDESSALAM" },
  intro: { en: "...", fr: "..." },
  // ...
};
```

Edit either language; the toggle in the nav handles the rest.

### 2. Replace images

All image URLs in `lib/content.ts` currently point to `picsum.photos` (random placeholder photos). When Abdessalam ships his selected images:

1. Drop files into `public/images/portfolio/`, `public/images/about/`, etc.
2. Replace the `image` URLs in `lib/content.ts`:

```ts
// Before
{ id: "p1", image: "https://picsum.photos/seed/abm-1/640/900", ... }

// After
{ id: "p1", image: "/images/portfolio/atlas-range.jpg", ... }
```

Once all images are local, you can simplify `next.config.ts` by deleting the `remotePatterns` array.

### 3. Update contact info

Edit the `brand` block at the top of `lib/content.ts`:

```ts
export const brand = {
  email: "...",
  phone: "...",
  instagram: "...",
  // ...
};
```

### 4. Wire up the contact form

`components/sections/contact.tsx` currently `preventDefault`s on submit and shows a success message. To make it real, replace the `onSubmit` handler with:

- A POST to `app/api/contact/route.ts` that emails via Resend / Postmark, **or**
- A drop-in service like Formspree, Web3Forms, or Getform.

---

## Design system — at a glance

**Colors** (`app/globals.css`):

| Token              | Hex       | Usage                       |
| ------------------ | --------- | --------------------------- |
| Obsidian (`bg`)    | `#0A0A0A` | Page background             |
| Charcoal (`card`)  | `#141414` | Card surfaces               |
| Cream (`fg`)       | `#F2F0E4` | Primary text                |
| Gold (accent)      | `#D4AF37` | Borders, dividers, headings |
| Gold-light         | `#F2E8C4` | Hover/highlight             |
| Midnight (2nd)     | `#1E3D59` | Inactive states             |
| Pewter (muted)     | `#888888` | Secondary text              |

**Type:** Marcellus (serif display, all-caps, `tracking-deco` 0.2em) + Josefin Sans (body).

**Hard rules baked into the system:**

- `rounded-none` everywhere — sharp edges only
- All-caps display text with extreme tracking
- Glow effects (`shadow-glow`) instead of drop shadows
- Crosshatch + grain overlays on `<body>`
- Roman numerals for service tiers
- Rotated-diamond containers for icons (45° outer, -45° inner)
- Double-frame images with grayscale → color hover
- L-bracket corner decorations on cards (`<CornerBrackets />`)

To tune the texture intensity, edit the two CSS variables at the top of `app/globals.css`:

```css
--crosshatch-opacity: 0.045;
--grain-opacity: 0.06;
```

---

## Sections — narrative order

Each section maps to a "chapter" eyebrow:

| Anchor          | Chapter | Section        |
| --------------- | ------- | -------------- |
| `#top` / Hero   | —       | Hero           |
| `#about`        | I       | About          |
| `#portfolio`    | II      | Portfolio      |
| `#services`     | III     | Services       |
| `#testimonials` | IV      | Testimonials   |
| `#contact`      | V       | Contact        |

---

## Accessibility notes

- All interactive elements meet WCAG AA contrast on the obsidian background
- Buttons have visible 2px gold focus rings with offset
- Decorative SVGs / corner brackets are `aria-hidden`
- Form inputs have associated `<label>` via `<Field>`
- Reduced-motion users get static reveals (handled by `useReducedMotion`)
- Minimum 48px touch targets on all interactive controls

---

## Deploy

Vercel one-click works (no env vars required). Otherwise any Node host that runs `next start` works fine.

---

## License

Private — all rights reserved by Abdessalam · ABM Studio.
"# abdessalam-portfolio" 
