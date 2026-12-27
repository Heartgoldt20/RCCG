import type { Metadata } from "next";
import { pageMetadata, siteName, siteUrl } from "./seo";
import "./globals.css";

export const metadata: Metadata = {
  ...pageMetadata({ path: "/", description: "A multicultural, Christ-centred church in Eindhoven. Join us every Sunday at 11:00 AM." }),
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: "%s | GTP Eindhoven" },
  icons: { icon: "/gtp-logo.webp", apple: "/gtp-logo.webp" },
};

const churchData = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: siteName,
  url: siteUrl,
  email: "gtpeindhoven@rccgeurope.org",
  telephone: "+31634146688",
  address: { "@type": "PostalAddress", streetAddress: "Savoiepad 14", postalCode: "5627 DX", addressLocality: "Eindhoven", addressCountry: "NL" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en">
    <head>
      <link rel="preload" href="/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/fonts/figtree.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(churchData) }} />
    </head>
    <body>{children}</body>
  </html>;
}
