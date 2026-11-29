import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata = {
  title: "ClinStep — Practical learning for healthcare students",
  description: "Open, video-led learning paths with guided scenarios and knowledge checks. Prepare for supervised clinical practice.",
  applicationName: "ClinStep",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  openGraph: {
    title: "ClinStep",
    description: "Prepare with purpose. Practise with confidence.",
    type: "website",
    images: [{ url: "/og-cover.jpg", width: 1200, height: 630, alt: "ClinStep clinical learning" }]
  }
};
export const viewport: Viewport = { themeColor: "#174d70", width: "device-width", initialScale: 1 };
export default function RootLayout({children}: Readonly<{children: ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
