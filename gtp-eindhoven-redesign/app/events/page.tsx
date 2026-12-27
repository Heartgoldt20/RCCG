import { daily, upcomingSeasonal, weekly } from "../programme";
import { pageMetadata } from "../seo";
import { InnerCta, PageHero, Shell, map } from "../components/SiteChrome";
import FlyerButton from "./FlyerButton";

export const metadata = pageMetadata({ path: "/events", title: "Events & services", description: "Sunday service at 11:00 in Wijkcentrum de Mortel, weekly prayer, Bible study and house fellowships in Helmond and Best, and special programmes at GTP Eindhoven." });

// Rebuild this page hourly so past events drop off without a new deployment.
export const revalidate = 3600;

const sunday = weekly.filter(item => item.day === "Sunday");
const schedule = [...sunday, daily, ...weekly.filter(item => item.day !== "Sunday")];

export default function Events() {
  const upcoming = upcomingSeasonal();
  return <Shell>
    <PageHero tone="red" photo="/hero-events.webp" position="50% 6%" title="What’s happening at GTP?" text="Weekly worship, prayer, Bible study and special programmes for the whole family." />

    <section className="section wrap">
      <div className="split sectionHead">
        <h2>Celebrate the season with us.</h2>
        <p>Join our church family as we give thanks for the birth of Jesus Christ and step into the new year together. Everyone is warmly invited.</p>
      </div>
      {upcoming.length > 0 ? <ul className="season">
        {upcoming.map(item => {
          const [weekday, month] = item.month.split(" · ");
          return <li key={item.title}>
          <p className="seasonDate"><span>{weekday}</span><strong>{item.date}</strong><span>{month}</span></p>
          <div className="seasonBody">
            <h3>{item.title}</h3>
            <p className="seasonMeta">{item.time || "Time to be announced"}, {item.place.replace(" · ", ", ")}</p>
            <p>{item.text}</p>
            {!item.flyer && <a className="textLink" href="tel:+31634146688">Call for more information</a>}
          </div>
          {item.flyer && <FlyerButton src={item.flyer} title={item.title} />}
          </li>;
        })}
      </ul> : <div className="seasonEmpty">
        <h3>New programme follows soon.</h3>
        <p>Our next special services will be announced here. Call us for the latest information.</p>
        <a className="textLink" href="tel:+31634146688">+31 6 34146688</a>
      </div>}
    </section>

    <section className="section tone-sky">
      <div className="wrap">
        <div className="split sectionHead">
          <h2>Our week: meet, pray, grow.</h2>
          <p>Whether it is your first Sunday or you are looking for a smaller community during the week, choose the gathering that works for you. Contact us for house-fellowship addresses or the WhatsApp and Zoom links.</p>
        </div>
        <ul className="schedule">
          {schedule.map(item => <li key={item.title} className={item.day === "Sunday" ? "scheduleSunday" : ""}>
            <p className="scheduleWhen"><strong>{item.day}</strong><span>{item.time}</span></p>
            <div><h3>{item.title}</h3>{item.place && <p className="scheduleWhere">{item.place}</p>}<p>{item.text}</p></div>
            {item.day === "Sunday"
              ? <a className="btn btnNavy" href={map} target="_blank" rel="noreferrer">{item.action}</a>
              : <a className="textLink" href="/contact">{item.action}</a>}
          </li>)}
        </ul>
      </div>
    </section>

    <section className="section wrap visit">
      <img src="/archive-mu2.webp" alt="The drummer playing during worship" loading="lazy" />
      <div>
        <h2>Start your week in His presence.</h2>
        <p className="lead">Expect heartfelt worship, practical teaching, prayer and a warm multicultural church family.</p>
        <p>Children are welcome and you do not need to register.</p>
        <a className="textLink" href="/contact">Ask a question</a>
      </div>
    </section>

    <section className="yearRound tone-green">
      <div className="yearCopy">
        <h2>Special moments, shared together.</h2>
        <p>Women’s gatherings, children’s programmes, worship nights, conferences and family celebrations are announced during the year.</p>
        <a className="textLink" href="/contact">Contact us for the latest programme</a>
      </div>
      <img src="/archive-dedication.webp" alt="A family at a child dedication" loading="lazy" />
      <img src="/archive-chld2.webp" alt="Children drawing during Sunday School" loading="lazy" />
    </section>
    <InnerCta title="Come and worship with us." />
  </Shell>;
}
