/**
 * Language-free data shared by content/{en,id,zh}.ts: links, logos, slugs,
 * tags, photos — plus small builders that join it with translated text.
 */
import { asset } from "@/lib/asset";
import photoManifest from "./photos.json";
import { PHOTO_PLACES, type PlaceKey } from "./places";
import type { Artifact, DesignRationale, Experience, Lang, Organization, Photo, Project, Seg, SkillRow } from "./types";
import type { Visual } from "./visual";

export const ORGS = [
  { slug: "treeo-indonesia", href: "https://treeo.id/", logo: "treeo.svg" },
  { slug: "fairventures-digital", href: "https://treeo.one/", logo: "fairventures-digital.png" },
  { slug: "fairventures-worldwide", href: "https://www.fairventures.org/", logo: "fairventures-worldwide.jpg" },
  { slug: "karya-hidup-sentosa", href: "https://quick.co.id/", logo: "cv-karya-hidup-sentosa.jpg" },
  { slug: "bps", href: "https://www.bps.go.id/", logo: "bps.png" },
] as const;
type OrgSlug = (typeof ORGS)[number]["slug"];

const logo = (file: string) => asset(`/images/logos/${file}`);

export function organizations(t: Record<OrgSlug, { name: string; note: string }>): Organization[] {
  return ORGS.map((o) => ({ slug: o.slug, href: o.href, logo: logo(o.logo), ...t[o.slug] }));
}

/** Newest first; index i is `exp.i` in the old i18n files and a folder in public/images/jobs. */
const EXPERIENCE_SLUGS = [
  "customer-success-manager-2026",
  "operations-manager",
  "customer-success-engineer",
  "software-engineer",
  "hpps-coordinator-assistant",
  "general-affairs-officer",
  "demonstration-officer",
  "intern-bps",
] as const;

const EXPERIENCE_ORG: (OrgSlug | undefined)[] = [
  "treeo-indonesia",
  "fairventures-digital",
  "fairventures-digital",
  undefined, // freelance
  "fairventures-worldwide",
  "fairventures-worldwide",
  "karya-hidup-sentosa",
  "bps",
];

const manifest = photoManifest as Record<string, { src: string; w: number; h: number }[]>;

/** Photo file name without folder or extension: the key of a caption map. */
export const photoKey = (src: string) => src.slice(src.lastIndexOf("/") + 1).replace(/\.[^.]+$/, "");

/** Every job photo key — what a language's caption map must cover. */
export const PHOTO_KEYS = Object.values(manifest).flat().map((p) => photoKey(p.src));

/** Localised place names: "Kintamani" + "Bali". */
export type PlaceNames = Record<PlaceKey, { name: string; region: string }>;

function photosFor(slug: string, captions: Record<string, string>, places: PlaceNames): Photo[] {
  return (manifest[slug] ?? []).map((p) => {
    const key = photoKey(p.src);
    const caption = captions[key];
    if (!caption) throw new Error(`photosFor: no caption for ${p.src}`);
    const place = PHOTO_PLACES[key];
    if (!place) throw new Error(`photosFor: no place for ${p.src} (content/places.ts)`);
    // square thumbnails for map pins sit next to the web copies (scripts/photos.mjs)
    const thumb = asset(p.src.replace("/images/jobs-web/", "/images/jobs-thumb/"));
    // a copy at most 720 px on its long side, for phones and small slots
    const smallW = Math.round(p.w * Math.min(1, 720 / Math.max(p.w, p.h)));
    const srcSet = `${asset(p.src.replace("/images/jobs-web/", "/images/jobs-small/"))} ${smallW}w, ${asset(p.src)} ${p.w}w`;
    return { ...p, src: asset(p.src), srcSet, thumb, alt: caption, caption, place: { key: place, ...places[place] } };
  });
}

/** Wraps `phrase` (must occur in `text`) in [[ ]] for the highlight. */
export function highlight(text: string, phrase: string): string {
  if (!text.includes(phrase)) throw new Error(`highlight: "${phrase}" not found in "${text}"`);
  return text.replace(phrase, `[[${phrase}]]`);
}

