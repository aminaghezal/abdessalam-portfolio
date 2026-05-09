import type { Metadata } from "next";
import { Marcellus, Josefin_Sans } from "next/font/google";
import { LanguageProvider } from "@/components/language-provider";
import "./globals.css";

/**
 * Fonts — loaded via next/font (zero layout shift, self-hosted).
 *  - Marcellus → display, classical Roman with Art Deco bones
 *  - Josefin Sans → body, geometric sans with vintage feel
 *
 * Tailwind references the CSS variables exposed below.
 */
const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
});

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-josefin",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdessalam · ABM Studio — Documentary & Nature Photography",
  description:
    "Abdessalam is a documentary and nature photographer based in Oran, Algeria. Editorial commissions, brand campaigns, and long-form documentary projects under ABM Studio.",
  metadataBase: new URL("https://abm.studio"),
  openGraph: {
    title: "Abdessalam · ABM Studio",
    description:
      "Documentary & Nature Photography from Oran, Algeria.",
    type: "website",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${josefin.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-obsidian text-cream antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
