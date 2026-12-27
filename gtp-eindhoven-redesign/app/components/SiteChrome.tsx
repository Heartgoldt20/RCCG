"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const map = "https://maps.google.com/?q=Savoiepad+14+Eindhoven";

const nav = [["/about", "About"], ["/events", "Events"], ["/gallery", "Gallery"], ["/contact", "Contact"]];

function Brand() {
  return <Link className="brand" href="/" aria-label="Glory Tabernacle Parish home">
    <img src="/gtp-logo.webp" alt="" width={56} height={56} />
    <span><strong>Glory Tabernacle</strong><small>Parish Eindhoven</small></span>
  </Link>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => { setOpen(false); }, [pathname]);

  return <>
    <a className="skipLink" href="#main-content">Skip to main content</a>
    <header className="siteHeader">
      <Brand />
      <button type="button" className="menuButton" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-navigation">{open ? "Close" : "Menu"}</button>
      <nav id="primary-navigation" className={open ? "open" : ""} aria-label="Primary navigation">
        {nav.map(([href, label]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
        <a href="https://www.youtube.com/@GloryTabernacleParish/live" target="_blank" rel="noreferrer">Watch live</a>
        <Link className="btn btnNavy" href="/prayer-request" aria-current={pathname === "/prayer-request" ? "page" : undefined}>Prayer request</Link>
      </nav>
    </header>
  </>;
}

export function Footer() {
  return <footer className="siteFooter">
    <div className="weave" aria-hidden="true" />
    <div className="footerGrid wrap">
      <div className="footerIntro">
        <Brand />
        <p>A multicultural church family pursuing holiness, sharing hope and growing together in Christ.</p>
      </div>
      <FooterGroup title="Visit">
        <p>Wijkcentrum de Mortel<br />Savoiepad 14<br />5627 DX Eindhoven</p>
        <p>Sunday at 11:00 AM</p>
        <a href={map} target="_blank" rel="noreferrer">Open in Maps</a>
      </FooterGroup>
      <FooterGroup title="Explore">
        <Link href="/about">About us</Link>
        <Link href="/events">Events</Link>
        <Link href="/gallery">Gallery</Link>
        <Link href="/anbi">ANBI</Link>
      </FooterGroup>
      <FooterGroup title="Connect">
        <a href="tel:+31634146688">+31 6 34146688</a>
        <a href="mailto:gtpeindhoven@rccgeurope.org">Email us</a>
        <Link href="/prayer-request">Prayer request</Link>
      </FooterGroup>
    </div>
    <p className="footerEnd wrap"><span>© {new Date().getFullYear()} Glory Tabernacle Parish</span><span>Connect, belong, learn and grow</span></p>
  </footer>;
}

function FooterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="footerGroup"><h2>{title}</h2>{children}</div>;
}

/** Page opener. Every page has its own thread colour, taken from the church logo. */
export function PageHero({ title, text, tone, photo, position }: { title: string; text: string; tone: "navy" | "red" | "green" | "gold" | "sky"; photo?: string; position?: string }) {
  return <section className={`pageHero tone-${tone}${photo ? "" : " pageHeroPlain"}`}>
    <div className="pageHeroCopy"><h1>{title}</h1><p>{text}</p></div>
    {photo && <img src={photo} alt="" style={{ objectPosition: position }} />}
  </section>;
}

export function Shell({ children }: { children: React.ReactNode }) {
  return <><Header /><main id="main-content">{children}</main><Footer /></>;
}

export function InnerCta({ title = "There is a place for you here.", text = "Join us this Sunday at 11:00 AM in Eindhoven." }: { title?: string; text?: string }) {
  return <section className="closing tone-gold">
    <div className="wrap closingGrid">
      <h2>{title}</h2>
      <div>
        <p>{text}</p>
        <p>Wijkcentrum de Mortel, Savoiepad 14, 5627 DX Eindhoven</p>
        <div className="actions">
          <a className="btn btnNavy" href={map} target="_blank" rel="noreferrer">Get directions</a>
          <Link className="btn btnLine" href="/contact">Contact us</Link>
        </div>
      </div>
    </div>
  </section>;
}
