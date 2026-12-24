import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Radar } from "@/components/Radar";
import { FlyingLogo } from "@/components/FlyingLogo";
import { Grace } from "@/components/Grace";
import { FillText } from "@/components/FillText";
import { WorldMap } from "@/components/ui/world-map";
import { DemoForm } from "@/components/DemoForm";
import { products, site } from "@/lib/site";

// Decorative arcs out of Chicago, where OakVera starts.
const CHICAGO = { lat: 41.8781, lng: -87.6298 };
const routes = [
  { start: CHICAGO, end: { lat: 40.7128, lng: -74.006 } },   // New York
  { start: CHICAGO, end: { lat: 34.0522, lng: -118.2437 } }, // Los Angeles
  { start: CHICAGO, end: { lat: 19.4326, lng: -99.1332 } },  // Mexico City
  { start: CHICAGO, end: { lat: 51.5074, lng: -0.1278 } },   // London
  { start: { lat: 51.5074, lng: -0.1278 }, end: { lat: 28.6139, lng: 77.209 } }, // London to New Delhi
  { start: { lat: 28.6139, lng: 77.209 }, end: { lat: 13.0827, lng: 80.2707 } }, // New Delhi to Chennai
];

export default function Home() {
  return (
    <>
      {/* Hero: the company */}
      <section className="section dark hero hero-home">
        {/* First screen: only the brand, plus a cue to scroll */}
        <div className="wrap hero-intro">
          <FlyingLogo />
          <a href="#hero-copy" className="scroll-cue" aria-label="Scroll down">
            <span>Scroll</span>
            <i aria-hidden />
          </a>
        </div>
        {/* The message flows in as you scroll */}
        <div id="hero-copy" className="wrap hero-center hero-copy">
          <h1 className="display reveal" style={{ "--d": 0 } as CSSProperties}>
            Intelligence <span className="accent">with purpose.</span>
          </h1>
          <p className="lede reveal" style={{ "--d": 1 } as CSSProperties}>
            Practical AI for the front line of business. It answers, takes the order and follows through, every time, so your team can focus on the people in front of them.
          </p>
          <div className="hero-actions reveal" style={{ "--d": 2 } as CSSProperties}>
            <Link href="#products" className="btn btn-lime">Explore our products <ArrowRight size={18} aria-hidden /></Link>
            <Link href="#contact" className="btn btn-ghost">Talk to us</Link>
          </div>
        </div>
        <div className="wrap hero-map reveal" style={{ "--d": 3 } as CSSProperties}>
          <WorldMap dots={routes} />
        </div>
      </section>

      {/* Statement */}
      <section className="section light statement">
        <div className="wrap">
          <FillText text="We build AI that does the work, not just the talking. It answers, decides and follows through, inside the tools you already use. It starts with voice. It won't stop there." />
        </div>
      </section>

      {/* Products: G R A C E, told as you scroll */}
      <Grace />

      {/* Contact */}
      <section className="section dark contact" id="contact">
        <Radar />
        <div className="wrap contact-grid">
          <div className="stack-lg">
            <p className="eyebrow">Contact</p>
            <h2 className="h2">Let&apos;s talk.</h2>
            <p className="lede">Tell us about your business and we&apos;ll get back to you.</p>
            {site.contact.email && (
              <p><a href={`mailto:${site.contact.email}`} className="accent">{site.contact.email}</a></p>
            )}
          </div>
          <DemoForm product="oakvera" heading="Tell us about your business." />
        </div>
      </section>
    </>
  );
}