export function experience(
  rows: { role: string; company: string; period: string; body: string[] }[],
  captions: Record<string, string>,
  places: PlaceNames,
  strengthLabels: Record<StrengthKey, string>,
): Experience[] {
  if (rows.length !== EXPERIENCE_SLUGS.length) throw new Error("experience: expected one row per slug");
  const stale = Object.keys(captions).filter((k) => !PHOTO_KEYS.includes(k));
  if (stale.length) throw new Error(`experience: captions for photos that do not exist: ${stale.join(", ")}`);
  const unplaced = Object.keys(PHOTO_PLACES).filter((k) => !PHOTO_KEYS.includes(k));
  if (unplaced.length) throw new Error(`experience: places for photos that do not exist: ${unplaced.join(", ")}`);
  return rows.map((r, i) => {
    const org = EXPERIENCE_ORG[i];
    const file = org ? ORGS.find((o) => o.slug === org)!.logo : "konsultan-freelance.svg";
    const slug = EXPERIENCE_SLUGS[i];
    return { slug, org, logo: logo(file), ...r, strengths: ROLE_STRENGTHS[slug].map((k) => strengthLabels[k]), photos: photosFor(slug, captions, places) };
  });
}

/** The field photo on the "Now" card. */
export function nowPhoto(exps: Experience[]): Photo {
  const p = exps[0].photos.find((x) => x.src.includes("20260324_051618365_iOS"));
  if (!p) throw new Error("nowPhoto: the photo is gone");
  return p;
}

export function toArtifacts(exps: Experience[]): Artifact[] {
  return exps.flatMap((e) =>
    e.photos.map((p) => ({ title: e.role, kind: e.company, caption: p.caption, place: p.place, thumb: p.thumb, visual: { kind: "image" as const, src: p.src, srcSet: p.srcSet, sizes: "86vw", alt: p.alt }, ratio: p.w / p.h })),
  );
}

/** Forest scientist who calibrates SAM's data. */
export const HERY_HANIPAN = "https://www.linkedin.com/in/hery-hanipan/";

const GITHUB = "https://github.com/mardiansyahgunting1314";
export const MORE_PROJECTS = `${GITHUB}?tab=repositories`;

/**
 * An Android app with a public release. To add one: put `phone.webp` and `tablet.webp` (full
 * screenshots) and `icon.svg` (the launcher icon) in public/images/projects/<slug>/, add an `androidApp({...})` line to PROJECTS and
 * its text to the three language files. For a new release, change `tag` and `apk`.
 * An app whose repository is private has no `repo` and `apk`: the page then offers to contact me.
 */
function androidApp<const S extends string>(a: {
  slug: S;
  /** The release tag, then the repository under GITHUB and the APK file name (both left out for a private app). */
  tag: string;
  repo?: string;
  apk?: string;
  minAndroid: string;
  tags: readonly string[];
  /** Width / height of the screenshots when they are not 9:20 and 16:10. */
  phoneRatio?: number;
  tabletRatio?: number;
  more?: readonly Visual[];
}) {
  const shot = (name: string) => asset(`/images/projects/${a.slug}/${name}.webp`);
  const github = a.repo && `${GITHUB}/${a.repo}`;
  return {
    slug: a.slug,
    group: "personal" as const,
    tags: a.tags,
    icon: asset(`/images/projects/${a.slug}/icon.svg`),
    cover: { kind: "devices", phone: shot("phone"), tablet: shot("tablet"), alt: "", phoneRatio: a.phoneRatio, tabletRatio: a.tabletRatio } as Visual,
    gallery: [
      { kind: "phone", src: shot("phone"), alt: "", ratio: a.phoneRatio },
      { kind: "tablet", src: shot("tablet"), alt: "", ratio: a.tabletRatio },
      ...(a.more ?? []),
    ] as readonly Visual[],
    ...(github ? { github } : {}),
    download: { ...(github && a.apk ? { href: `${github}/releases/download/${a.tag}/${a.apk}` } : {}), version: a.tag, minAndroid: a.minAndroid },
  };
}
/** Real AKAR dMRV screenshots (720×1474, status bar cropped), shown in an Android phone frame. The map ground, land photo, e-mail and tCO₂ figure are samples. */
const akarShot = (name: string, bar = "#f6fbf7", light = false) => ({ kind: "android" as const, src: asset(`/images/projects/akar-dmrv/${name}.webp`), alt: "", bar, light });
const AKAR_HOME = akarShot("home");
/** The same app on an Android tablet, from the covers of its user manual (AKAR Field 1.8.0), with sample data. */
const akarTablet = (name: string, ratio: number) => ({ kind: "tablet" as const, src: asset(`/images/projects/akar-dmrv/${name}.webp`), alt: "", ratio });
const AKAR_TABLET = akarTablet("tablet", 1248 / 780);
const AKAR_COVER = { kind: "devices" as const, phone: AKAR_HOME.src, tablet: AKAR_TABLET.src, alt: "", phoneRatio: 1280 / 2772, phoneBar: AKAR_HOME.bar };
/** Where TREEO Indonesia lets people ask for access to AKAR. */
const TREEO_START = "https://treeo.id/get-started/";
/** Real AKAR EUDR screenshots (treeo.id/app) at iPad landscape size, with sample data painted over the empty states. */
const eudrShot = (name: string) => ({ kind: "ipad" as const, src: asset(`/images/projects/akar-eudr/${name}.webp`), alt: "" });
const EUDR_PLOTS = eudrShot("plots");
/** Real treeo.id screenshots at iPad landscape size, shown in an iPad frame. */
const treeoShot = (name: string) => ({ kind: "ipad" as const, src: asset(`/images/projects/treeo-website/${name}.webp`), alt: "" });
const TREEO_HERO = treeoShot("hero");

