import type { Metadata } from "next";
import { Inter, Playfair_Display, Noto_Sans_Lao } from "next/font/google";
import { profile } from "@/data/profile";
import { asset } from "@/lib/utils";
import { LanguageProvider, LanguageSwitch } from "@/components/language";
import "./globals.css";

const sans = Inter({ variable: "--font-inter", subsets: ["latin"] });
const serif = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});
const lao = Noto_Sans_Lao({ variable: "--font-lao", subsets: ["lao"] });

export const metadata: Metadata = {
  title: `${profile.name.en} · ${profile.name.lo}`,
  description: `${profile.tagline.lo} · ${profile.tagline.en}`,
  openGraph: {
    title: `${profile.name.en} · ${profile.name.lo}`,
    description: `${profile.tagline.lo} · ${profile.tagline.en}`,
    images: profile.photo ? [asset(profile.photo)] : [],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="lo" className={`${sans.variable} ${serif.variable} ${lao.variable}`}>
      <body className="antialiased">
        <LanguageProvider>
          <LanguageSwitch />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
