import type { Metadata } from "next";
import { DemoPage } from "@/components/DemoHandoff";

export const metadata: Metadata = {
  title: "Book a demo",
  description: "Book a Voice R demo and hear it take an order from your own menu.",
};

/** Voice R demo page. The form card morphs out of the "Book a demo" button on /voice-r. */
export default function DemoRoute() {
  return (
    <DemoPage
      eyebrow="Voice R demo"
      title={<>Never miss <span className="accent">another order.</span></>}
      lede="Book a demo and hear Voice R take an order from your own menu."
      product="voice-r"
    />
  );
}
