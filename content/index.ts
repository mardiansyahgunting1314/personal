import { loadBlogIntro, loadPosts } from "@/lib/blog";
import { presegment } from "@/lib/richText";
import { en } from "./en";
import { id } from "./id";
import type { Lang, Site, SiteContent } from "./types";
import { zh } from "./zh";

/**
 * Central content repository for the portfolio.
 * Encapsulates content loading, rich-text preparation, and per-language site access.
 */
class PortfolioSiteRepository {
  private readonly sites: Record<Lang, Site>;

  constructor(contentByLang: Record<Lang, SiteContent>) {
    const blogIntro = loadBlogIntro();
    this.sites = {
      en: this.prepare(contentByLang.en, blogIntro),
      id: this.prepare(contentByLang.id, blogIntro),
      zh: this.prepare(contentByLang.zh, blogIntro),
    };
  }

  /** Rich text gets its Chinese word breaks here, at build time, not in the browser. */
  private prepare(site: SiteContent, blogIntro: Record<Lang, string>): Site {
    return {
      ...site,
      posts: loadPosts(site.lang),
      blogIntro: blogIntro[site.lang],
      hero: presegment(site.hero),
      productsLine: presegment(site.productsLine),
      projects: site.projects.map((p) => ({
        ...p,
        body: p.body.map((b) => (typeof b === "string" ? b : presegment(b))),
      })),
      caseStudy: {
        ...site.caseStudy,
        steps: site.caseStudy.steps.map((s) => ({ ...s, body: presegment(s.body) })),
      },
    };
  }

  getSite(lang: Lang): Site {
    // `next dev` re-reads content/blog on every request, so an edited post shows on refresh.
    if (process.env.NODE_ENV === "development") {
      return { ...this.sites[lang], posts: loadPosts(lang), blogIntro: loadBlogIntro()[lang] };
    }
    return this.sites[lang];
  }
}

const repository = new PortfolioSiteRepository({ en, id, zh });

export function getSite(lang: Lang): Site {
  return repository.getSite(lang);
}
