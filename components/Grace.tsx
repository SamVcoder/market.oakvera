import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollScene } from "./ScrollScene";
import { products } from "@/lib/site";

const at = (n: number) => ({ "--at": n }) as CSSProperties;

/**
 * The Voice family, told as you scroll: G, R, A, C, E rise one at a time and
 * spell GRACE. Each letter takes a turn in the spotlight; live products glow lime.
 */
export function Grace() {
  return (
    <ScrollScene mode="sticky" id="products" className="grace" steps={{ scale: 5.6, offset: -0.2, max: 4 }}>
      <div className="grace-stage">
        {/* Dotted downtown skyline behind the letters */}
        <img className="grace-skyline" src="/brand/skyline-dots.svg" alt="" aria-hidden />
        <div className="wrap">
          <div className="grace-head">
            <p className="eyebrow">The Voice family</p>
            <h2 className="h2">One voice agent for every industry.</h2>
          </div>

          <div className="grace-row" aria-hidden>
            {products.map((p, i) => (
              <span key={p.name} className={`grace-letter${p.href ? " live" : ""}`} style={at(i)}>
                {p.name.slice(-1)}
              </span>
            ))}
          </div>
          <div className="grace-beam" aria-hidden />

          <ul className="grace-labels">
            {products.map((p, i) => (
              <li key={p.name} className={`grace-label${p.href ? " live" : ""}${i === products.length - 1 ? " last" : ""}`} style={at(i)}>
                <p className="grace-sector">{p.sector}</p>
                <h3 className="grace-name">{p.name}</h3>
                <p className="grace-aud">{p.audience}</p>
                {p.href ? (
                  <Link href={p.href} className="grace-cta">
                    <span>Explore {p.name}</span>
                    <span className="grace-cta-arrow" aria-hidden><ArrowRight size={16} strokeWidth={2.25} /></span>
                  </Link>
                ) : (
                  <span className="grace-soon">Coming soon</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        {/* Cascading chevrons: there's more below. Fades out as soon as the scene starts moving. */}
        <div className="grace-more" aria-hidden>
          <svg viewBox="0 0 24 12"><path d="M3 2l9 8 9-8" /></svg>
          <svg viewBox="0 0 24 12"><path d="M3 2l9 8 9-8" /></svg>
          <svg viewBox="0 0 24 12"><path d="M3 2l9 8 9-8" /></svg>
        </div>
      </div>
    </ScrollScene>
  );
}
