"use client";

import { useLayoutEffect, useRef } from "react";
import { introKey } from "@/lib/intro";

/** Short product loading screen, once per browser session per product. Pure CSS
 *  animation; it never blocks clicks and fades itself out (.vr-intro in globals.css).
 *
 *  Hidden via html[data-vr-seen]: on a full page load the inline script in
 *  VoiceLayout sets it before first paint; on client-side navigation this layout
 *  effect sets it before paint. */
export function VoiceIntro({ slug, logo }: { slug: string; logo: string }) {
  // Decided once per mount (dev Strict Mode runs effects twice).
  const seen = useRef<boolean | null>(null);

  useLayoutEffect(() => {
    const key = introKey(slug);
    try {
      if (seen.current === null) {
        seen.current = sessionStorage.getItem(key) !== null;
        sessionStorage.setItem(key, "1");
      }
      if (seen.current) document.documentElement.setAttribute("data-vr-seen", "");
      else document.documentElement.removeAttribute("data-vr-seen");
    } catch {
      /* storage blocked: the intro simply plays */
    }
  }, [slug]);

  return (
    <div className="vr-intro" aria-hidden>
      <div className="vr-intro-inner">
        <img src={logo} alt="" width={244} height={56} className="vr-intro-logo" />
        <span className="vr-intro-bar"><i /></span>
      </div>
    </div>
  );
}
