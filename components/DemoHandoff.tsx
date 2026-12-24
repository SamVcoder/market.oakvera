import type { CSSProperties, ReactNode } from "react";
import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Radar } from "./Radar";
import { DemoForm } from "./DemoForm";
import { site } from "@/lib/site";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

/** End-of-page call to action. Its button morphs into the form card on the demo/contact page. */
export function DemoCta({ id, eyebrow, title, lede, href, label }: {
  id: string; eyebrow?: string; title: ReactNode; lede: string; href: string; label: string;
}) {
  return (
    <section className="section dark contact contact-cta" id={id}>
      <Radar />
      <div className="wrap contact-cta-inner">
        {eyebrow && <p className="eyebrow reveal">{eyebrow}</p>}
        <h2 className="h2 reveal">{title}</h2>
        <p className="lede reveal">{lede}</p>
        <ViewTransition name="contact-card" share="morph" default="none">
          <Link href={href} className="btn btn-lime contact-cta-btn">{label} <ArrowRight size={18} aria-hidden /></Link>
        </ViewTransition>
      </div>
    </section>
  );
}

/** The page the call to action leads to: copy on the left, the form card on the right. */
export function DemoPage({ eyebrow, title, lede, product, heading }: {
  eyebrow: string; title: ReactNode; lede: string; product: string; heading?: string;
}) {
  return (
    <section className="section dark contact contact-page">
      <Radar />
      <div className="wrap contact-grid">
        <div className="stack-lg">
          <p className="eyebrow rise" style={d(0)}>{eyebrow}</p>
          <h1 className="h2 rise" style={d(0)}>{title}</h1>
          <p className="lede rise" style={d(1)}>{lede}</p>
          {(site.contact.email || site.contact.phone) && (
            <div className="person rise" style={d(2)}>
              {site.contact.email && <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>}
              {site.contact.phone && <p><a href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`}>{site.contact.phone}</a></p>}
            </div>
          )}
        </div>
        <ViewTransition name="contact-card" share="morph" default="none">
          <div className="contact-form-wrap rise" style={d(1)}>
            <DemoForm product={product} heading={heading} />
          </div>
        </ViewTransition>
      </div>
    </section>
  );
}
