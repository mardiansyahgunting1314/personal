import type { Metadata, Viewport } from "next";
import { getSite } from "@/content";
import type { Lang } from "@/content/types";
import { asset } from "./asset";
import { pathFor, SITE_URL } from "./lang";

const OG_LOCALE: Record<Lang, string> = { en: "en_US", id: "id_ID", zh: "zh_CN" };
/** Bump (also in public/site.webmanifest) to make browsers refetch the branded icons instead of an old cached tab icon. */
const ICON_VERSION = "?v=20261226b";

export function metadataFor(lang: Lang): Metadata {
  const site = getSite(lang);
  const url = SITE_URL + pathFor(lang);
  // 1200×630 card for link previews (scripts/og.mjs)
  const image = { url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: site.meta.title };
  return {
    title: site.meta.title,
    description: site.meta.description,
    authors: [{ name: "Mardiansyah Gunting" }],
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: { en: `${SITE_URL}/`, id: `${SITE_URL}/id/`, zh: `${SITE_URL}/zh/`, "x-default": `${SITE_URL}/` },
    },
    openGraph: {
      type: "website",
      url,
      title: site.meta.title,
      description: site.meta.description,
      siteName: "Mardiansyah Gunting",
      locale: OG_LOCALE[lang],
      images: [image],
    },
    twitter: { card: "summary_large_image", title: site.meta.title, description: site.meta.description, images: [image] },
    manifest: asset(`/site.webmanifest${ICON_VERSION}`),
    icons: {
      icon: [
        { url: asset(`/favicon.svg${ICON_VERSION}`), type: "image/svg+xml" },
        { url: asset(`/favicon.ico${ICON_VERSION}`) },
      ],
      apple: asset(`/apple-touch-icon.png${ICON_VERSION}`),
    },
  };
}

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };
