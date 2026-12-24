// Generates public/brand/world-dots.svg once. Building it per request ran past the
// Cloudflare Worker CPU limit (error 1102), so the home page now loads this static file.
// Re-run after changing the map settings: node scripts/build-world-map.mjs
import { writeFileSync } from "node:fs";
import DottedMap from "dotted-map";

const map = new DottedMap({ height: 100, grid: "diagonal" });
const svg = map.getSVG({ radius: 0.22, color: "#858E8640", shape: "circle", backgroundColor: "transparent" });
writeFileSync(new URL("../public/brand/world-dots.svg", import.meta.url), svg);
console.log("wrote public/brand/world-dots.svg", svg.length, "bytes");
