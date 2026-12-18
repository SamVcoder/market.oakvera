"use client";

import { useEffect, useRef, type RefObject } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

export type MapDot = {
  start: { lat: number; lng: number; label?: string };
  end: { lat: number; lng: number; label?: string };
};

const projectPoint = (lat: number, lng: number) => ({
  x: (lng + 180) * (800 / 360),
  y: (90 - lat) * (400 / 180),
});

const createCurvedPath = (start: { x: number; y: number }, end: { x: number; y: number }) => {
  const midX = (start.x + end.x) / 2;
  const midY = Math.min(start.y, end.y) - 50;
  return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
};

// The OV mark's swoosh: deep green tail into a bright lime head.
const SWOOSH = [
  { offset: "0%", color: "#142718", opacity: 0 },
  { offset: "35%", color: "#275C19", opacity: 0.9 },
  { offset: "70%", color: "#6ECA03", opacity: 1 },
  { offset: "100%", color: "#C5FF0F", opacity: 1 },
];

function Point({ lat, lng, color, pulse, hub }: { lat: number; lng: number; color: string; pulse: boolean; hub?: boolean }) {
  const { x, y } = projectPoint(lat, lng);
  const r = hub ? 3.2 : 2;
  return (
    <g>
      {hub && <circle cx={x} cy={y} r="7" fill="none" stroke={color} strokeOpacity="0.5" strokeWidth="0.8" />}
      <circle cx={x} cy={y} r={r} fill={color} />
      {pulse && (
        <circle cx={x} cy={y} r={r} fill={color} opacity="0.5">
          <animate attributeName="r" from={r} to={hub ? 14 : 8} dur="1.5s" begin="0s" repeatCount="indefinite" />
          <animate attributeName="opacity" from="0.5" to="0" dur="1.5s" begin="0s" repeatCount="indefinite" />
        </circle>
      )}
    </g>
  );
}

export function WorldMapArcs({ dots, lineColor }: { dots: MapDot[]; lineColor: string }) {
  const reduce = useReducedMotion();
  const svg = useRef<SVGSVGElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const comets = useRef<(SVGGElement | null)[]>([]);

  // Scroll drives the map: comets ride along the arcs and the map eases in a little
  const { scrollYProgress } = useScroll({ target: svg as unknown as RefObject<HTMLElement>, offset: ["start end", "end start"] });
  const place = (v: number) => {
    paths.current.forEach((path, i) => {
      const comet = comets.current[i];
      if (!path || !comet) return;
      const len = path.getTotalLength();
      const f = (v * 1.8 + i * 0.13) % 1; // staggered so they don't move in lockstep
      const pt = path.getPointAtLength(f * len);
      comet.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      comet.style.opacity = String(Math.sin(Math.PI * f)); // fade at both ends of the arc
    });
    const wrap = svg.current?.parentElement;
    if (wrap) wrap.style.transform = `scale(${1 + v * 0.14}) translateY(${v * -24}px)`;
  };
  useMotionValueEvent(scrollYProgress, "change", (v) => { if (!reduce) place(v); });
  useEffect(() => { if (!reduce) place(scrollYProgress.get()); }, [reduce]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <svg ref={svg} viewBox="0 0 800 400" className="world-map-arcs" aria-hidden>
      <defs>
        {/* One gradient per arc, running from its start to its end, so every arc reads like the logo swoosh */}
        {dots.map((dot, i) => {
          const s = projectPoint(dot.start.lat, dot.start.lng);
          const e = projectPoint(dot.end.lat, dot.end.lng);
          return (
            <linearGradient key={i} id={`swoosh-${i}`} gradientUnits="userSpaceOnUse" x1={s.x} y1={s.y} x2={e.x} y2={e.y}>
              {SWOOSH.map((st) => <stop key={st.offset} offset={st.offset} stopColor={st.color} stopOpacity={st.opacity} />)}
            </linearGradient>
          );
        })}
        <filter id="swoosh-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>

      {dots.map((dot, i) => {
        const d = createCurvedPath(projectPoint(dot.start.lat, dot.start.lng), projectPoint(dot.end.lat, dot.end.lng));
        const t = { duration: reduce ? 0 : 1.2, delay: reduce ? 0 : 0.6 + 0.35 * i, ease: [0.23, 1, 0.32, 1] as const };
        return (
          <g key={`path-${i}`}>
            <motion.path d={d} fill="none" stroke={`url(#swoosh-${i})`} strokeWidth="4" strokeLinecap="round" opacity="0.45"
              filter="url(#swoosh-glow)" initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={t} />
            <motion.path ref={(el) => { paths.current[i] = el; }} d={d} fill="none" stroke={`url(#swoosh-${i})`} strokeWidth="1.8" strokeLinecap="round"
              initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={t} />
          </g>
        );
      })}

      {/* Comets: a bright head with a soft glow, positioned by scroll */}
      {!reduce && dots.map((_, i) => (
        <g key={`comet-${i}`} ref={(el) => { comets.current[i] = el; }} style={{ opacity: 0 }}>
          <circle r="6" fill="#C5FF0F" opacity="0.25" filter="url(#swoosh-glow)" />
          <circle r="2.4" fill="#C5FF0F" />
        </g>
      ))}

      {dots.map((dot, i) => (
        <g key={`points-${i}`}>
          <Point {...dot.start} color={lineColor} pulse={!reduce} hub={i === 0} />
          <Point {...dot.end} color={lineColor} pulse={!reduce} />
        </g>
      ))}
    </svg>
  );
}
