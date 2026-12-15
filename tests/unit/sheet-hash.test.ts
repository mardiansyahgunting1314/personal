import { expect, test } from "vitest";
import { getSite } from "@/content";
import { hashFor, parseHash } from "@/lib/sheet";

const site = getSite("en");

test("project, experience and contact hashes round-trip", () => {
  expect(parseHash("#/work/audio-transkript", site)).toEqual({ type: "project", slug: "audio-transkript" });
  expect(parseHash("#/experience/operations-manager", site)).toEqual({ type: "experience", slug: "operations-manager" });
  expect(parseHash("#/contact", site)).toEqual({ type: "contact" });
  expect(hashFor({ type: "project", slug: "cad-converter" })).toBe("#/work/cad-converter");
  expect(hashFor({ type: "experience", slug: "intern-bps" })).toBe("#/experience/intern-bps");
  expect(hashFor({ type: "contact" })).toBe("#/contact");
  expect(hashFor({ type: "post", slug: "2026-12-15-hello" })).toBe("#/blog/2026-12-15-hello");
});

test("a post hash opens only a post that exists", () => {
  const withPost = { ...site, posts: [{ slug: "2026-12-15-hello", title: "Hello", date: "2026-12-15", summary: "", excerpt: "", html: "" }] };
  expect(parseHash("#/blog/2026-12-15-hello", withPost)).toEqual({ type: "post", slug: "2026-12-15-hello" });
  expect(parseHash("#/blog/nope", withPost)).toBeNull();
});

test("unknown slugs, board links and empty hashes open nothing", () => {
  expect(parseHash("#/work/nope", site)).toBeNull();
  expect(parseHash("#/experience/nope", site)).toBeNull();
  expect(parseHash("#board=abc", site)).toBeNull();
  expect(parseHash("", site)).toBeNull();
});
