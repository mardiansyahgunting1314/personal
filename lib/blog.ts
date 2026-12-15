import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked, type Tokens } from "marked";
import type { Post } from "@/content/types";

/** Where the admin (Sveltia CMS, public/admin/config.yml) saves posts: one JSON file each. */
export const BLOG_DIR = join(process.cwd(), "content/blog");

/** A YouTube or Vimeo page link as its embeddable player URL; anything else: null. */
export function videoEmbed(href: string): string | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\.|^m\./, "");
  const yt =
    host === "youtu.be" ? url.pathname.slice(1) : host === "youtube.com" ? (url.searchParams.get("v") ?? url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1]) : undefined;
  if (yt && /^[\w-]{11}$/.test(yt)) return `https://www.youtube-nocookie.com/embed/${yt}`;
  const vimeo = host === "vimeo.com" ? url.pathname.match(/^\/(\d+)$/)?.[1] : undefined;
  if (vimeo) return `https://player.vimeo.com/video/${vimeo}`;
  return null;
}

const escapeAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const markdown = new Marked({ gfm: true });
markdown.use({
  renderer: {
    // A video link alone in its paragraph becomes the player.
    paragraph(token: Tokens.Paragraph) {
      const only = token.tokens.length === 1 ? token.tokens[0] : null;
      const embed = only?.type === "link" ? videoEmbed((only as Tokens.Link).href) : null;
      if (!embed) return false;
      return `<div class="post-video"><iframe src="${escapeAttr(embed)}" title="${escapeAttr((only as Tokens.Link).text)}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>\n`;
    },
    link(token: Tokens.Link) {
      const text = this.parser.parseInline(token.tokens);
      const external = /^https?:\/\//.test(token.href);
      const title = token.title ? ` title="${escapeAttr(token.title)}"` : "";
      return `<a href="${escapeAttr(token.href)}"${title}${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}</a>`;
    },
    image(token: Tokens.Image) {
      return `<img src="${escapeAttr(token.href)}" alt="${escapeAttr(token.text)}" loading="lazy" />`;
    },
  },
});

/** The text of rendered HTML, for card excerpts: tags dropped, entities decoded, spaces collapsed. */
export function plainText(html: string): string {
  return html
    .replace(/<(script|style|iframe)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(amp|lt|gt|quot|#39);/g, (_, e: string) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" })[e] ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Post body markdown as HTML. Authors are the repository's writers, so their HTML is trusted. */
export const renderMarkdown = (md: string) => markdown.parse(md, { async: false });

type PostFile = { title?: unknown; date?: unknown; draft?: unknown; summary?: unknown; cover?: unknown; body?: unknown };

/** Every published post, newest first. A malformed file fails the build rather than vanishing. */
export function loadPosts(dir = BLOG_DIR): Post[] {
  let files: string[];
  try {
    files = readdirSync(dir).filter((f) => f.endsWith(".json"));
  } catch {
    return [];
  }
  return files
    .map((file) => {
      const raw = JSON.parse(readFileSync(join(dir, file), "utf8")) as PostFile;
      const { title, date, draft, summary, cover, body } = raw;
      if (typeof title !== "string" || !title.trim()) throw new Error(`blog: ${file} has no title`);
      if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(date)) throw new Error(`blog: ${file} needs a YYYY-MM-DD date`);
      const html = renderMarkdown(typeof body === "string" ? body : "");
      const text = typeof summary === "string" ? summary.trim() : "";
      return {
        slug: file.replace(/\.json$/, ""),
        title: title.trim(),
        date: date.slice(0, 10),
        draft: draft === true,
        summary: text,
        excerpt: text || plainText(html).slice(0, 400),
        cover: typeof cover === "string" && cover ? cover : undefined,
        html,
      };
    })
    .filter((p) => !p.draft)
    .map(({ draft: _draft, ...p }) => p)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
