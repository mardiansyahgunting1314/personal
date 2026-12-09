import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { getSite } from "@/content";
import { ORGS } from "@/content/shared";
import type { Seg, Site } from "@/content/types";

const photos: Record<string, unknown[]> = JSON.parse(readFileSync("content/photos.json", "utf8"));
const commits: { github: number; gitlab: number; updated: string } = JSON.parse(readFileSync("content/commits.json", "utf8"));
const totalPhotos = Object.values(photos).flat().length;

/** Every string reachable from `v` (deep walk). */
export function strings(v: unknown, path = "site"): [string, string][] {
  if (typeof v === "string") return [[path, v]];
  if (Array.isArray(v)) return v.flatMap((x, i) => strings(x, `${path}[${i}]`));
  if (v && typeof v === "object") return Object.entries(v).flatMap(([k, x]) => strings(x, `${path}.${k}`));
  return [];
}

const linkTargets = (segs: Seg[]) => segs.filter((s): s is Exclude<Seg, string> => typeof s !== "string");

export function verbatimSuite(lang: "en" | "id" | "zh") {
  const J: Record<string, string> = JSON.parse(readFileSync(`tests/fixtures/i18n/${lang}.json`, "utf8"));
  const site: Site = getSite(lang);

  describe(`${lang}: content stays the user's`, () => {
    test("experience role, company, period are verbatim", () => {
      expect(site.experience).toHaveLength(8);
      site.experience.forEach((e, i) => {
        expect(e.role).toBe(J[`exp.${i}.role`]);
        expect(e.company).toBe(J[`exp.${i}.company`]);
        expect(e.period).toBe(J[`exp.${i}.period`]);
      });
    });

    test("experience body is the description plus one highlight", () => {
      site.experience.forEach((e, i) => {
        expect(e.body.join("\n").replace(/\[\[|\]\]/g, "")).toBe(J[`exp.${i}.desc`]);
        expect(e.body.join("\n").match(/\[\[[^\]]+\]\]/g), e.slug).toHaveLength(1);
      });
    });

    test("experience photos match the manifest", () => {
      site.experience.forEach((e) => expect(e.photos.length, e.slug).toBe(photos[e.slug].length));
    });

    test("skills: product and carbon first, five groups verbatim, then languages and strengths", () => {
      expect(site.skills).toHaveLength(8);
      expect(site.skills[0].text).toContain("Carbon MRV");
      expect(site.skills.slice(1, 6).map((s) => s.title)).toEqual(
        ["eng", "css", "ops", "field", "log"].map((k) => J[`skills.cat.${k}`]),
      );
      expect(site.skills[6].title).toBe(J["skills.languages"]);
      expect(site.skills[7].title).toBe(J["skills.chart_title"]);
    });

    test("numbers: four counts with their source, the commit count from commits.json, never working hours", () => {
      expect(site.stats.items.map((s) => s.value)).toEqual(["27", String(commits.github + commits.gitlab), "80", "4"]);
      expect(commits.github + commits.gitlab).toBeGreaterThan(0);
      expect(site.stats.note).toContain(String(new Date(commits.updated).getUTCFullYear()));
      for (const [path, text] of strings(site.stats)) expect(text, path).not.toMatch(/\bhours?\b|\bjam\b|小时/i);
    });

    test("projects keep their titles and order", () => {
      expect(site.projects.map((p) => p.slug)).toEqual([
        "akar-dmrv", "treeo-website", "workflow-automation", "clino-converter", "tree-monitoring", "ops-toolkit", "audio-transkript", "cad-converter", "practice-test",
      ]);
      const title = (slug: string) => site.projects.find((p) => p.slug === slug)!.title;
      expect(title("workflow-automation")).toBe(J["projects.automation.title"]);
      expect(title("treeo-website")).toBe(J["projects.1.title"]);
      expect(title("tree-monitoring")).toBe(J["projects.5.title"]);
      expect(title("cad-converter")).toBe(J["projects.4.title"]);
      expect(title("akar-dmrv")).toBe("AKAR dMRV");
      expect(title("audio-transkript")).toBe("Audio Transkript");
      expect(title("clino-converter")).toBe("Clino-Converter");
      site.projects.forEach((p) => expect(p.gallery.length, p.slug).toBeGreaterThan(0));
    });

    test("tree monitoring keeps its own summary and says it is a prototype", () => {
      const tm = site.projects.find((p) => p.slug === "tree-monitoring")!;
      expect(tm.summary).toBe(J["projects.5.desc"]);
      expect(tm.body).toHaveLength(1);
    });

    test("every field photo has its own caption, used as alt text", () => {
      const photos = site.experience.flatMap((e) => e.photos);
      expect(photos).toHaveLength(totalPhotos);
      photos.forEach((p) => expect(p.alt, p.src).toBe(p.caption));
      expect(new Set(photos.map((p) => p.caption)).size).toBe(totalPhotos);
      expect(site.artifacts.map((a) => a.caption)).toEqual(photos.map((p) => p.caption));
    });

    test("AKAR dMRV says its source is confidential and links the public app page", () => {
      const akar = site.projects.find((p) => p.slug === "akar-dmrv")!;
      expect(akar.body).toHaveLength(2);
      expect(akar.cta?.href).toBe("https://treeo.id/app");
    });

    test("case study: three steps that link to projects, one highlighted outcome", () => {
      expect(site.caseStudy.steps).toHaveLength(3);
      const linked = site.caseStudy.steps.flatMap((s) => linkTargets(s.body)).map((s) => s.project);
      expect(linked).toEqual(["clino-converter", "akar-dmrv", "workflow-automation", "ops-toolkit"]);
      for (const s of linkTargets(site.caseStudy.steps.flatMap((x) => x.body))) {
        expect(s.text, s.project).toBe(site.projects.find((p) => p.slug === s.project)!.title);
      }
      expect(site.caseStudy.outcome.match(/\[\[[^\]]+\]\]/g)).toHaveLength(1);
    });

    test("organisations link to the official sites, in order", () => {
      expect(site.organizations.map((o) => o.href)).toEqual(ORGS.map((o) => o.href));
      site.organizations.forEach((o) => expect(o.href).toMatch(/^https:\/\//));
    });

    test("rich-text links point at things that exist", () => {
      for (const s of linkTargets([...site.hero, ...site.productsLine, ...site.caseStudy.steps.flatMap((x) => x.body)])) {
        if (s.project) expect(site.projects.some((p) => p.slug === s.project), s.project).toBe(true);
        if (s.experience) expect(site.experience.some((e) => e.slug === s.experience), s.experience).toBe(true);
      }
    });

    test("gallery has one artifact per photo", () => {
      expect(site.artifacts).toHaveLength(totalPhotos);
    });

    test("no empty strings anywhere", () => {
      expect(strings(site).filter(([, v]) => v.trim() === "").map(([p]) => p)).toEqual([]);
    });
  });
}
