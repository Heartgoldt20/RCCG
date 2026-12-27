import FlyerButton from "../events/FlyerButton";
import { upcomingSeasonal } from "../programme";

/** Special programmes that are still to come, with their flyer when there is one. */
export default function EventCards() {
  const upcoming = upcomingSeasonal();
  if (upcoming.length === 0) return <div className="eventEmpty">
    <h3>New programme follows soon.</h3>
    <p>Our next special services will be announced here. Call us for the latest information.</p>
    <a className="textLink" href="tel:+31634146688">+31 6 34146688</a>
  </div>;

  return <ul className="eventCards">
    {upcoming.map(item => {
      const [weekday, month] = item.month.split(" · ");
      return <li key={item.title}>
        <p className="eventDate"><span>{weekday}</span><strong>{item.date}</strong><span>{month}</span></p>
        <img src={item.flyer ?? item.photo ?? "/gtp-hero.webp"} alt="" loading="lazy" style={{ objectPosition: item.flyer ? "50% 38%" : "50% 16%" }} />
        <div className="eventBody">
          <h3>{item.title}</h3>
          <p className="eventMeta">{item.time || "Time to be announced"}, {item.place.replace(" · ", ", ")}</p>
          <p>{item.text}</p>
          {item.flyer ? <FlyerButton src={item.flyer} title={item.title} /> : <a className="textLink" href="tel:+31634146688">Call for more information</a>}
        </div>
      </li>;
    })}
  </ul>;
}
