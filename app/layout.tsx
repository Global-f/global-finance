import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import GoogleTranslateLoader from "./GoogleTranslateLoader";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GLOBAL FINANCE — Accompagnement et information financière",
    template: "%s | GLOBAL FINANCE",
  },
  description:
    "GLOBAL FINANCE accompagne particuliers et entrepreneurs dans la compréhension et la structuration de leurs projets financiers. Site de démonstration.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-nuit-950 font-sans text-white antialiased">
        {children}
                   <GoogleTranslateLoader />       
      </body>
    </html>
  );
}
