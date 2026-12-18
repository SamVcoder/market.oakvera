import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Radar } from "@/components/Radar";
import { CallCard } from "@/components/CallCard";
import { CallStory, type Story } from "@/components/CallStory";
import { FillText } from "@/components/FillText";
import { LaunchPricing } from "@/components/LaunchPricing";
import { DemoForm } from "@/components/DemoForm";
import { site, voiceCPricing } from "@/lib/site";

export const metadata: Metadata = {
  title: "Voice C: voice AI for meat markets, grocery and retail",
  description:
    "Voice C by OakVera answers every store call, takes the order in a natural conversation and sends it straight to your counter.",
};

const d = (n: number) => ({ "--d": n }) as CSSProperties;

// Fictional store and order for the scroll story.
const story: Story = {
  agent: "Voice C",
  business: "Hillside Meats",
  beats: [
    ["Saturday, 9:12 AM.", "The counter line is out the door and the phone keeps ringing."],
    ["Voice C picks up.", "On the first ring, with your store's name."],
    ["It gets the order right.", "It knows your products, prices and what's in stock, and reads every order back."],
    ["Your counter already has it.", "The order is on your board, ready to pack before the customer arrives."],
  ],
  greeting: "Hillside Meats, thanks for calling. What can I get ready for you?",
  caller: "Two ribeyes, an inch thick, and three pounds of ground chuck.",
  readBack: "Two ribeyes cut one inch, and three pounds of ground chuck. About $55.97, ready at 11. Name for the order?",
  ticket: {
    id: "#2087",
    lines: [["Ribeye ×2 · 1 inch cut", "$38.00"], ["Ground chuck · 3 lb", "$17.97"]],
    foot: "Pickup 11:00 AM · pay at pickup",
    total: "$55.97",
  },
};

export default function VoiceC() {
  return (
    <>
      {/* Hero */}
      <section className="section dark hero">
        <Radar />
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow rise" style={d(0)}>Voice AI for meat markets, grocery and retail</p>
            <h1 className="display">
              <span className="rise" style={d(1)}>Every call.</span><br />
              <span className="rise accent" style={d(2)}>Every sale.</span>
            </h1>
            <p className="lede rise" style={d(3)}>
              AI that answers your store&apos;s phone, takes the order and sends it straight to your counter.
            </p>
            <div className="hero-actions rise" style={d(4)}>
              <a href="#demo" className="btn btn-lime">Book a demo <ArrowRight size={18} aria-hidden /></a>
              <a href="#story" className="btn btn-ghost">See it in action</a>
            </div>
          </div>
          <div className="rise hero-card" style={d(5)}>
            <CallCard subtitle="Voice C is answering" />
          </div>
        </div>
      </section>

      {/* One call, told as you scroll */}
      <CallStory story={story} />

      {/* Statement */}
      <section className="section light statement">
        <div className="wrap">
          <FillText text="Voice C speaks English, Spanish, Hindi, Telugu and Tamil. It knows your products, prices, specials and what's in stock. Callers can change an order before you start packing it. No hold music. No missed orders." />
        </div>
      </section>

      {/* Pricing */}
      <section className="section light plans-section" id="plans">
        <div className="wrap">
          <div className="plans-head reveal">
            <h2 className="h2">Simple pricing.</h2>
            <p className="lede">Lock in launch pricing as a founding customer.</p>
          </div>
          <LaunchPricing launch={voiceCPricing.launch} standard={voiceCPricing.standard} demoHref="#demo" />
        </div>
      </section>

      {/* Demo */}
      <section className="section dark contact" id="demo">
        <Radar />
        <div className="wrap contact-grid">
          <div className="stack-lg reveal">
            <h2 className="h2">Never miss <span className="accent">another order.</span></h2>
            <p className="lede">Book a demo and hear Voice C take an order from your own product list.</p>
            {(site.contact.email || site.contact.phone) && (
              <div className="person">
                {site.contact.email && <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>}
                {site.contact.phone && <p><a href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`}>{site.contact.phone}</a></p>}
              </div>
            )}
          </div>
          <DemoForm product="voice-c" />
        </div>
      </section>
    </>
  );
}
