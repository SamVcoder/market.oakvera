import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { CountUp } from "./CountUp";

type Tier = { name: string; amount: number };
type Offer = { badge?: string; title: string; note: string; tiers: Tier[] };

/** Launch (founding customer) vs standard pricing, side by side. */
export function LaunchPricing({ launch, standard, demoHref }: { launch: Offer; standard: Offer; demoHref: string }) {
  const standardFor = (name: string) => standard.tiers.find((t) => t.name === name)?.amount;

  const card = (offer: Offer, i: number, isLaunch: boolean) => (
    <div className={`price-card reveal${isLaunch ? " launch" : ""}`} style={{ "--d": i } as CSSProperties}>
      {offer.badge && <span className="price-badge">{offer.badge}</span>}
      <h3 className="price-title">{offer.title}</h3>
      <p className="price-note">{offer.note}</p>
      <ul className="price-tiers">
        {offer.tiers.map((t) => {
          const full = isLaunch ? standardFor(t.name) : undefined;
          return (
            <li key={t.name}>
              <span className="tier-name">{t.name}</span>
              <span className="tier-amount"><CountUp value={t.amount} prefix="$" /><small>/mo</small></span>
              {full && full > t.amount && <span className="tier-save">Save ${full - t.amount}/mo</span>}
            </li>
          );
        })}
      </ul>
      <a href={demoHref} className={`btn ${isLaunch ? "btn-lime" : "btn-ghost"}`}>
        {isLaunch ? "Claim launch pricing" : "Book a demo"} {isLaunch && <ArrowRight size={18} aria-hidden />}
      </a>
    </div>
  );

  return (
    <div className="price-pair">
      {card(launch, 0, true)}
      {card(standard, 1, false)}
    </div>
  );
}
