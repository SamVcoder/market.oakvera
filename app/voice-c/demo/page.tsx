import type { Metadata } from "next";
import { DemoPage } from "@/components/DemoHandoff";

export const metadata: Metadata = {
  title: "Book a demo",
  description: "Book a Voice C demo and hear it take an order from your own product list.",
};

/** Voice C demo page. The form card morphs out of the "Book a demo" button on /voice-c. */
export default function DemoRoute() {
  return (
    <DemoPage
      eyebrow="Voice C demo"
      title={<>Never miss <span className="accent">another order.</span></>}
      lede="Book a demo and hear Voice C take an order from your own product list."
      product="voice-c"
    />
  );
}
