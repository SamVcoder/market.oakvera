import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Radar } from "@/components/Radar";
import { CallCard } from "@/components/CallCard";
import { CallStory, type Story } from "@/components/CallStory";
import { FillText } from "@/components/FillText";
import { CountUp } from "@/components/CountUp";
import { DemoForm } from "@/components/DemoForm";
import { planFeatures, plans, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Voice R: voice AI for restaurants",
  description:
    "Voice R by OakVera answers every restaurant call, takes the order in a natural conversation and sends it straight to your kitchen.",
};

const d = (n: number) => ({ "--d": n }) as CSSProperties;

// Fictional restaurant and order for the scroll story.
const story: Story = {
  agent: "Voice R",
  business: "Saffron Table",
  beats: [
    ["Friday, 7:04 PM.", "The dining room is full and the phone won't stop ringing."],
    ["Voice R picks up.", "On the first ring, with your restaurant's name."],
    ["It gets the order right.", "It knows your menu, today's specials and what's sold out, and reads every order back."],
    ["Your kitchen already has it.", "The order is on your board before the caller hangs up."],
  ],
  greeting: "Saffron Table, thanks for calling. What can I get you?",
  caller: "Chicken biryani, extra spicy, and two garlic naan.",
  readBack: "One Chicken Dum Biryani, extra spicy, and two Garlic Naan. That's $27.53, ready in 20 minutes.",
  ticket: {
    id: "#1042",
    lines: [["Chicken Dum Biryani · extra spicy", "$16.99"], ["Garlic Naan ×2", "$7.98"]],
    foot: "Pickup 7:25 PM · pay at pickup",
    total: "$27.53",
  },
};

export default function VoiceR() {
  return (
    <>
      {/* Hero */}
      <section className="section dark hero">
        <Radar />
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow rise" style={d(0)}>Voice AI for restaurants</p>
            <h1 className="display">
              <span className="rise" style={d(1)}>Every call.</span><br />
              <span className="rise accent" style={d(2)}>Every opportunity.</span>
            </h1>
            <p className="lede rise" style={d(3)}>
              AI that answers your restaurant&apos;s phone, takes the order and sends it straight to your kitchen.
            </p>
            <div className="hero-actions rise" style={d(4)}>
              <a href="#demo" className="btn btn-lime">Book a demo <ArrowRight size={18} aria-hidden /></a>
              <a href="#story" className="btn btn-ghost">See it in action</a>
            </div>
          </div>
          <div className="rise hero-card" style={d(5)}>
            <CallCard subtitle="Voice R is answering" />
          </div>
        </div>
      </section>

      {/* One call, told as you scroll */}
      <CallStory story={story} />

      {/* Statement */}
      <section className="section light statement">
        <div className="wrap">
          <FillText text="Voice R speaks English, Spanish, Hindi, Telugu and Tamil. It knows today's menu, specials and sold&#8209;out items. Callers can change an order before the kitchen starts it. No hold music. No missed orders." />
        </div>
      </section>

      {/* Plans */}
      <section className="section light plans-section" id="plans">
        <div className="wrap">
          <div className="plans-head reveal">
            <h2 className="h2">Pick your plan.</h2>
            <p className="lede">Billed monthly.</p>
          </div>
          <div className="plan-cols" data-reveal>
            {plans.map((p, pi) => (
              <div key={p.name} className="plan-col reveal" style={{ "--d": pi, "--c": pi } as CSSProperties}>
                <h3 className="plan-name">{p.name}</h3>
                <p className="plan-blurb">{p.blurb}</p>
                <p className="plan-price">
                  {p.amount ? <CountUp value={p.amount} prefix="$" /> : p.price}
                  <span>{p.unit}</span>
                </p>
                <a href="#demo" className="btn btn-lime">Book a demo</a>
                <ul className="plan-list">
                  {planFeatures.map((f, fi) => {
                    const on = pi >= f.from;
                    return (
                      <li key={f.name} className={on ? undefined : "off"} style={{ "--r": fi } as CSSProperties}>
                        {on ? <Check size={20} aria-hidden /> : <Minus size={20} aria-hidden />}
                        <span>
                          {f.name}
                          {f.soon && on && <em>Soon</em>}
                          {!on && <span className="sr-only"> (not included)</span>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo */}
      <section className="section dark contact" id="demo">
        <Radar />
        <div className="wrap contact-grid">
          <div className="stack-lg reveal">
            <h2 className="h2">Never miss <span className="accent">another order.</span></h2>
            <p className="lede">Book a demo and hear Voice R take an order from your own menu.</p>
            {(site.contact.email || site.contact.phone) && (
              <div className="person">
                {site.contact.email && <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>}
                {site.contact.phone && <p><a href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`}>{site.contact.phone}</a></p>}
              </div>
            )}
          </div>
          <DemoForm product="voice-r" />
        </div>
      </section>
    </>
  );
}
