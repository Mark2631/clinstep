import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata = {
  title: "ClinStep | Learn · Practice · Assess",
  description: "A clearer way for healthcare students to learn clinical concepts, practice decisions and assess understanding before supervised practical learning.",
  applicationName: "ClinStep",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  openGraph: {
    title: "ClinStep | Learn · Practice · Assess",
    description: "Learn the why. Practice the thinking. Prepare for the practical.",
    type: "website",
    images: [{ url: "https://images.unsplash.com/photo-1783519890730-3436fd0bf965?auto=format&fit=crop&w=1200&q=85", width: 1200, height: 630, alt: "Nursing students practising in a clinical simulation lab" }]
  }
};
export const viewport: Viewport = { themeColor: "#174d70", width: "device-width", initialScale: 1 };
export default function RootLayout({children}: Readonly<{children: ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
