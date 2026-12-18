import DottedMap from "dotted-map";
import { WorldMapArcs, type MapDot } from "./world-map-arcs";

/**
 * Dotted world map with animated arcs (after Aceternity UI's World Map).
 * The dotted map is built here on the server so its country data never ships
 * to the browser; only the arcs animate on the client.
 */
export function WorldMap({ dots = [], lineColor = "#B6F542" }: { dots?: MapDot[]; lineColor?: string }) {
  const map = new DottedMap({ height: 100, grid: "diagonal" });
  const svgMap = map.getSVG({
    radius: 0.22,
    color: "#858E8640", // Smoke Grey at 25%
    shape: "circle",
    backgroundColor: "transparent",
  });

  return (
    <div className="world-map">
      <img
        src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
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
