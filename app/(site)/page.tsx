import { DemoCta } from "@/components/DemoHandoff";
import { LogoIntro } from "@/components/LogoIntro";
import { Grace } from "@/components/Grace";
import { FillText } from "@/components/FillText";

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


      {/* Contact: a short call to action; the form lives on /contact */}
      <DemoCta
        id="contact"
        eyebrow="Contact"
        title={<>Let&apos;s talk.</>}
        lede="Got something in your business worth making easier? We'd love to hear about it."
        href="/contact"
        label="Contact us"
      />
    </>
  );
}