/** Real NANDUR screens with sample data: the web demo at tablet size (1280×800) and the Flutter app on a phone (780×1688). */
const nandurTablet = (name: string) => ({ kind: "tablet" as const, src: asset(`/images/projects/nandur/${name}.webp`), alt: "" });
const NANDUR_DETAIL = nandurTablet("detail");
const nandurPhone = (name: string) => ({ kind: "android" as const, src: asset(`/images/projects/nandur/${name}.webp`), alt: "", bar: "#f4f6f3" });
const NANDUR_TREES = nandurPhone("trees");
const NANDUR_COVER = { kind: "devices" as const, phone: NANDUR_TREES.src, tablet: NANDUR_DETAIL.src, alt: "", phoneRatio: 1280 / 2772, phoneBar: NANDUR_TREES.bar };

/**
 * Screens of SAM, an internal TREEO Indonesia desktop app, shown as a window on a MacBook.
 * SAM is hidden for now: its images wait in drafts/projects/sam (outside public/, so the
 * deploy does not ship them). To show it, move them back to public/images/projects/sam
 * and drop `hidden` from its entry below.
 */
const SAM_APP = { name: "SAM", title: "SAM — Simplified Agroforestry Model", icon: asset("/images/projects/sam/icon.svg") };
const samShot = (name: string) => ({ kind: "laptop" as const, src: asset(`/images/projects/sam/${name}.webp`), alt: "", app: SAM_APP });

/** Sources for the AKAR dMRV design rationale; citations stay in English on every page. */
export const HCI_REFERENCES = [
  "Fitts, P. M. (1954). The information capacity of the human motor system in controlling the amplitude of movement. Journal of Experimental Psychology, 47(6), 381–391.",
  "Sweller, J. (1988). Cognitive load during problem solving: Effects on learning. Cognitive Science, 12(2), 257–285.",
  "Nielsen, J. (1994). Enhancing the explanatory power of usability heuristics. Proceedings of CHI ’94, 152–158.",
  "Norman, D. A. (2013). The Design of Everyday Things (revised and expanded ed.). Basic Books.",
  "Amershi, S., et al. (2019). Guidelines for Human-AI Interaction. Proceedings of CHI ’19, Paper 3.",
  "W3C. Web Content Accessibility Guidelines (WCAG) 2.2, Success Criterion 1.4.1: Use of Color.",
];

