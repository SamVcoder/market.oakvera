import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "./globals.css";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "OakVera | AI solutions for business", template: "%s · OakVera" },
  description: "AI voice agents that answer calls and take orders for restaurants and retail, so your team can focus on the people in front of them.",
  openGraph: { siteName: "OakVera", type: "website" },
};

export const viewport: Viewport = { themeColor: "#050505" };

// Header and footer live in each brand's layout: app/(site) for OakVera, app/voice-r for Voice R.
// suppressHydrationWarning: the Voice R intro script marks <html> before React hydrates.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {children}
        <Reveal />
      </body>
    </html>
  );
}
