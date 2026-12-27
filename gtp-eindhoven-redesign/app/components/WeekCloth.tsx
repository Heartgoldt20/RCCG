import { map } from "./SiteChrome";
import { daily, weekly } from "../programme";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/**
 * The church week as a woven cloth: each day is a strip, and daily morning
 * prayer is the thread that runs across all of them.
 */
export default function WeekCloth() {
  return <div className="cloth">
    <p className="clothThread"><strong>Every day, {daily.time}</strong><span>{daily.title} on {daily.place}</span></p>
    <ol className="clothDays">
      {days.map(day => {
        const items = weekly.filter(item => item.day === day);
        if (items.length === 0) return <li key={day} className="clothPlain" aria-hidden="true" />;
        return <li key={day} className={`clothDay cloth${day}`}>
          <h3>{day}</h3>
          {items.map(item => <div key={item.title} className="clothItem">
            <strong>{item.time}</strong>
            <span>{item.title}</span>
            {item.place && <small>{item.place}</small>}
          </div>)}
          {day === "Sunday" && <a className="btn btnNavy" href={map} target="_blank" rel="noreferrer">Get directions</a>}
        </li>;
      })}
    </ol>
  </div>;
}
