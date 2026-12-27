"use client";

import Link from "next/link";
import { map } from "../links";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { upcomingSeasonal, type Seasonal } from "../programme";
import Icon from "./Icon";


const liveUrl = "https://www.youtube.com/@GloryTabernacleParish/live";
const nav = [["/", "Home"], ["/about", "About"], ["/events", "Events"], ["/gallery", "Gallery"], ["/contact", "Contact"]];

function Brand() {
  return <Link className="brand" href="/" aria-label="Glory Tabernacle Parish home">
    <img src="/gtp-logo.webp" alt="" width={56} height={56} />
    <span><strong>Glory Tabernacle</strong><small>Parish Eindhoven</small></span>
  </Link>;
}

/** The red bar on top: the first special event that has a known time, otherwise the Sunday service. */
function Announcement() {
  const [event, setEvent] = useState<Seasonal | undefined>();
  // Chosen in the browser, because the pages themselves are built ahead of time.
  useEffect(() => { setEvent(upcomingSeasonal().find(item => item.start)); }, []);
  return <p className="announcement">
    <span>{event ? `${event.title}, ${event.month.split(" · ")[0]} ${event.date} ${event.month.split(" · ")[1]} at ${event.time}` : "Join us every Sunday at 11:00 AM"}</span>
    <Link href={event ? "/events" : "/contact"}>{event ? "See the programme" : "Plan your visit"}</Link>
  </p>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => { setOpen(false); }, [pathname]);

  return <>
    <a className="skipLink" href="#main-content">Skip to main content</a>
    <Announcement />
    <header className="siteHeader"><div className="wrap">
      <Brand />
      <button type="button" className="menuButton" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-navigation">{open ? "Close" : "Menu"}</button>
      <nav id="primary-navigation" className={open ? "open" : ""} aria-label="Primary navigation">
        {nav.map(([href, label]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
        <Link className="btn btnGhost" href="/prayer-request" aria-current={pathname === "/prayer-request" ? "page" : undefined}>Prayer request</Link>
        <a className="btn btnRed" href={liveUrl} target="_blank" rel="noreferrer"><i className="liveDot" aria-hidden="true" />Watch live</a>
      </nav>
    </div></header>
  </>;
}

export function Footer() {
  return <footer className="siteFooter">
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

/** Page opener: a navy-tinted photo with the page title. */
export function PageHero({ title, text, photo, position }: { title: string; text: string; photo: string; position?: string }) {
  return <section className="pageHero">
    <img src={photo} alt="" style={{ objectPosition: position }} />
    <div className="wrap"><h1>{title}</h1><p>{text}</p></div>
  </section>;
}

export function Shell({ children }: { children: React.ReactNode }) {
  return <><Header /><main id="main-content">{children}</main><Footer /></>;
}

export function InnerCta({ title = "There is a place for you here.", text = "Join us this Sunday at 11:00 AM in Eindhoven." }: { title?: string; text?: string }) {
  return <section className="closing">
    <div className="wrap closingGrid">
      <div><h2>{title}</h2><p>{text}</p></div>
      <div className="actions">
        <a className="btn btnRed" href={map} target="_blank" rel="noreferrer">Get directions<Icon name="arrow" /></a>
        <Link className="btn btnGhost" href="/contact">Contact us<Icon name="arrow" /></Link>
      </div>
    </div>
  </section>;
}
