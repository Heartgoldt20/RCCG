"use client";

import { useEffect, useState } from "react";
import { map } from "../links";
import { seasonal } from "../programme";
import Icon from "./Icon";

const ADDRESS = "Wijkcentrum de Mortel, Savoiepad 14, 5627 DX Eindhoven";

type Gathering = { title: string; place: string; start: Date; end?: Date; location?: string; flyer?: string };

/** How long an event without an announced end stays in the countdown (as "Happening now"). */
const OPEN_END_MS = 6 * 3600000;

/** Converts a wall-clock time in Amsterdam ("2026-12-20T11:00") to a real instant. */
function amsterdam(local: string): Date {
  const asUtc = new Date(`${local}:00Z`);
  const shown = new Date(asUtc.toLocaleString("en-US", { timeZone: "Europe/Amsterdam" }));
  const utcShown = new Date(asUtc.toLocaleString("en-US", { timeZone: "UTC" }));
  return new Date(asUtc.getTime() - (shown.getTime() - utcShown.getTime()));
}

function nextSundayService(now: Date): Gathering {
  for (let i = 0; i < 8; i++) {
    const day = new Date(now.getTime() + i * 86400000).toLocaleDateString("sv-SE", { timeZone: "Europe/Amsterdam" });
    const start = amsterdam(`${day}T11:00`);
    if (new Date(`${day}T12:00:00Z`).getUTCDay() === 0 && start > now) return { title: "Sunday Celebration", place: "Wijkcentrum de Mortel, Eindhoven", start, end: amsterdam(`${day}T13:00`), location: ADDRESS };
  }
  throw new Error("No Sunday found");
}

function nextGathering(now: Date): Gathering {
  const special = seasonal
    .filter(item => item.start)
    .map(item => ({ title: item.title, place: item.place.replace(" · ", ", "), flyer: item.flyer, start: amsterdam(item.start!), end: item.end ? amsterdam(item.end) : undefined, location: item.place.includes("Savoiepad") ? ADDRESS : undefined }))
    .filter(item => (item.end ?? new Date(item.start.getTime() + OPEN_END_MS)) > now);
  // Special events first so they win a tie with the regular Sunday service.
  return [...special, nextSundayService(now)].sort((a, b) => a.start.getTime() - b.start.getTime())[0];
}

function ics(g: Gathering) {
  const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const body = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Glory Tabernacle Parish Eindhoven//EN", "BEGIN:VEVENT",
    `UID:${stamp(g.start)}-gtp@gtpeindhoven.nl`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(g.start)}`, ...(g.end ? [`DTEND:${stamp(g.end)}`] : []),
    `SUMMARY:${g.title} · Glory Tabernacle Parish`, ...(g.location ? [`LOCATION:${g.location.replace(/,/g, "\\,")}`] : []), "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${g.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}

/** The next service or special event, with a countdown and an add-to-calendar button. */
export default function NextGathering() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!now) return <section className="nextGathering" aria-hidden="true" />;
  const g = nextGathering(now);
  const live = g.start <= now;
  const left = Math.max(0, g.start.getTime() - now.getTime());
  const parts: [number, string][] = [
    [Math.floor(left / 86400000), "Days"],
    [Math.floor(left / 3600000) % 24, "Hours"],
    [Math.floor(left / 60000) % 60, "Minutes"],
    [Math.floor(left / 1000) % 60, "Seconds"],
  ];
  const show = (options: Intl.DateTimeFormatOptions) => g.start.toLocaleString("en-GB", { timeZone: "Europe/Amsterdam", ...options });

  return <section className="nextGathering" aria-label="Next gathering">
    <div className="wrap nextGrid">
      <div>
        <p className="eyebrow">{live ? "Happening now" : "Next gathering"}</p>
        <h2>{g.title}</h2>
        <div className="nextCard">
          <p><span>{show({ weekday: "long" })}</span><strong>{show({ day: "numeric", month: "long" })}</strong><span className="nextTime">{show({ hour: "2-digit", minute: "2-digit" })}</span></p>
          <p><strong>{g.place}</strong>{g.location && <span>{g.location}</span>}</p>
        </div>
        {!live && <div className="nextCountdown" role="timer" aria-live="off">
          {parts.map(([value, label]) => <div key={label}><strong>{String(value).padStart(2, "0")}</strong><small>{label}</small></div>)}
        </div>}
        <div className="actions">
          <button type="button" className="btn btnGold" onClick={() => ics(g)}><Icon name="calendar" />Add to calendar</button>
          {g.location && <a className="btn btnGhost" href={map} target="_blank" rel="noreferrer"><Icon name="pin" />Get directions</a>}
        </div>
      </div>
      <img src={g.flyer ?? "/gallery-worship.webp"} alt={g.flyer ? `${g.title} flyer` : ""} />
    </div>
  </section>;
}
