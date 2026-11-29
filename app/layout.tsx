import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata = {
  title: "ClinStep — Prepare for clinical practice",
  description: "A structured place for healthcare students to learn, rehearse and reflect on clinical skills. Educational preparation, not a substitute for supervised practice.",
  applicationName: "ClinStep",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "ClinStep", statusBarStyle: "default" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" }
};
export const viewport: Viewport = { themeColor: "#f7f8fa", width: "device-width", initialScale: 1 };
export default function RootLayout({children}: Readonly<{children: ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}