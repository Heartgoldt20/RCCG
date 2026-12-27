import { pageMetadata } from "../seo";
import { InnerCta, PageHero, Shell } from "../components/SiteChrome";

export const metadata = pageMetadata({ path: "/about", title: "About us", description: "Meet Glory Tabernacle Parish, a multicultural RCCG church in Eindhoven led by Pastors Dennis and Titilayo Shakka. Our story, mission and values." });

const values = [
  { title: "Connect", text: "We encounter God and build genuine relationships across cultures and generations." },
  { title: "Belong", text: "Everyone deserves a spiritual home where they are known, welcomed and valued." },
  { title: "Learn", text: "We grow through Scripture, prayer and the guidance of the Holy Spirit." },
  { title: "Grow", text: "Faith becomes visible as we serve, lead and live with purpose every day." },
];

export default function About() {
  return <Shell>
    <PageHero photo="/archive-women.webp" position="50% 28%" title="One family. Many nations." text="A Christ-centred church in Eindhoven where people connect, belong, learn and grow." />

    <section className="section wrap split">
      <div><p className="eyebrow">Who we are</p><h2>A church family with room for you.</h2></div>
      <div className="prose">
        <p className="lead">Glory Tabernacle Parish is a multicultural parish of the Redeemed Christian Church of God in Eindhoven.</p>
        <p>Different backgrounds. Different generations. One faith in Jesus Christ.</p>
        <p>We are a welcoming, Spirit-filled community where people come together to worship God, build genuine relationships and grow as followers of Jesus. Whether you are discovering faith, new to the city or looking for a church to call home, you are welcome among us.</p>
      </div>
    </section>

    <section className="purposeSection"><div className="wrap purpose">
      <div><h2>Our mission</h2><p>To raise lives that fulfil God’s will and purpose on earth, while keeping heaven as our ultimate goal.</p></div>
      <div><h2>Our vision</h2><p>To pursue peace and holiness, inspired by Hebrews 12:14.</p></div>
    </div></section>

    <section className="section wrap split">
      <h2>What shapes us</h2>
      <dl className="facts">{values.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
    </section>

    <section className="section pastorSection"><div className="wrap pastors">
      <div className="pastorPhotos">
        <img src="/pastor-dennis.jpeg" alt="Pastor Dennis Shakka leading prayer at Glory Tabernacle Parish" loading="lazy" />
        <img src="/pastor-titilayo.jpeg" alt="Pastor Titilayo Shakka preaching at Glory Tabernacle Parish" loading="lazy" />
      </div>
      <div className="pastorCopy">
        <p className="eyebrow">Our pastors</p>
        <h2>Dennis &amp; Titilayo Shakka</h2>
        <p>They serve with a deep passion for God, His Word and His people, committed to sharing God’s unconditional love and nurturing spiritual growth in every believer.</p>
      </div>
    </div></section>
    <InnerCta />
  </Shell>;
}
