import type { CSSProperties } from "react";
import { ScrollScene } from "./ScrollScene";

/** A statement whose words light up one by one as it scrolls through the viewport. */
/** Words listed in `highlight` light up in lime instead of the body colour. */
export function FillText({ text, highlight = [] }: { text: string; highlight?: string[] }) {
  const words = text.split(" ");
  return (
    <ScrollScene mode="pass" className="fill" style={{ "--n": words.length } as CSSProperties}>
      <p className="fill-text">
        {words.map((w, i) => (
          <span key={i} className={highlight.includes(w.replace(/[^\w]/g, "")) ? "fill-hl" : undefined} style={{ "--i": i } as CSSProperties}>{w} </span>
        ))}
      </p>
    </ScrollScene>
  );
}
