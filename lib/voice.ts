// Live Voice products that have their own page, header, footer and intro.
// To launch another (Voice G, A, E): add it here, add its logo to public/brand,
// create app/<slug>/layout.tsx + page.tsx, and give it an href in lib/site.ts.

export type VoiceSlug = "voice-r" | "voice-c";

export const voiceBrands: Record<VoiceSlug, {
  name: string;
  path: string;
  logo: string;
  /** logo width at 28px tall (header); files are ~4.4:1 */
  logoWidth: number;
  /** label for the #plans section in the header */
  plansLabel: string;
  footerLine: string;
}> = {
  "voice-r": {
    name: "Voice R",
    path: "/voice-r",
    logo: "/brand/voice-r.svg",
    logoWidth: 122,
    plansLabel: "Plans",
    footerLine: "AI phone ordering for restaurants. A product of OakVera.",
  },
  "voice-c": {
    name: "Voice C",
    path: "/voice-c",
    logo: "/brand/voice-c.svg",
    logoWidth: 123,
    plansLabel: "Pricing",
    footerLine: "AI phone ordering for meat markets, grocery and retail. A product of OakVera.",
  },
};

export const isVoiceSlug = (s: string): s is VoiceSlug => s in voiceBrands;
