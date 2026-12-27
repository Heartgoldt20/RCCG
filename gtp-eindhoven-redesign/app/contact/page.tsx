import Link from "next/link";
import { pageMetadata } from "../seo";
import { PageHero, Shell, map } from "../components/SiteChrome";

export const metadata = pageMetadata({ path: "/contact", title: "Contact & directions", description: "Visit us on Sunday at 11:00 at Savoiepad 14, 5627 DX Eindhoven, or reach GTP Eindhoven by phone or email. First-visit information included." });

const phoneOne = "+31634146688";
const phoneTwo = "+31651549995";
const email = "gtpeindhoven@rccgeurope.org";

export default function Contact() {
  return <Shell>
    <PageHero tone="gold" photo="/archive-usher.webp" position="50% 18%" title="We would love to hear from you." text="Whether you are planning your first visit, looking for community or simply need someone to talk to, we are here." />

    <section className="section wrap">
      <div className="split sectionHead">
        <h2>Reach out. We’ll respond.</h2>
        <p>Questions about the service, house fellowships, children’s ministry or something else? Choose what feels easiest.</p>
      </div>
      <div className="channels">
        <article>
          <h3>Call us</h3>
          <p>For a direct conversation or a practical question about your visit.</p>
          <a href={`tel:${phoneOne}`}>+31 6 34146688</a>
          <a href={`tel:${phoneTwo}`}>+31 6 51549995</a>
        </article>
        <article>
          <h3>Email us</h3>
          <p>For general questions, ministries and house-fellowship information.</p>
          <a href={`mailto:${email}`}>{email}</a>
        </article>
        <article>
          <h3>Let us pray with you</h3>
          <p>Share what is on your heart, in confidence, with our prayer team.</p>
          <Link href="/prayer-request">Send a prayer request</Link>
        </article>
      </div>
    </section>

    <section className="address tone-navy">
      <div className="addressCopy">
        <h2>Every Sunday at 11:00 AM</h2>
        <address>Wijkcentrum de Mortel<br />Savoiepad 14<br />5627 DX Eindhoven<br />The Netherlands</address>
        <p>You do not need to register, and children are warmly welcome.</p>
        <div className="actions">
          <a className="btn btnGold" href={map} target="_blank" rel="noreferrer">Get directions</a>
          <Link className="btn btnLine" href="/events">View weekly schedule</Link>
        </div>
      </div>
      <img src="/gallery-children.webp" alt="Children of the church lining up together" loading="lazy" />
    </section>

    <section className="section wrap split">
      <div className="prose">
        <h2>Your first Sunday</h2>
        <p className="lead">No dress code. No registration. Just a warm welcome, heartfelt worship and space to encounter God.</p>
      </div>
      <ol className="steps">
        <li><h3>Arrive</h3><p>Doors are open before the 11:00 AM service. Our team will be ready to welcome you.</p></li>
        <li><h3>Feel at home</h3><p>Choose any seat and enjoy worship, prayer, testimonies and a practical message.</p></li>
        <li><h3>Stay connected</h3><p>After the service, meet the family and ask about a house fellowship near you.</p></li>
      </ol>
    </section>
  </Shell>;
}
