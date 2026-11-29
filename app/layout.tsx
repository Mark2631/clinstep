import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata = {
  title: "ClinStep — Learn the skill. Understand the why.",
  description: "Video-led courses and guided study routes for healthcare students. Prepare for supervised clinical practice.",
  applicationName: "ClinStep",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "ClinStep", statusBarStyle: "default" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" }
};
export const viewport: Viewport = { themeColor: "#174a72", width: "device-width", initialScale: 1 };
export default function RootLayout({children}: Readonly<{children: ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}