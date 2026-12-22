import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked, type Tokens } from "marked";
import type { Lang, Post } from "@/content/types";

/** Blog posts, written by hand: one JSON file each, `{ en: {...}, id: {...}, zh: {...} }`. */
export const BLOG_DIR = join(process.cwd(), "content/blog");
/** The Blog section's intro, one text per language, kept in content/blog-intro.json. */
export const BLOG_INTRO_FILE = join(process.cwd(), "content/blog-intro.json");

type PostFile = { title?: unknown; date?: unknown; draft?: unknown; summary?: unknown; cover?: unknown; body?: unknown };

/**
 * Service responsible for blog content parsing, rendering, and loading.
 * Encapsulates markdown rendering and content-file access behind a clear OOP interface.
 */
export class BlogContentService {
  private readonly markdown: Marked;
  private readonly defaultLang: Lang = "en";

  constructor(
    private readonly blogDir: string = BLOG_DIR,
    private readonly blogIntroFile: string = BLOG_INTRO_FILE,
  ) {
    this.markdown = this.createRenderer();
  }

  /** A YouTube or Vimeo page link as its embeddable player URL; anything else: null. */
  videoEmbed(href: string): string | null {
    let url: URL;
    try {
      url = new URL(href);
    } catch {
      return null;
    }
    const host = url.hostname.replace(/^www\.|^m\./, "");
    const yt =
      host === "youtu.be"
        ? url.pathname.slice(1)
        : host === "youtube.com"
          ? (url.searchParams.get("v") ?? url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1])
          : undefined;
    if (yt && /^[\w-]{11}$/.test(yt)) return `https://www.youtube-nocookie.com/embed/${yt}`;
    const vimeo = host === "vimeo.com" ? url.pathname.match(/^\/(\d+)$/)?.[1] : undefined;
    if (vimeo) return `https://player.vimeo.com/video/${vimeo}`;
    return null;
  }

  /** The text of rendered HTML, for card excerpts: tags dropped, entities decoded, spaces collapsed. */
  plainText(html: string): string {
    return html
      .replace(/<(script|style|iframe)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&(amp|lt|gt|quot|#39);/g, (_, e: string) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" })[e] ?? "")
      .replace(/\s+/g, " ")
      .trim();
  }

  /** Post body markdown as HTML. Authors are the repository's writers, so their HTML is trusted. */
  renderMarkdown(md: string): string {
    return this.markdown.parse(md, { async: false });
  }

  /** The intro in every language; a missing language fails the build rather than showing nothing. */
  loadBlogIntro(file = this.blogIntroFile): Record<Lang, string> {
    const raw = JSON.parse(readFileSync(file, "utf8")) as Partial<Record<Lang, unknown>>;
    const pick = (lang: Lang) => {
      const text = raw[lang];
      if (typeof text !== "string" || !text.trim()) throw new Error(`blog intro: no ${lang} text in ${file}`);
      return text.trim();
    };
    return { en: pick("en"), id: pick("id"), zh: pick("zh") };
  }

  /** Every published post in `lang`, newest first. A malformed file fails the build rather than vanishing. */
  loadPosts(lang: Lang, dir = this.blogDir): Post[] {
    let files: string[];
    try {
      files = readdirSync(dir).filter((f) => f.endsWith(".json"));
    } catch {
      return [];
    }
    return files
      .map((file) => this.parsePost(file, dir, lang))
      .filter((p): p is Post => p !== null)
      .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  }

  private parsePost(file: string, dir: string, lang: Lang): Post | null {
    const raw = JSON.parse(readFileSync(join(dir, file), "utf8")) as Record<string, unknown>;
    const { title, date, draft, summary, cover, body } = this.resolveLocalizedPost(raw, lang);
    if (draft === true) return null;
    if (typeof title !== "string" || !title.trim()) throw new Error(`blog: ${file} has no title`);
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(date)) throw new Error(`blog: ${file} needs a YYYY-MM-DD date`);
    const html = this.renderMarkdown(typeof body === "string" ? body : "");
    const text = typeof summary === "string" ? summary.trim() : "";
    return {
      slug: file.replace(/\.json$/, ""),
      title: title.trim(),
      date: date.slice(0, 10),
      summary: text,
      excerpt: text || this.plainText(html).slice(0, 400),
      cover: typeof cover === "string" && cover ? cover : undefined,
      html,
    };
  }

  /**
   * A post file in one language. A file holds `{ en: {...}, id: {...}, zh: {...} }`; a field a
   * translation lacks comes from English. A flat file (no locale keys) is the same in every language.
   */
  private resolveLocalizedPost(raw: Record<string, unknown>, lang: Lang): PostFile {
    if (!(this.defaultLang in raw)) return raw as PostFile;
    const base = (raw[this.defaultLang] ?? {}) as PostFile;
    const tr = (raw[lang] ?? {}) as PostFile;
    return {
      ...base,
      title: this.nonEmpty(tr.title) ?? base.title,
      summary: this.nonEmpty(tr.summary) ?? base.summary,
      body: this.nonEmpty(tr.body) ?? base.body,
    };
  }

  private nonEmpty(v: unknown): string | undefined {
    return typeof v === "string" && v.trim() ? v : undefined;
  }

  private escapeAttr(s: string): string {
    return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  private createRenderer(): Marked {
    const service = this;
    const markdown = new Marked({ gfm: true });
    markdown.use({
      renderer: {
        // A video link alone in its paragraph becomes the player.
        paragraph(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Paragraph) {
          const only = token.tokens.length === 1 ? token.tokens[0] : null;
          const embed = only?.type === "link" ? service.videoEmbed((only as Tokens.Link).href) : null;
          if (!embed) return false as unknown as string;
          return `<div class="post-video"><iframe src="${service.escapeAttr(embed)}" title="${service.escapeAttr((only as Tokens.Link).text)}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>\n`;
        },
        link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
          const text = this.parser.parseInline(token.tokens);
          const external = /^https?:\/\//.test(token.href);
          const title = token.title ? ` title="${service.escapeAttr(token.title)}"` : "";
          return `<a href="${service.escapeAttr(token.href)}"${title}${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}</a>`;
        },
        image(_token: Tokens.Image) {
          const token = _token;
          return `<img src="${service.escapeAttr(token.href)}" alt="${service.escapeAttr(token.text)}" loading="lazy" />`;
        },
      },
    });
    return markdown;
  }
}

const blogContentService = new BlogContentService();

/** Backward-compatible function exports. */
export const videoEmbed = (href: string) => blogContentService.videoEmbed(href);
export const plainText = (html: string) => blogContentService.plainText(html);
export const renderMarkdown = (md: string) => blogContentService.renderMarkdown(md);
export const loadBlogIntro = (file = BLOG_INTRO_FILE) => blogContentService.loadBlogIntro(file);
export const loadPosts = (lang: Lang, dir = BLOG_DIR) => blogContentService.loadPosts(lang, dir);
