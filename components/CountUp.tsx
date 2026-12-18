"use client";

import { useEffect, useRef } from "react";

/** Renders the final number (server, no-JS, reduced motion, already on screen);
 *  otherwise counts up from 0 the first time it scrolls into view. */
export function CountUp({ value, prefix = "", duration = 1100 }: { value: number; prefix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // visible on load: no count

    const show = (n: number) => { el.textContent = `${prefix}${n}`; };
    show(0);
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      const start = performance.now() + 250; // let the column land first
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / duration));
        show(Math.round(value * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(el);

    return () => { io.disconnect(); cancelAnimationFrame(frame); show(value); };
  }, [value, prefix, duration]);

  return <span ref={ref} className="count">{prefix}{value}</span>;
}
