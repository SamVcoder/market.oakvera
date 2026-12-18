import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { VoiceIntro } from "@/components/VoiceIntro";
import { introKey } from "@/lib/intro";
import { voiceBrands, type VoiceSlug } from "@/lib/voice";

/** Shell for every Voice product page: Voice theme (.vr), intro, header, footer. */
export function VoiceLayout({ slug, children }: { slug: VoiceSlug; children: React.ReactNode }) {
  const brand = voiceBrands[slug];
  // Runs before first paint on a full page load: if this product's intro already
  // played this session, mark <html> so CSS hides it and the hero doesn't wait.
  const introCheck = `try{var h=document.documentElement;if(sessionStorage.getItem("${introKey(slug)}"))h.setAttribute("data-vr-seen","");else h.removeAttribute("data-vr-seen")}catch(e){}`;

  return (
    <div className="vr">
      <script dangerouslySetInnerHTML={{ __html: introCheck }} />
      <VoiceIntro slug={slug} logo={brand.logo} />
      <Header brand={slug} />
      <main id="main">{children}</main>
      <Footer brand={slug} />
    </div>
  );
}
