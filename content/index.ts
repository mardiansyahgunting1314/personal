import { loadBlogIntro, loadPosts } from "@/lib/blog";
import { presegment } from "@/lib/richText";
import { en } from "./en";
import { id } from "./id";
import type { Lang, Site, SiteContent } from "./types";
import { zh } from "./zh";

const BLOG_INTRO = loadBlogIntro();

/** Rich text gets its Chinese word breaks here, at build time, not in the browser. */
const prepare = (site: SiteContent): Site => ({
  ...site,
  posts: loadPosts(site.lang),
  blogIntro: BLOG_INTRO[site.lang],
  hero: presegment(site.hero),
  productsLine: presegment(site.productsLine),
  projects: site.projects.map((p) => ({ ...p, body: p.body.map((b) => (typeof b === "string" ? b : presegment(b))) })),
  caseStudy: { ...site.caseStudy, steps: site.caseStudy.steps.map((s) => ({ ...s, body: presegment(s.body) })) },
});

const sites: Record<Lang, Site> = { en: prepare(en), id: prepare(id), zh: prepare(zh) };

export function getSite(lang: Lang): Site {
  // `next dev` re-reads content/blog on every request, so a post saved from the admin shows on refresh.
  return process.env.NODE_ENV === "development" ? { ...sites[lang], posts: loadPosts(lang), blogIntro: loadBlogIntro()[lang] } : sites[lang];
}
