"use client";

import { useEffect, useRef } from "react";

/**
 * Home hero lockup. On scroll the OV mark and the OAKVERA text drift right and
 * fade out (text slightly ahead of the mark). Once the lockup has gone, the
 * header's own logo sweeps in. Without JS it is a plain static lockup.
 */
export function FlyingLogo() {
  const lockup = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLImageElement>(null);
  const text = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const lk = lockup.current, mk = mark.current, tx = text.current;
    const header = document.querySelector<HTMLElement>(".header");
    if (!lk || !mk || !tx || !header) return;

    const root = document.documentElement;
    root.setAttribute("data-fly-logo", "");
    let dist = 1;
    let frame = 0;
    let landed = false;

    // dir: +1 drifts right, -1 drifts left
    const fade = (el: HTMLElement, f: number, dir: number) => {
      el.style.opacity = String(1 - f);
      el.style.transform = f > 0 ? `translateX(${dir * f * 28}px)` : "";
      el.style.filter = f > 0 ? `blur(${f * 3}px)` : "";
    };

    const update = () => {
      frame = 0;
      const t = Math.min(1, Math.max(0, window.scrollY / dist));
      fade(tx, Math.min(1, t * 1.6), 1); // text goes right
      fade(mk, Math.min(1, t * 1.6), -1); // mark and stripes go left
      const now = t >= 0.8;
      if (now !== landed) {
        landed = now;
        root.toggleAttribute("data-logo-landed", now);
      }
    };
    const measure = () => {
      // Fully faded by the time the lockup would slide under the header
      const top = lk.getBoundingClientRect().top + window.scrollY;
      dist = Math.max(80, top - header.offsetHeight);
      update();
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
      root.removeAttribute("data-fly-logo");
      root.removeAttribute("data-logo-landed");
    };
  }, []);

  return (
    <div ref={lockup} className="hero-lockup rise" style={{ "--d": 0 } as React.CSSProperties}>
      <img ref={text} className="hero-lockup-text" src="/brand/oakvera-text.svg" alt="OakVera" width={744} height={115} />
      <img ref={mark} className="hero-lockup-mark" src="/brand/oakvera-mark.svg" alt="" width={260} height={115} />
    </div>
  );
}
