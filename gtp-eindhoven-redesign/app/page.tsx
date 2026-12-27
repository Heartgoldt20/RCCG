import Link from "next/link";
import { InnerCta, Shell, map } from "./components/SiteChrome";
import NextGathering from "./components/NextGathering";
import WeekCloth from "./components/WeekCloth";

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
      <div className="heroCopy">
        <h1><span>A place to belong.</span> <span>A people to grow with.</span></h1>
        <p>A multicultural, Christ-centred family where every generation can encounter God, find community and grow in faith.</p>
        <div className="actions">
          <a className="btn btnNavy" href="#visit">Plan your visit</a>
          <a className="btn btnLine" href="https://www.youtube.com/@GloryTabernacleParish" target="_blank" rel="noreferrer">Watch a service</a>
        </div>
        <p className="heroService"><strong>Sundays at 11:00 AM</strong><a href={map} target="_blank" rel="noreferrer">Wijkcentrum de Mortel, Savoiepad 14, Eindhoven</a></p>
      </div>
      <div className="weave heroWeave" aria-hidden="true" />
      <img className="heroPhoto" src="/gtp-hero.webp" alt="The Glory Tabernacle Parish choir singing in gold dresses during a Sunday service" />
    </section>
    <NextGathering />

    <section className="section wrap split">
      <h2>Come as you are. Leave renewed.</h2>
      <div className="prose">
        <p className="lead">Glory Tabernacle Parish is more than a Sunday gathering. We are a family, young and old, from many nations, learning to follow Jesus together.</p>
        <p>Whether you are exploring faith, new to Eindhoven or looking for a church to call home, there is a place for you here.</p>
        <Link className="textLink" href="/about">Discover our story</Link>
      </div>
    </section>

    <section className="week" aria-labelledby="week-title">
      <div className="wrap weekHead">
        <h2 id="week-title">There’s always a place to connect.</h2>
        <Link className="textLink" href="/events">View the complete weekly schedule</Link>
      </div>
      <WeekCloth />
    </section>

    <section className="section wrap visit" id="visit">
      <img src="/gallery-welcome.webp" alt="A church member clapping and smiling during worship" loading="lazy" />
      <div>
        <h2>We’ve saved you a seat.</h2>
        <p className="lead">Everything you need to arrive relaxed and feel at home on your first Sunday.</p>
        <dl className="facts">{firstSunday.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
        <a className="btn btnNavy" href={map} target="_blank" rel="noreferrer">Get directions</a>
      </div>
    </section>

    <section className="section tone-sky">
      <div className="wrap">
        <div className="split ministryHead">
          <h2>Grow together in ministry.</h2>
          <p>There is a place for every age and every gift. Ask us after the service or get in touch to join one of our groups.</p>
        </div>
        <div className="ministryGrid">
          {ministries.map(item => <Link key={item.title} href={item.href} className="ministry">
            <img src={item.src} alt="" loading="lazy" style={{ objectPosition: item.pos }} />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </Link>)}
        </div>
      </div>
    </section>

    <section className="pastors tone-navy">
      <div className="pastorPhotos">
        <img src="/pastor-dennis.jpeg" alt="Pastor Dennis Shakka leading prayer" loading="lazy" />
        <img src="/pastor-titilayo.jpeg" alt="Pastor Titilayo Shakka preaching" loading="lazy" />
      </div>
      <div className="pastorCopy">
        <blockquote>“Our prayer is that you encounter God in a deeper way and discover His purpose for your life.”</blockquote>
        <p>Pastor Dennis Shakka and Pastor Titilayo Shakka lead GTP with a deep passion for God, His Word and His people.</p>
        <Link className="textLink" href="/about">Meet our pastors</Link>
      </div>
    </section>

    <InnerCta title="Your story has a place here." text="We would love to meet you at Glory Tabernacle Parish this Sunday at 11:00 AM." />
  </Shell>;
}
