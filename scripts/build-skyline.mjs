// Generates public/brand/skyline-dots.svg: a dotted downtown skyline for the GRACE screen.
// Two depth layers (far: fine and faint, near: a little brighter), a soft lime horizon,
// and a handful of lit windows that slowly breathe. Run: node scripts/build-skyline.mjs
import { writeFileSync } from "node:fs";

const W = 1600, H = 460, GROUND = 440;
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function layer({ g, minW, maxW, minH, maxH, gap, peak, litChance }) {
  const snap = (v) => Math.round(v / g) * g;
  const rects = [], lit = [];
  let x = -g * 2;
  while (x < W) {
    const w = snap(minW + rnd() * (maxW - minW));
    const centre = Math.max(0, 1 - Math.abs((x + w / 2) / W - 0.5) * 2); // 1 in the middle, 0 at edges
    const h = snap((minH + rnd() * (maxH - minH)) * (0.45 + centre * peak));
    const top = GROUND - h;
    rects.push(`<rect x="${x}" y="${top}" width="${w}" height="${h}"/>`);
    if (rnd() > 0.5 && w > g * 8) {
      const sw = snap(w * (0.4 + rnd() * 0.25)), sh = snap(h * (0.12 + rnd() * 0.18));
      const sx = x + snap((w - sw) / 2);
      rects.push(`<rect x="${sx}" y="${top - sh}" width="${sw}" height="${sh}"/>`);
      if (rnd() > 0.45) rects.push(`<rect x="${sx + snap(sw / 2)}" y="${top - sh - g * 6}" width="${g}" height="${g * 6}"/>`);
    }
    if (rnd() < litChance) {
      const cx = x + snap(g + rnd() * (w - 3 * g)) + g / 2;
      const cy = top + snap(g * 2 + rnd() * (h * 0.7)) + g / 2;
      lit.push(`<circle cx="${cx}" cy="${cy}" r="${(g * 0.24).toFixed(2)}" style="animation-delay:${(rnd() * 9).toFixed(2)}s"/>`);
    }
    x += w + g * (1 + Math.floor(rnd() * 2));
  }
  return { rects, lit };
}

const far = layer({ g: 6, minW: 36, maxW: 96, minH: 140, maxH: 360, gap: 1, peak: 0.75, litChance: 0.12 });
const near = layer({ g: 8, minW: 56, maxW: 150, minH: 60, maxH: 240, gap: 1, peak: 0.55, litChance: 0.22 });

// The road: faint light pools, a soft reflection, and a few slow light trails like distant traffic.
const lamps = [];
for (let lx = 120; lx < W; lx += 240 + Math.floor(rnd() * 60)) {
  lamps.push(`<ellipse cx="${lx}" cy="${GROUND}" rx="70" ry="5" fill="url(#pool)"/>`);
}
const cars = [];
const lanes = [
  { east: true, y: GROUND - 1 }, { east: true, y: GROUND - 1 }, { east: true, y: GROUND - 1 },
  { east: false, y: GROUND + 2.5 }, { east: false, y: GROUND + 2.5 },
];
lanes.forEach((ln, i) => {
  const len = 140 + Math.floor(rnd() * 120);
  const dur = (18 + rnd() * 12).toFixed(1);
  const delay = (-(i / lanes.length) * 30 - rnd() * 4).toFixed(1);
  const dir = ln.east ? "e" : "w";
  const grad = ln.east ? "tailE" : "tailW";
  const style = `animation-duration:${dur}s;animation-delay:${delay}s`;
  // halo + core
  cars.push(`<g class="car ${dir}" style="${style}"><rect y="${ln.y - 2}" width="${len}" height="5" rx="2.5" fill="url(#${grad})" opacity=".28" filter="url(#soft)"/><rect y="${ln.y - 0.4}" width="${len}" height="0.9" rx=".45" fill="url(#${grad})"/></g>`);
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">
<defs>
<pattern id="f" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".75" fill="#858E86"/></pattern>
<pattern id="n" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.05" fill="#858E86"/></pattern>
<radialGradient id="glow" cx="50%" cy="100%" r="50%"><stop offset="0" stop-color="#B6F542" stop-opacity=".16"/><stop offset="1" stop-color="#B6F542" stop-opacity="0"/></radialGradient>
<linearGradient id="line" x1="0" x2="1"><stop offset="0" stop-color="#B6F542" stop-opacity="0"/><stop offset=".5" stop-color="#B6F542" stop-opacity=".55"/><stop offset="1" stop-color="#B6F542" stop-opacity="0"/></linearGradient>
<linearGradient id="nearFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff"/></linearGradient>
<radialGradient id="pool"><stop offset="0" stop-color="#B6F542" stop-opacity=".1"/><stop offset="1" stop-color="#B6F542" stop-opacity="0"/></radialGradient>
<linearGradient id="tailE" x1="0" x2="1"><stop offset="0" stop-color="#B6F542" stop-opacity="0"/><stop offset=".8" stop-color="#B6F542" stop-opacity=".45"/><stop offset="1" stop-color="#B6F542"/></linearGradient>
<linearGradient id="tailW" x1="1" x2="0"><stop offset="0" stop-color="#858E86" stop-opacity="0"/><stop offset=".8" stop-color="#858E86" stop-opacity=".3"/><stop offset="1" stop-color="#858E86" stop-opacity=".8"/></linearGradient>
<filter id="soft" x="-10%" y="-300%" width="120%" height="700%"><feGaussianBlur stdDeviation="2"/></filter>
<radialGradient id="refl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#B6F542" stop-opacity=".08"/><stop offset="1" stop-color="#B6F542" stop-opacity="0"/></radialGradient>
<mask id="nm"><rect width="${W}" height="${H}" fill="url(#nearFade)"/></mask>
</defs>
<style>.l circle{fill:#B6F542;opacity:.1;animation:t 9s ease-in-out infinite}@keyframes t{0%,100%{opacity:.1}50%{opacity:.95}}.car{animation:linear infinite}.car.e{animation-name:e}.car.w{animation-name:w}@keyframes e{from{transform:translateX(-200px)}to{transform:translateX(${W + 40}px)}}@keyframes w{from{transform:translateX(${W + 40}px)}to{transform:translateX(-200px)}}@media (prefers-reduced-motion:reduce){.l circle{animation:none;opacity:.55}.car{animation:none;opacity:0}}</style>
<ellipse cx="${W / 2}" cy="${GROUND}" rx="${W * 0.55}" ry="170" fill="url(#glow)"/>
<g fill="url(#f)" opacity=".26">${far.rects.join("")}</g>
<g class="l" opacity=".7">${far.lit.join("")}</g>
<g fill="url(#n)" opacity=".5" mask="url(#nm)">${near.rects.join("")}</g>
<g class="l">${near.lit.join("")}</g>
<ellipse cx="${W / 2}" cy="${GROUND + 4}" rx="${W * 0.42}" ry="16" fill="url(#refl)"/>
<rect x="0" y="${GROUND}" width="${W}" height=".75" fill="url(#line)" opacity=".4"/>
<g>${lamps.join("")}</g>
<g>${cars.join("")}</g>
</svg>
`;
writeFileSync(new URL("../public/brand/skyline-dots.svg", import.meta.url), svg);
console.log(`skyline-dots.svg: ${far.rects.length + near.rects.length} shapes, ${far.lit.length + near.lit.length} lit, ${svg.length} bytes`);
