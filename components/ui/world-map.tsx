import { WorldMapArcs, type MapDot } from "./world-map-arcs";

/**
 * Dotted world map with animated arcs (after Aceternity UI's World Map).
 * The dots are a static file made by scripts/build-world-map.mjs (building them per
 * request was too slow for the Cloudflare Worker); only the arcs animate on the client.
 */
export function WorldMap({ dots = [], lineColor = "#B6F542" }: { dots?: MapDot[]; lineColor?: string }) {
  return (
    <div className="world-map">
      <img
        src="/brand/world-dots.svg"
        className="world-map-dots"
        alt=""
        height="495"
        width="1056"
        draggable={false}
      />
      <WorldMapArcs dots={dots} lineColor={lineColor} />
    </div>
  );
}

export default WorldMap;
