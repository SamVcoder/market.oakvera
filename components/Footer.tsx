import Link from "next/link";
import { products, site } from "@/lib/site";
import { voiceBrands, type VoiceSlug } from "@/lib/voice";
import { SubscribeForm } from "./SubscribeForm";
import { SocialIcons } from "./SocialIcons";

const live = products.filter((p) => p.href);
const soon = products.filter((p) => !p.href);

export function Footer({ brand }: { brand: "oakvera" | VoiceSlug }) {
  const year = new Date().getFullYear();
  const voice = brand === "oakvera" ? null : voiceBrands[brand];

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            {voice ? (
              <img className="footer-logo-vr" src={voice.logo} alt={voice.name} width={Math.round(voice.logoWidth * 26 / 28)} height={26} />
            ) : (
              <img className="footer-logo-ov" src="/brand/oakvera-logo-white.svg" alt="OakVera" width={168} height={26} />
            )}
            {voice && <p>{voice.footerLine}</p>}
            <SubscribeForm />
          </div>

          {voice ? (
            <div>
              <h4>{voice.name}</h4>
              <ul>
                <li><Link href={`${voice.path}#plans`}>{voice.plansLabel}</Link></li>
                <li><Link href={`${voice.path}#demo`}>Book a demo</Link></li>
              </ul>
            </div>
          ) : (
            <div>
              <h4>Products</h4>
              <ul>
                {live.map((p) => (
                  <li key={p.name}>
                    <Link href={p.href!} className="footer-product">
                      <span className="live-dot" aria-hidden />{p.name}<span className="footer-sector">{p.sector}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <h5>Coming soon</h5>
              <ul className="footer-soon">
                {soon.map((p) => (
                  <li key={p.name}>{p.name}<span className="footer-sector">{p.sector}</span></li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4>Company</h4>
            <ul>
              {voice && <li><Link href="/">About OakVera</Link></li>}
              {voice && products.filter((p) => p.href && p.href !== voice.path).map((p) => (
                <li key={p.name}><Link href={p.href!}>{p.name}</Link></li>
              ))}
              <li><Link href="/#contact">Contact</Link></li>
              <li><Link href={voice ? `${voice.path}#demo` : "/#contact"}>Book a demo</Link></li>
              {site.contact.email && <li><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>}
            </ul>
          </div>
        </div>

        <div className="footer-base">
          <span>© {year} OakVera. All rights reserved.</span>
          <span className="footer-base-right">
            <span>{voice ? `${voice.name} is an OakVera product.` : site.tagline}</span>
            <SocialIcons />
          </span>
        </div>
      </div>
    </footer>
  );
}
