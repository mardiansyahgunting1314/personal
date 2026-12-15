import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import { loadPosts, renderMarkdown, videoEmbed } from "@/lib/blog";

function dirWith(files: Record<string, unknown>) {
  const dir = mkdtempSync(join(tmpdir(), "blog-"));
  mkdirSync(dir, { recursive: true });
  for (const [name, body] of Object.entries(files)) writeFileSync(join(dir, name), typeof body === "string" ? body : JSON.stringify(body));
  return dir;
}

test("YouTube and Vimeo links become players; other links do not", () => {
  expect(videoEmbed("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10")).toBe("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
  expect(videoEmbed("https://youtu.be/dQw4w9WgXcQ")).toBe("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
  expect(videoEmbed("https://youtube.com/shorts/dQw4w9WgXcQ")).toBe("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
  expect(videoEmbed("https://vimeo.com/76979871")).toBe("https://player.vimeo.com/video/76979871");
  expect(videoEmbed("https://example.com/watch?v=dQw4w9WgXcQ")).toBeNull();
  expect(videoEmbed("not a url")).toBeNull();
});

test("a video link alone on its line embeds; inside a sentence it stays a link", () => {
  expect(renderMarkdown("https://youtu.be/dQw4w9WgXcQ")).toContain('<iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"');
  const inline = renderMarkdown("Watch [this](https://youtu.be/dQw4w9WgXcQ) later.");
  expect(inline).not.toContain("<iframe");
  expect(inline).toContain('target="_blank" rel="noopener noreferrer"');
});

test("posts load newest first, drafts hidden, other files ignored", () => {
  const dir = dirWith({
    "2026-01-02-old.json": { title: "Old", date: "2026-01-02", body: "a" },
    "2026-03-04-new.json": { title: " New ", date: "2026-03-04T00:00:00Z", summary: "s", cover: "/personal/images/blog/c.webp", body: "**b**" },
    "2026-05-06-draft.json": { title: "Draft", date: "2026-05-06", draft: true, body: "" },
    ".gitkeep": "",
  });
  const posts = loadPosts(dir);
  expect(posts.map((p) => p.slug)).toEqual(["2026-03-04-new", "2026-01-02-old"]);
  expect(posts[0]).toMatchObject({ title: "New", date: "2026-03-04", summary: "s", cover: "/personal/images/blog/c.webp" });
  expect(posts[0].html).toContain("<strong>b</strong>");
  expect(posts[1].cover).toBeUndefined();
  expect(posts[0].excerpt).toBe("s");
  expect(posts[1].excerpt).toBe("a");
});

test("without a summary, the card shows the start of the text", () => {
  const [p] = loadPosts(dirWith({ "x.json": { title: "x", date: "2026-01-01", body: "## Hi\n\nTom &amp; **Jerry** <3\n\nhttps://youtu.be/dQw4w9WgXcQ" } }));
  expect(p.excerpt).toBe("Hi Tom & Jerry <3");
});

test("a post without a title or date fails the build", () => {
  expect(() => loadPosts(dirWith({ "x.json": { date: "2026-01-01" } }))).toThrow(/no title/);
  expect(() => loadPosts(dirWith({ "x.json": { title: "x" } }))).toThrow(/date/);
});

test("no blog folder means no posts", () => {
  expect(loadPosts(join(tmpdir(), "does-not-exist-blog"))).toEqual([]);
});
