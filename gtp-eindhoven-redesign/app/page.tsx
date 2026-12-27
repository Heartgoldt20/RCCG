import Link from "next/link";
import { map } from "./links";
import EventCards from "./components/EventCards";
import Icon, { type IconName } from "./components/Icon";
import NextGathering from "./components/NextGathering";
import { InnerCta, Shell } from "./components/SiteChrome";
import { daily, weekly } from "./programme";

// Rebuild this page hourly so past events drop off without a new deployment.
export const revalidate = 3600;

const shortcuts: { title: string; text: string; action: string; href: string; icon: IconName; tile: string }[] = [
  { title: "Watch a service", text: "Join us online or watch earlier services on YouTube.", action: "Watch now", href: "https://www.youtube.com/@GloryTabernacleParish", icon: "live", tile: "tileRed" },
  { title: "Prayer request", text: "Share what is on your heart with our prayer team, in confidence.", action: "Ask for prayer", href: "/prayer-request", icon: "heart", tile: "tileGreen" },
  { title: "House fellowship", text: "Meet in a smaller group during the week in Helmond or Best.", action: "Find a group", href: "/events", icon: "home", tile: "" },
  { title: "Visit us", text: "Wijkcentrum de Mortel, Savoiepad 14, 5627 DX Eindhoven.", action: "Get directions", href: map, icon: "pin", tile: "tileBlue" },
];

const ticker = ["Sunday Celebration", ...weekly.filter(item => item.day !== "Sunday").map(item => item.title), daily.title];

const ministries = [
  { title: "Children", text: "Sunday School: a safe, joyful place for children to learn about God at their own level.", src: "/archive-chld1.webp", pos: "50% 30%", href: "/contact" },
  { title: "Youth", text: "Discovering purpose, friendship and faith, with youth Bible study twice a month.", src: "/archive-yt3.webp", pos: "60% 35%", href: "/events" },
  { title: "Virtuous Women", text: "Growing stronger together in faith, prayer and friendship.", src: "/archive-women.webp", pos: "50% 25%", href: "/events" },
  { title: "Music & Choir", text: "Leading the church in joyful praise with voices and instruments.", src: "/gallery-worship.webp", pos: "50% 6%", href: "/contact" },
  { title: "Welcome Team", text: "Making every guest feel at home from the moment they arrive.", src: "/archive-usher.webp", pos: "50% 45%", href: "/contact" },
  { title: "Prayer Team", text: "Standing with you in faith. Share a request in confidence.", src: "/gallery-word.webp", pos: "50% 25%", href: "/prayer-request" },
];

const firstSunday = [
  { title: "A warm welcome", text: "Our welcome team will help you find your way. Come as you are." },
  { title: "Room for your family", text: "Children have a safe place to learn about God at their own level." },
  { title: "About 90 minutes", text: "Expect joyful praise, prayer and a practical message rooted in the Bible." },
];

