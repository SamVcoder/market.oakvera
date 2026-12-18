import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

/** OakVera (parent company) pages. Same Dark Grey look as the product pages. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="vr">
      <Header brand="oakvera" />
      <main id="main">{children}</main>
      <Footer brand="oakvera" />
    </div>
  );
}
