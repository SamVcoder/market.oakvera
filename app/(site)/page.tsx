import { Radar } from "@/components/Radar";
import { LogoIntro } from "@/components/LogoIntro";
import { Grace } from "@/components/Grace";
import { FillText } from "@/components/FillText";
import { DemoForm } from "@/components/DemoForm";
import { products, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <LogoIntro />

      {/* Products: G R A C E, told as you scroll */}
      <Grace />

      {/* Statement */}
      <section className="section light statement">
        <div className="wrap">
          <FillText text="Intelligence with purpose. The hardest parts of running your business can be the easiest. OakVera builds AI solutions that keep your business growing." highlight={["OakVera"]} />
        </div>
      </section>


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
