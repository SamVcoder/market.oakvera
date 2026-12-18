"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { ArrowLeft, Menu, X } from "lucide-react";
import { products } from "@/lib/site";
import { voiceBrands, type VoiceSlug } from "@/lib/voice";

type Brand = "oakvera" | VoiceSlug;

/** Text split into letters so each can roll with a small stagger. */
function Roll({ text, className }: { text: string; className: string }) {
  return (
    <span className={className}>
      {[...text].map((ch, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>{ch === " " ? " " : ch}</span>
      ))}
    </span>
  );
}

export function Header({ brand }: { brand: Brand }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  const close = () => setOpen(false);

  const voice = brand === "oakvera" ? null : voiceBrands[brand];
  const links = voice
    ? [
        { href: `${voice.path}#story`, label: "How it works" },
        { href: `${voice.path}#plans`, label: voice.plansLabel },
      ]
    : [
        { href: "/#products", label: "Products" },
        ...products.filter((p) => p.href).map((p) => ({ href: p.href!, label: p.name })),
        { href: "/#contact", label: "Contact" },
      ];

  return (
    <header className="header">
      <div className="wrap header-row">
        {voice ? (
          <span className="brand-group">
            <Link href={voice.path} className="brand brand-vr" aria-label={`${voice.name} home`}>
              <img src={voice.logo} alt={voice.name} width={voice.logoWidth} height={28} />
            </Link>
            <Link href="/" className="parent-link" aria-label="An OakVera product. Back to OakVera">
              <span className="pl-icon" aria-hidden>
                <img src="/brand/ov-mark.svg" alt="" width={21} height={11} />
                <ArrowLeft size={15} />
              </span>
              <span className="pl-text" aria-hidden>
                <Roll text="An OakVera product" className="pl-a" />
                <Roll text="Back to OakVera" className="pl-b" />
              </span>
            </Link>
          </span>
        ) : (
          <Link href="/" className="brand brand-ov" aria-label="OakVera home">
            {/* Mark and wordmark as two pieces so the home page can fly the mark in and fade the text */}
            <span className="ov-lockup">
              <img className="ov-lockup-mark" src="/brand/oakvera-mark.svg" alt="" width={50} height={22} />
              <img className="ov-lockup-text" src="/brand/oakvera-text.svg" alt="OakVera" width={142} height={22} />
            </span>
          </Link>
        )}
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
        <nav id="site-nav" className="nav" data-open={open} aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href={voice ? `${voice.path}#demo` : "/#contact"} className="btn btn-lime" onClick={close}>
            Book a demo
          </Link>
        </nav>
      </div>
    </header>
  );
}
