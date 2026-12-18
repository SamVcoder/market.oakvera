"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  /** sticky: 0→1 while a tall section scrolls past its sticky stage.
   *  pass:   0→1 while an element travels up through the viewport. */
  mode: "sticky" | "pass";
  id?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  /** Optional: also write data-step = floor(p * steps.scale + steps.offset), clamped to 0..steps.max */
  steps?: { scale: number; offset: number; max: number };
};

/** Writes scroll progress to the CSS variable --p so CSS can drive the animation. */
export function ScrollScene({ mode, id, className, style, children, steps }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = mode === "sticky"
        ? -r.top / Math.max(1, r.height - vh)
        : (vh * 0.9 - r.top) / (r.height + vh * 0.5);
      const p = Math.min(1, Math.max(0, raw));
      el.style.setProperty("--p", p.toFixed(4));
      if (steps) el.dataset.step = String(Math.min(steps.max, Math.max(0, Math.floor(p * steps.scale + steps.offset))));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [mode, steps?.scale, steps?.offset, steps?.max]);

  return <div ref={ref} id={id} className={className} style={style}>{children}</div>;
}
