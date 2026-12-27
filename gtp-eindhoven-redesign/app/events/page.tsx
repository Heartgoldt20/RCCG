import EventCards from "../components/EventCards";
import { map } from "../links";
import { InnerCta, PageHero, Shell } from "../components/SiteChrome";
import { daily, weekly } from "../programme";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata({ path: "/events", title: "Events & services", description: "Sunday service at 11:00 in Wijkcentrum de Mortel, weekly prayer, Bible study and house fellowships in Helmond and Best, and special programmes at GTP Eindhoven." });

// Rebuild this page hourly so past events drop off without a new deployment.
export const revalidate = 3600;

const schedule = [...weekly.filter(item => item.day === "Sunday"), daily, ...weekly.filter(item => item.day !== "Sunday")];

export default function Events() {
  return <Shell>
    <PageHero photo="/hero-events.webp" position="50% 14%" title="What’s happening at GTP?" text="Weekly worship, prayer, Bible study and special programmes for the whole family." />

    <section className="section tint"><div className="wrap">
      <div className="split sectionHead">
        <div><p className="eyebrow">Christmas and New Year</p><h2>Celebrate the season with us</h2></div>
        <p>Join our church family as we give thanks for the birth of Jesus Christ and step into the new year together. Everyone is warmly invited.</p>
      </div>
      <EventCards />
    </div></section>

    <section className="section wrap">
      <div className="split sectionHead">
        <div><p className="eyebrow">Every week</p><h2>Meet, pray and grow</h2></div>
        <p>Whether it is your first Sunday or you are looking for a smaller community during the week, choose the gathering that works for you. Contact us for house-fellowship addresses or the WhatsApp and Zoom links.</p>
      </div>
      <ul className="schedule">
        {schedule.map(item => <li key={item.title} className={item.day === "Sunday" ? "scheduleSunday" : ""}>
          <p className="scheduleWhen"><strong>{item.day}</strong><span>{item.time}</span></p>
          <div><h3>{item.title}</h3>{item.place && <p className="scheduleWhere">{item.place}</p>}<p>{item.text}</p></div>
          {item.day === "Sunday"
            ? <a className="btn btnRed" href={map} target="_blank" rel="noreferrer">{item.action}</a>
            : <a className="textLink" href="/contact">{item.action}</a>}
        </li>)}
      </ul>
    </section>

    <section className="address"><div className="wrap addressGrid">
      <div>
        <h2>Start your week in His presence</h2>
        <p>Expect heartfelt worship, practical teaching, prayer and a warm multicultural church family. Children are welcome and you do not need to register.</p>
        <div className="actions"><a className="btn btnGhost" href="/contact">Ask a question</a></div>
      </div>
      <img src="/archive-mu2.webp" alt="The drummer playing during worship" loading="lazy" />
    </div></section>

    <section className="section wrap split yearRound">
      <div className="prose">
        <p className="eyebrow">Throughout the year</p>
        <h2>Special moments, shared together</h2>
        <p>Women’s gatherings, children’s programmes, worship nights, conferences and family celebrations are announced during the year.</p>
        <a className="textLink" href="/contact">Contact us for the latest programme</a>
      </div>
      <div className="photoPair">
        <img src="/archive-dedication.webp" alt="A family at a child dedication" loading="lazy" />
        <img src="/archive-chld2.webp" alt="Children drawing during Sunday School" loading="lazy" />
      </div>
    </section>
    <InnerCta title="Come and worship with us" />
  </Shell>;
}
