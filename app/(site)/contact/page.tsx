import type { Metadata } from "next";
import { DemoPage } from "@/components/DemoHandoff";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to OakVera about AI solutions for your business.",
};

/** Contact page. The form card morphs out of the home page's "Contact us" button. */
export default function ContactPage() {
  return (
    <DemoPage
      eyebrow="Contact"
      title={<>Let&apos;s talk.</>}
      lede="Share a few details about your business and what you'd like to make easier. We'll get back to you soon."
      product="oakvera"
      heading="A few details."
    />
  );
}
