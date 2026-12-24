"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Home opening. The OakVera lockup appears alone in the centre of the screen, then
 * splits apart (mark left, OAKVERA right) and fades while the cover reveals the page.
 * A reload always starts at the top. Skipped for reduced motion.
 */
export function LogoIntro() {
  const cover = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Reloads start at the top instead of jumping back to the last position or #section.
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (nav?.type === "reload") {
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const el = cover.current;
    const mark = el?.querySelector<HTMLElement>(".intro-mark");
    const text = el?.querySelector<HTMLElement>(".intro-text");
    const bg = el?.querySelector<HTMLElement>(".intro-bg");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !mark || !text || !bg || reduce || window.scrollY > 0) {
      setDone(true);
      return;
    }

    // The lockup splits: the OV mark drifts left, OAKVERA drifts right, both blur out.
    const dist = Math.min(240, window.innerWidth * 0.18);
    const ease = "cubic-bezier(0.77, 0, 0.175, 1)";
    const out = (x: number) => [
      { transform: "none", opacity: 1, filter: "blur(0)" },
      { transform: `translateX(${x}px)`, opacity: 0, filter: "blur(6px)" },
    ];
    const timing = { duration: 900, delay: 1100, easing: ease, fill: "forwards" as const };
    const anims = [
      mark.animate(out(-dist), timing),
      text.animate(out(dist), { ...timing, delay: 1050 }),
      bg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, delay: 1450, easing: "ease", fill: "forwards" }),
    ];
    let cancelled = false;
    Promise.all(anims.map((a) => a.finished)).then(() => { if (!cancelled) setDone(true); }, () => {});
    return () => { cancelled = true; anims.forEach((a) => a.cancel()); };
  }, []);

  useEffect(() => () => { if ("scrollRestoration" in history) history.scrollRestoration = "auto"; }, []);

  if (done) return null;
  return (
    <div ref={cover} className="logo-intro" aria-hidden>
      <div className="intro-bg" />
      <div className="intro-lockup">
        <div className="intro-in">
          <img className="intro-text" src="/brand/oakvera-text.svg" alt="" width={744} height={115} />
          <img className="intro-mark" src="/brand/oakvera-mark.svg" alt="" width={260} height={115} />
        </div>
      </div>
      <noscript><style>{`.logo-intro{display:none}`}</style></noscript>
    </div>
  );
}
