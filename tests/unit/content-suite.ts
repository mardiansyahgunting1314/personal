import { existsSync, readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { getSite } from "@/content";
import { ORGS } from "@/content/shared";
import type { Seg, Site } from "@/content/types";

const photos: Record<string, unknown[]> = JSON.parse(readFileSync("content/photos.json", "utf8"));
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
      expect([...site.skills[0].top, ...site.skills[0].more]).toContain("Carbon MRV");
      expect(site.skills.slice(1, 6).map((s) => s.title)).toEqual(
        ["eng", "css", "ops", "field", "log"].map((k) => J[`skills.cat.${k}`]),
      );
      expect(site.skills[6].title).toBe(J["skills.languages"]);
      expect(site.skills[7].title).toBe(J["skills.chart_title"]);
    });


    test("projects keep their titles and order", () => {
      expect(site.projects.map((p) => p.slug)).toEqual([
        "akar-dmrv", "akar-eudr", "treeo-website", "workflow-automation", "ops-toolkit",
        "dbh-meter", "polybag-counter", "clino-converter", "bakul", "minimal-launcher", "nulis", "tudu", "oboy", "kertas-gunting-batu", "kalkula",
        "nandur", "audio-transkript", "cad-converter", "practice-test",
      ]);
      expect(site.projects.filter((p) => p.group === "work").every((p) => p.brief)).toBe(true);
      expect([...new Set(site.projects.map((p) => p.group))]).toEqual(["work", "android", "personal"]);
      const title = (slug: string) => site.projects.find((p) => p.slug === slug)!.title;
      expect(title("workflow-automation")).toBe(J["projects.automation.title"]);
      expect(title("treeo-website")).toBe(J["projects.1.title"]);
      expect(title("cad-converter")).toBe(J["projects.4.title"]);
      expect(title("akar-dmrv")).toBe("AKAR dMRV");
      expect(title("audio-transkript")).toBe("Audio Transkript");
      expect(title("clino-converter")).toBe("Clino-Converter");
      site.projects.forEach((p) => expect(p.gallery.length, p.slug).toBeGreaterThan(0));
    });

    test("Android apps: an APK of a GitHub release, a minimum Android version, features and both screenshots", () => {
      const apps = site.projects.filter((p) => p.group === "android" && p.slug !== "dbh-meter");
      expect(apps.length).toBeGreaterThan(0);
      for (const p of apps) {
        expect(p.cta?.href, p.slug).toMatch(/^https:\/\/github\.com\/mardiansyahgunting1314\/[\w-]+$/);
        expect(p.download?.href, p.slug).toBe(`${p.cta!.href}/releases/download/${p.download!.version}/${p.download!.href!.split("/").pop()}`);
        expect(p.download?.href, p.slug).toMatch(new RegExp(`${p.download!.version.replace(/\./g, "\\.")}\\.apk$`));
        expect(p.download?.minAndroid, p.slug).toMatch(/^\d+\.\d$/);
        expect(p.features?.length, p.slug).toBe(3);
        expect(p.why, p.slug).toBeTruthy();
        expect(existsSync(`public${p.icon!.replace("/personal", "")}`), p.slug).toBe(true);
        expect(p.gallery.slice(0, 2).map((g) => g.visual.kind), p.slug).toEqual(["phone", "tablet"]);
        for (const { visual } of p.gallery.slice(0, 2)) expect(existsSync(`public${(visual as { src: string }).src.replace(/^\/personal/, "")}`), p.slug).toBe(true);
        expect(JSON.stringify(p), p.slug).not.toMatch(/play store/i);
      }
      expect(site.projects.filter((p) => p.group !== "android").some((p) => p.download)).toBe(false);
    });

    test("DBH Meter is private: no link to its repository or APK, and a text that says how to ask for it", () => {
      const dbh = site.projects.find((p) => p.slug === "dbh-meter")!;
      expect(dbh.download).toEqual({ version: "v2.0.0", minAndroid: "7.0" });
      expect(dbh.cta).toBeUndefined();
      expect(JSON.stringify(dbh)).not.toMatch(/github|\.apk/i);
      expect(site.ui.android.askSubject).toContain("{app}");
      expect(site.ui.android.askNote).toContain("LinkedIn");
    });

    test("NANDUR links its live demo and public repository, says it is a demo, and has every screenshot", () => {
      const nandur = site.projects.find((p) => p.slug === "nandur")!;
      expect(nandur.cta?.href).toBe("https://mardiansyahgunting1314.github.io/nandur-web/");
      expect(nandur.repo).toBe("https://github.com/mardiansyahgunting1314/nandur-web");
      expect(JSON.stringify(nandur.body)).toMatch(/demo|演示/);
      expect(JSON.stringify(nandur.body)).toContain("MIT");
      for (const repo of ["nandur-web", "nandur-mobile", "nandur-api"]) expect(JSON.stringify(nandur.body)).toContain(`https://github.com/mardiansyahgunting1314/${repo}"`);
      expect(nandur.kind).toContain("Android");
      expect(nandur.apk?.href).toBe(`${nandur.repo}/releases/download/aplikasi-${nandur.apk!.version}/nandur-${nandur.apk!.version}.apk`);
      expect(nandur.cover.kind).toBe("devices");
      for (const src of [nandur.icon!, ...nandur.gallery.map((g) => (g.visual as { src: string }).src)]) expect(existsSync(`public${src.replace(/^\/personal/, "")}`), src).toBe(true);
    });

    test("AKAR dMRV shows its tablet layout, sideways and upright", () => {
      const akar = site.projects.find((p) => p.slug === "akar-dmrv")!;
      expect(akar.cover.kind).toBe("devices");
      const tablets = akar.gallery.map((g) => g.visual).flatMap((v) => (v.kind === "tablet" ? [v as { src: string; ratio?: number }] : []));
      expect(tablets.map((v) => (v.ratio ?? 1) > 1)).toEqual([true, false]);
      for (const v of tablets) expect(existsSync(`public${v.src.replace(/^\/personal/, "")}`), v.src).toBe(true);
    });

    test("every field photo has its own caption, used as alt text", () => {
      const photos = site.experience.flatMap((e) => e.photos);
      expect(photos).toHaveLength(totalPhotos);
      photos.forEach((p) => expect(p.alt, p.src).toBe(p.caption));
      expect(new Set(photos.map((p) => p.caption)).size).toBe(totalPhotos);
      expect(site.artifacts.map((a) => a.caption)).toEqual(photos.map((p) => p.caption));
    });

    test("AKAR dMRV says its source is confidential; both AKAR apps lead to TREEO's sign-up page, the website to itself", () => {
      const akar = site.projects.find((p) => p.slug === "akar-dmrv")!;
      expect(akar.body).toHaveLength(2);
      expect(akar.design?.items).toHaveLength(7);
      const cta = (slug: string) => site.projects.find((p) => p.slug === slug)!.cta;
      for (const slug of ["akar-dmrv", "akar-eudr"]) {
        expect(cta(slug)?.href).toBe("https://treeo.id/get-started/");
        expect(cta(slug)?.label).toContain("AKAR");
        expect(cta(slug)?.note).toContain("TREEO Indonesia");
      }
      expect(cta("treeo-website")).toMatchObject({ href: "https://treeo.id/" });
      expect(cta("workflow-automation")?.href).toBe("https://github.com/mardiansyahgunting1314/workflow-automation");
      expect(cta("ops-toolkit")?.href).toBe("https://github.com/mardiansyahgunting1314/office-automation-toolkit");
    });

    test("case study: four steps that link to projects, one highlighted outcome", () => {
      expect(site.caseStudy.steps).toHaveLength(4);
      const targets = site.caseStudy.steps.flatMap((s) => linkTargets(s.body));
      expect(targets.filter((s) => s.project).map((s) => s.project)).toEqual(["akar-dmrv", "polybag-counter", "clino-converter", "dbh-meter", "akar-eudr", "workflow-automation", "ops-toolkit", "audio-transkript"]);
      // the one outside link: the TREEO app on Google Play
      expect(targets.filter((s) => s.href).map((s) => s.href)).toEqual(["https://play.google.com/store/apps/details?id=org.treeo.treeo&pcampaignid=web_share"]);
      for (const s of targets.filter((x) => x.project)) {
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
