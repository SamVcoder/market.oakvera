import type { CSSProperties } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { CountUp } from "./CountUp";
import { planFeatures, plans } from "@/lib/site";

/** Voice R plans in the launch-card look: tap a plan row to open what it includes. */
export function PlanCards({ demoHref }: { demoHref: string }) {
  const priced = plans.filter((p) => p.amount);
  const custom = plans.find((p) => !p.amount);
  const featuresFor = (tier: number) => planFeatures.filter((f) => f.from === tier);

  const list = (items: typeof planFeatures) => (
    <ul className="plan-detail-list">
      {items.map((f) => (
        <li key={f.name}>
          <Check size={16} aria-hidden />
          <span>{f.name}{f.soon && <em>Soon</em>}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="price-pair">
      <div className="price-card launch reveal" style={{ "--d": 0 } as CSSProperties}>
        <span className="price-badge">Monthly plans</span>
        <h3 className="price-title">Voice R plans</h3>
        <p className="price-note">Billed monthly. Tap a plan to see what&apos;s included.</p>
        <div className="price-tiers">
          {priced.map((p, i) => (
            <details key={p.name} name="voice-r-plan" className="plan-row" open={i === 0}>
              <summary>
                <span className="tier-name">{p.name} <ChevronDown size={16} aria-hidden className="plan-chev" /></span>
                <span className="tier-amount"><CountUp value={p.amount as number} prefix="$" /><small>{p.unit}</small></span>
              </summary>
              <div className="plan-detail">
                <p>{p.blurb}</p>
                {i > 0 && <p className="plan-detail-plus">Everything in {priced[i - 1].name}, plus:</p>}
                {list(featuresFor(i))}
              </div>
            </details>
          ))}
        </div>
        <a href={demoHref} className="btn btn-lime">Book a demo <ArrowRight size={18} aria-hidden /></a>
      </div>

      {custom && (
        <div className="price-card reveal" style={{ "--d": 1 } as CSSProperties}>
          <h3 className="price-title">{custom.name}</h3>
          <p className="price-note">{custom.blurb}</p>
          <div className="price-tiers">
            <div className="plan-row plan-row-static">
              <span className="tier-name">Pricing</span>
              <span className="tier-amount">{custom.price}<small>{custom.unit}</small></span>
            </div>
            <div className="plan-detail">
              <p className="plan-detail-plus">Everything in {priced[priced.length - 1]?.name}, plus:</p>
              {list(featuresFor(priced.length))}
            </div>
          </div>
          <a href={demoHref} className="btn btn-ghost">Talk to us</a>
        </div>
      )}
    </div>
  );
}