/** Work for TREEO first, then personal projects; the Projects section shows them as two groups in this order. */
const PROJECTS = [
  { slug: "akar-dmrv", group: "work", portrait: true, tags: ["Flutter", "Dart", "Local database", "GPS mapping", "Carbon dMRV", "Tree monitoring", "DBH & species detection", "EUDR", "HCI"], cover: AKAR_COVER, gallery: [AKAR_HOME, AKAR_TABLET, akarTablet("tablet-upright", 468 / 748), akarShot("map"), akarShot("record", "#717370"), akarShot("eudr"), akarShot("land-photo", "#000000", true), akarShot("dbh"), akarShot("species"), akarShot("survey"), akarShot("dashboard"), akarShot("profile")], website: TREEO_START, trial: true },
  { slug: "akar-eudr", group: "work", tags: ["Next.js", "Geospatial Automation", "EUDR"], cover: EUDR_PLOTS, gallery: [eudrShot("overview"), EUDR_PLOTS, eudrShot("plot-detail"), eudrShot("legality"), eudrShot("risk"), eudrShot("dds"), eudrShot("submitted"), eudrShot("report"), eudrShot("report-evidence"), eudrShot("report-legality")], website: TREEO_START, trial: true },
  { slug: "treeo-website", group: "work", tags: ["Next.js", "Wagtail CMS", "Animation", "Responsive Design"], cover: TREEO_HERO, gallery: [TREEO_HERO, treeoShot("nbs"), treeoShot("dmrv"), treeoShot("mapper"), treeoShot("simulator"), treeoShot("dashboard"), treeoShot("technology"), treeoShot("blog")], website: "https://treeo.id/" },
  { slug: "sam", group: "work", hidden: true, tags: ["Rust", "Tauri", "Desktop app", "Offline", "macOS · Windows · Linux"], cover: samShot("scenario"), gallery: [samShot("scenario"), samShot("results"), samShot("compare")] },
  { slug: "workflow-automation", group: "work", tags: ["Python", "pandas", "openpyxl", "python-dotenv", "schedule", "logging"], cover: { kind: "pipeline" }, gallery: [{ kind: "pipeline" }, { kind: "flow" }], github: `${GITHUB}/workflow-automation` },
  { slug: "ops-toolkit", group: "work", tags: ["Python", "pandas", "pypdf", "Selenium", "zipfile"], cover: { kind: "toolkit" }, gallery: [{ kind: "toolkit" }, { kind: "toolrun" }], github: `${GITHUB}/office-automation-toolkit` },
  // personal projects: NANDUR and the first app get large cards, then the other apps, most useful first, then the tools
  { slug: "nandur", group: "personal", icon: asset("/images/projects/nandur/icon.svg"), tags: ["Next.js", "TypeScript", "Flutter", "Fastify", "PostgreSQL", "Open source (MIT)"], cover: NANDUR_COVER, gallery: [NANDUR_DETAIL, NANDUR_TREES, nandurTablet("home"), nandurTablet("packages"), nandurPhone("tasks"), nandurPhone("report"), nandurTablet("admin"), nandurTablet("market")], website: "https://mardiansyahgunting1314.github.io/nandur-web/", github: `${GITHUB}/nandur-web`, apk: { href: `${GITHUB}/nandur-web/releases/download/aplikasi-v0.3.2/nandur-v0.3.2.apk`, version: "v0.3.2", minAndroid: "7.0" } },
  androidApp({ slug: "dbh-meter", repo: "dbh-detector", tag: "v2.0.0", apk: "DBH-Meter-v2.0.0.apk", minAndroid: "7.0", tags: ["Kotlin", "Jetpack Compose", "CameraX", "Offline"] }),
  androidApp({ slug: "polybag-counter", repo: "Counter", tag: "v2.1.0", apk: "PolybagCounter-v2.1.0.apk", minAndroid: "5.0", tags: ["Kotlin", "SQLite", "Excel export", "Material Components"] }),
  androidApp({ slug: "clino-converter", repo: "clino-converter", tag: "v1.1.0", apk: "Clino-converter-v1.1.0.apk", minAndroid: "8.0", tags: ["Kotlin", "Android", "View Binding", "Material 3"], more: [{ kind: "clinometer" }] }),
  androidApp({ slug: "bakul", repo: "Bakul", tag: "v1.3.0", apk: "Bakul-v1.3.0.apk", minAndroid: "6.0", tags: ["Kotlin", "Room", "MVVM", "Material Components"] }),
  androidApp({ slug: "minimal-launcher", repo: "minimal-launcher", tag: "v1.6.0", apk: "MinimalLauncher-v1.6.0.apk", minAndroid: "8.0", tags: ["Java", "Android SDK", "UsageStatsManager", "No ads", "No tracking"], phoneRatio: 1080 / 2340, tabletRatio: 2160 / 1600, more: [{ kind: "image", src: asset("/images/projects/minimal-launcher/sheets.webp"), alt: "" }] }),
  androidApp({ slug: "nulis", repo: "Nulis", tag: "v2.0.0", apk: "Nulis-v2.0.0.apk", minAndroid: "5.0", tags: ["Kotlin", "SQLite", "Material 3"] }),
  androidApp({ slug: "tudu", repo: "TuDu", tag: "v2.0", apk: "TuDu-v2.0.apk", minAndroid: "6.0", tags: ["Kotlin", "Room", "Material 3", "Robolectric"], phoneRatio: 822 / 1782 }),
  androidApp({ slug: "oboy", repo: "oboy", tag: "v0.1.0", apk: "oboy-v0.1.0.apk", minAndroid: "5.0", tags: ["React Native", "JavaScript", "OpenStreetMap"] }),
  androidApp({ slug: "kertas-gunting-batu", repo: "kertas-batu-gunting", tag: "v2.0.0", apk: "KertasGuntingBatu-v2.0.0.apk", minAndroid: "5.0", tags: ["Kotlin", "JUnit", "Robolectric", "Material Components"] }),
  androidApp({ slug: "kalkula", repo: "Kalkulator", tag: "v1.1.0", apk: "Kalkula-v1.1.0.apk", minAndroid: "7.0", tags: ["Kotlin", "exp4j", "Material Components"] }),
  { slug: "audio-transkript", group: "personal", tags: ["Python", "SpeechRecognition", "pydub", "python-docx"], cover: { kind: "transcript" }, gallery: [{ kind: "transcript" }, { kind: "notebook" }], github: `${GITHUB}/audio_transkript` },
  { slug: "cad-converter", group: "personal", tags: ["Python", "GDAL", "GeoPandas", "GIS"], cover: { kind: "darkapp" }, gallery: [{ kind: "darkapp" }, { kind: "map" }], github: `${GITHUB}/CAD-converter` },
  { slug: "practice-test", group: "personal", tags: ["Astro", "TypeScript", "JSON", "GitHub Actions", "GitHub Pages"], cover: { kind: "examquiz" }, gallery: [{ kind: "examquiz" }, { kind: "examcourse" }, { kind: "examcourses" }], website: "https://mardiansyahgunting1314.github.io/practice-test/", github: `${GITHUB}/practice-test` },
] as const satisfies readonly {
  slug: string; group: Project["group"]; tags: readonly string[]; cover: Visual; gallery: readonly Visual[];
  website?: string; /** The website is where to ask for access. */ trial?: boolean; github?: string; portrait?: boolean; hidden?: boolean; icon?: string; download?: Project["download"]; apk?: Project["apk"];
}[];
type ProjectSlug = (typeof PROJECTS)[number]["slug"];

