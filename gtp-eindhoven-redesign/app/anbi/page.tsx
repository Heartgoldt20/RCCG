import { pageMetadata } from "../seo";
import { PageHero, Shell } from "../components/SiteChrome";

export const metadata = pageMetadata({ path: "/anbi", title: "ANBI information", description: "ANBI and public-benefit information for Glory Tabernacle Parish Eindhoven: identity, purpose, governance, policy plan and financial accountability." });

const documents = [
  { title: "Identity & contact", text: "Official name, RSIN/fiscal number, postal address and contact information." },
  { title: "Purpose & activities", text: "The church’s objectives, ministry activities and contribution to the public benefit." },
  { title: "Governance", text: "Board composition, decision-making structure and current remuneration policy." },
  { title: "Policy plan", text: "The approved multi-year policy plan and the way the church pursues its objectives." },
  { title: "Financial accountability", text: "Annual income, expenditure, assets and an explanation of how funds are used." },
  { title: "Annual report", text: "A concise report of activities, developments and results from the reporting year." },
];

export default function Anbi() {
  return <Shell>
    <PageHero photo="/archive-dedication.webp" position="50% 40%" title="ANBI information" text="Governance and public-benefit information for Glory Tabernacle Parish." />
    <section className="section wrap split">
      <div className="prose">
        <h2>Faithful and transparent stewardship.</h2>
        <p>As a church community, we believe that trust includes being open about governance, purpose and the use of resources.</p>
        <p>This page provides the public framework for GTP’s ANBI information. The definitive ANBI identifiers and approved publications still need to be supplied by the church administration, and will be published here. No unverified information has been published.</p>
        <a className="btn btnNavy" href="mailto:gtpeindhoven@rccgeurope.org?subject=ANBI%20information">Request ANBI information</a>
      </div>
      <dl className="facts">{documents.map(item => <div key={item.title}><dt>{item.title}<small>To be published</small></dt><dd>{item.text}</dd></div>)}</dl>
    </section>
  </Shell>;
}
