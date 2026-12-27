import { pageMetadata } from "../seo";
import { PageHero, Shell } from "../components/SiteChrome";
import PrayerForm from "./PrayerForm";

export const metadata = pageMetadata({ path: "/prayer-request", title: "Prayer request", description: "Share a confidential prayer request with the prayer team of Glory Tabernacle Parish Eindhoven. You do not have to carry it alone." });

export default function Prayer() {
  return <Shell>
    <PageHero photo="/gallery-word.webp" position="50% 22%" title="How can we pray for you?" text="Whatever you are facing, you do not have to carry it alone. Our prayer team would be honoured to stand with you in faith." />
    <section className="section wrap split prayer">
      <div className="prose">
        <h2>Come with faith. Come as you are.</h2>
        <p>Share as much or as little as you feel comfortable with. Your request will be treated with care and passed to the church prayer team.</p>
        <p>When you finish, your email app opens with a private message addressed directly to the prayer team.</p>
        <blockquote>“Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.”<cite>Philippians 4:6</cite></blockquote>
      </div>
      <PrayerForm />
    </section>
  </Shell>;
}
