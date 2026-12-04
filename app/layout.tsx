import type { Metadata, Viewport } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const uiFont = Source_Sans_3({ subsets: ["latin"], variable: "--font-ui", display: "swap" });
const displayFont = Source_Serif_4({ subsets: ["latin"], variable: "--font-display", display: "swap" });
export const metadata: Metadata = {
  title: "ClinStep | Clinical learning and simulation",
  description: "Source-governed clinical learning and simulation for health-professions learners. Learn, rehearse and reflect before supervised practice.",
  applicationName: "ClinStep",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  openGraph: {
    title: "ClinStep | Clinical learning and simulation",
    description: "Learn, rehearse and reflect before supervised practice.",
    type: "website",
    images: [{ url: "https://images.unsplash.com/photo-1783519890730-3436fd0bf965?auto=format&fit=crop&w=1200&q=85", width: 1200, height: 630, alt: "Nursing students practising in a clinical simulation lab" }]
  }
};
export const viewport: Viewport = { themeColor: "#123b5d", width: "device-width", initialScale: 1 };
export default function RootLayout({children}: Readonly<{children: ReactNode}>) {
  return <html lang="en"><body className={`${uiFont.variable} ${displayFont.variable}`}>{children}</body></html>;
}
