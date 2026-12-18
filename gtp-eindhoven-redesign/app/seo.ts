import type { Metadata } from "next";

export const siteUrl = "https://www.gtpeindhoven.nl";
export const siteName = "Glory Tabernacle Parish Eindhoven";

const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Glory Tabernacle Parish Eindhoven — A place to belong. A people to grow with.",
};

/**
 * Per-page metadata. Next.js replaces (not merges) openGraph/twitter objects,
 * so every page gets the full set here, including its own canonical URL.
 */
export function pageMetadata({ path, title, description }: { path: string; title?: string; description: string }): Metadata {
  const fullTitle = title ? `${title} | GTP Eindhoven` : siteName;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: fullTitle,
      description,
      type: "website",
      locale: "en_NL",
      siteName,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage.url] },
  };
}
