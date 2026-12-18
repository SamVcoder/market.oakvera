import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "./globals.css";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "OakVera: intelligence with purpose", template: "%s · OakVera" },
  description: "OakVera is an AI business solutions company. Our Voice family answers calls and takes orders for restaurants and retail.",
  openGraph: { siteName: "OakVera", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0c1f19" };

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