/** Screenshots get their alt text from the translated title or caption. */
const withAlt = (v: Visual, alt: string): Visual => ("alt" in v ? { ...v, alt } : v);

export function projects(
  t: Record<ProjectSlug, { title: string; kind: string; summary: string; body?: (string | Seg[])[]; why?: string; features?: string[]; captions: string[]; brief?: Record<"problem" | "role" | "result", string>; design?: DesignRationale }>,
  labels: { github: string; website: string; trial: string; trialNote: string },
): Project[] {
  return PROJECTS.filter((p) => !("hidden" in p && p.hidden)).map((p) => {
    const tr = t[p.slug];
    if (tr.captions.length !== p.gallery.length) throw new Error(`projects: ${p.slug} needs ${p.gallery.length} captions`);
    const cta = "website" in p ? { label: "trial" in p ? labels.trial : labels.website, href: p.website, ...("trial" in p ? { note: labels.trialNote } : {}) } : "github" in p && p.github ? { label: labels.github, href: p.github } : undefined;
    return {
      slug: p.slug,
      title: tr.title,
      kind: tr.kind,
      ...("portrait" in p ? { portrait: p.portrait } : {}),
      ...("icon" in p ? { icon: p.icon } : {}),
      cover: withAlt(p.cover, tr.title),
      summary: tr.summary,
      body: tr.body ?? [],
      group: p.group,
      ...(tr.brief ? { brief: tr.brief } : {}),
      ...(tr.why ? { why: tr.why } : {}),
      ...(tr.features ? { features: tr.features } : {}),
      ...("download" in p ? { download: p.download } : {}),
      ...("apk" in p ? { apk: p.apk } : {}),
      ...("website" in p && "github" in p ? { repo: p.github } : {}),
      ...(tr.design ? { design: tr.design } : {}),
      tags: [...p.tags],
      cta,
      gallery: p.gallery.map((visual, i) => ({ visual: withAlt(visual, tr.captions[i]), caption: tr.captions[i] })),
    };
  });
}

