import type { CSSProperties } from "react";
import { ScrollScene } from "./ScrollScene";

/** A statement whose words light up one by one as it scrolls through the viewport. */
export function FillText({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <ScrollScene mode="pass" className="fill" style={{ "--n": words.length } as CSSProperties}>
      <p className="fill-text">
        {words.map((w, i) => (
          <span key={i} style={{ "--i": i } as CSSProperties}>{w} </span>
        ))}
      </p>
    </ScrollScene>
  );
}