export default function Home() {
  return <Shell>
    <section className="hero">
      <img className="heroBackdrop" src="/archive-women.webp" alt="" />
      <div className="wrap heroGrid">
        <div>
          <p className="heroName">RCCG Glory Tabernacle Parish, Eindhoven</p>
          <h1>A place to belong. <span>A people to grow with.</span></h1>
          <p className="heroText">A multicultural, Christ-centred family where every generation can encounter God, find community and grow in faith.</p>
          <div className="actions">
            <a className="btn btnRed" href="#visit">Plan your visit<Icon name="arrow" /></a>
            <a className="btn btnGhost" href="https://www.youtube.com/@GloryTabernacleParish" target="_blank" rel="noreferrer">Watch a service<Icon name="arrow" /></a>
          </div>
        </div>
        <img className="heroPhoto" src="/gtp-hero.webp" alt="The Glory Tabernacle Parish choir singing in gold dresses during a Sunday service" />
      </div>
      <dl className="wrap heroFacts">
        <div><dt>11:00</dt><dd>Every Sunday in Eindhoven</dd></div>
        <div><dt>7 days</dt><dd>Morning prayer, every day of the week</dd></div>
        <div><dt>2 groups</dt><dd>House fellowships in Helmond and Best</dd></div>
      </dl>
    </section>

    <section className="shortcuts tint"><div className="wrap shortcutGrid">
      {shortcuts.map(item => <a key={item.title} href={item.href} className="card" {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
        <span className={`tile ${item.tile}`}><Icon name={item.icon} /></span>
        <h2>{item.title}</h2>
        <p>{item.text}</p>
        <b>{item.action}<Icon name="arrow" /></b>
      </a>)}
    </div></section>

    <div className="ticker" aria-hidden="true"><div>{[0, 1].map(copy => <span key={copy}>{ticker.map(name => <b key={name}>{name}</b>)}</span>)}</div></div>

    <NextGathering />

    <section className="section tint"><div className="wrap">
      <div className="split sectionHead">
        <div><p className="eyebrow">Special programmes</p><h2>Coming up at GTP</h2></div>
        <Link className="textLink" href="/events">View all events and services</Link>
      </div>
      <EventCards />
    </div></section>

    <section className="section wrap split">
      <div className="prose">
        <p className="eyebrow">Who we are</p>
        <h2>Come as you are. Leave renewed.</h2>
        <p className="lead">Glory Tabernacle Parish is more than a Sunday gathering. We are a family, young and old, from many nations, learning to follow Jesus together.</p>
        <p>Whether you are exploring faith, new to Eindhoven or looking for a church to call home, there is a place for you here.</p>
        <div className="pills"><Link href="/about">Our story</Link><Link href="/about">Mission and vision</Link><Link href="/gallery">Photos</Link></div>
      </div>
      <div className="week">
        <h3>There’s always a place to connect</h3>
        <ul>{[...weekly.filter(item => item.day === "Sunday"), daily, ...weekly.filter(item => item.day !== "Sunday")].map(item => <li key={item.title}><span>{item.day}</span><strong>{item.title}</strong><span>{item.time}</span></li>)}</ul>
        <Link className="textLink" href="/events">View the complete weekly schedule</Link>
      </div>
    </section>

    <section className="section ministries"><div className="wrap">
      <div className="split sectionHead">
        <div><p className="eyebrow">Find your place</p><h2>Grow together in ministry</h2></div>
        <p>There is a place for every age and every gift. Ask us after the service or get in touch to join one of our groups.</p>
      </div>
      <div className="ministryGrid">
        {ministries.map(item => <Link key={item.title} href={item.href} className="ministry">
          <img src={item.src} alt="" loading="lazy" style={{ objectPosition: item.pos }} />
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </Link>)}
      </div>
    </div></section>

    <section className="section pastorSection"><div className="wrap pastors">
      <div className="pastorPhotos">
        <img src="/pastor-dennis.jpeg" alt="Pastor Dennis Shakka leading prayer" loading="lazy" />
        <img src="/pastor-titilayo.jpeg" alt="Pastor Titilayo Shakka preaching" loading="lazy" />
      </div>
      <div className="pastorCopy">
        <p className="eyebrow">From our pastors</p>
        <blockquote>“Our prayer is that you encounter God in a deeper way and discover His purpose for your life.”</blockquote>
        <p>Pastor Dennis Shakka and Pastor Titilayo Shakka lead GTP with a deep passion for God, His Word and His people.</p>
        <Link className="textLink" href="/about">Meet our pastors</Link>
      </div>
    </div></section>

    <section className="section wrap split visit" id="visit">
      <div className="prose">
        <p className="eyebrow">Your first Sunday</p>
        <h2>We’ve saved you a seat</h2>
        <p className="lead">Everything you need to arrive relaxed and feel at home.</p>
        <dl className="facts">{firstSunday.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
        <a className="btn btnRed" href={map} target="_blank" rel="noreferrer">Get directions<Icon name="arrow" /></a>
      </div>
      <img src="/gallery-welcome.webp" alt="A church member clapping and smiling during worship" loading="lazy" />
    </section>

    <InnerCta title="Your story has a place here" text="We would love to meet you at Glory Tabernacle Parish this Sunday at 11:00 AM." />
  </Shell>;
}