const SKILL_TAGS = [
  ["Product Ownership", "Backlog Refinement & Sprint Planning", "Roadmapping", "PRD & Prototyping", "Carbon MRV", "Carbon Methodology", "Allometry & Biomass", "DBH & Plot Validation", "EUDR Readiness", "GIS & Remote Sensing"],
  ["Flutter", "Dart", "TypeScript", "Next.js", "Wagtail CMS", "Python", "Kotlin", "Java", "Rust", "Android Development", "Android Studio", "Self-hosted Nextcloud", "Debugging & Troubleshooting", "Scripting & Automation", "Data Pipeline & Processing", "Database & Data Validation"],
  ["Communication", "Client Onboarding", "Customer Relationship Management", "Field Visits & Feedback", "User Training & Documentation", "Tableau Dashboards", "Product & Process Improvement", "B2B Communication", "Technical Support"],
  ["Project Management", "Operations Management", "Partner Relationship Management", "Program Planning & Scheduling", "Stakeholder Coordination", "Data Quality & Reporting", "Time Management", "Team Leadership"],
  ["Field Research", "Data Collection & Processing", "Statistical Data Processing", "Data Management", "Agroforestry & Reforestation", "Safety Compliance", "Project Reporting"],
  ["Logistics Management", "Procurement", "Contract & Office Administration", "Asset Management", "Facility Management", "Office Operations Coordination"],
];

/** One per group above. */
const SKILL_ICONS = ["leaf", "code", "chat", "board", "pin", "box"] as const;

const STRENGTH_KEYS = ["communication", "fieldops", "datamonitoring", "training", "uiux", "opsmgmt"] as const;
export type StrengthKey = (typeof STRENGTH_KEYS)[number];

/** Strengths each role drew on; the skills row counts them across roles. */
const ROLE_STRENGTHS: Record<(typeof EXPERIENCE_SLUGS)[number], StrengthKey[]> = {
  "customer-success-manager-2026": ["communication", "training"],
  "operations-manager": ["communication", "fieldops", "datamonitoring", "uiux", "opsmgmt"],
  "customer-success-engineer": ["communication", "fieldops", "training", "uiux"],
  "software-engineer": ["communication", "uiux"],
  "hpps-coordinator-assistant": ["datamonitoring", "training", "opsmgmt"],
  "general-affairs-officer": ["communication", "opsmgmt"],
  "demonstration-officer": ["communication", "fieldops"],
  "intern-bps": ["datamonitoring"],
};
const strengthCount = (k: StrengthKey) => Object.values(ROLE_STRENGTHS).filter((r) => r.includes(k)).length;

export function skills(
  groupTitles: [string, string, string, string, string, string],
  languages: { title: string; items: string[] },
  strengths: { title: string; labels: Record<StrengthKey, string>; of: (count: number, total: number) => string },
): SkillRow[] {
  const row = (title: string, icon: SkillRow["icon"], items: readonly string[], shown: number): SkillRow => ({ title, icon, top: items.slice(0, shown), more: items.slice(shown) });
  return [
    ...groupTitles.map((title, i) => row(title, SKILL_ICONS[i], SKILL_TAGS[i], 3)),
    row(languages.title, "globe", languages.items, 3),
    row(
      strengths.title,
      "star",
      [...STRENGTH_KEYS]
        .sort((a, b) => strengthCount(b) - strengthCount(a))
        .map((k) => `${strengths.labels[k]} — ${strengths.of(strengthCount(k), EXPERIENCE_SLUGS.length)}`),
      2,
    ),
  ];
}

/** One CV per language; every page offers all three ("Download CV" in the hero and the phone menu). */
export const CV: Record<Lang, string> = {
  en: "https://drive.google.com/file/d/1HlUWfc1PNOKL3MG3rdrqmScSkFpAb0dX/view?usp=sharing",
  id: "https://drive.google.com/file/d/1alsl42xf8bdtgx1NfzMjb0Ne_HOGY8OM/view?usp=sharing",
  zh: "https://drive.google.com/file/d/1OWe1jtpL_GtDxntHKOy7X8rkOZFO9jqg/view?usp=sharing",
};

export const CONTACT = {
  email: "mardiansyahgunting1314@gmail.com",
  cv: CV,
};

export const SOCIAL = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mardiansyahgunting168/", icon: "linkedin" as const },
  { label: "GitHub", href: GITHUB, icon: "github" as const },
];
