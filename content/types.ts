import type { Glyph } from "@/components/Icons";
import type { PlaceKey } from "./places";
import type { Visual } from "./visual";

export type { Visual };
export type Lang = "en" | "id" | "zh";

/** Rich text: a plain string, or an underlined link. */
export type Seg = string | { text: string; href?: string; project?: string; experience?: string };

/** Where a photo was taken: a town or regency, never an exact spot. */
export type Place = { key: PlaceKey; name: string; region: string };
/** `caption` is a one-line note on what the photo shows (lightbox, experience sheet, alt text). */
export type Photo = { src: string; srcSet: string; thumb: string; w: number; h: number; alt: string; caption: string; place: Place };
export type Organization = { slug: string; name: string; note: string; href: string; logo: string };
/** Why a product looks and behaves as it does: each decision with the principle behind it, then the sources. */
export type DesignRationale = { title: string; lead: string; items: { principle: string; text: string }[]; referencesTitle: string; references: string[] };
export type Project = {
  slug: string;
  title: string;
  kind: string;
  portrait?: boolean;
  /** Android apps: the launcher icon, square; the page rounds it. */
  icon?: string;
  cover: Visual;
  summary: string;
  /** Paragraphs; a Seg[] paragraph may carry links. */
  body: (string | Seg[])[];
  tags: string[];
  /** Its public page; `note` says where the button leads when that is not the product itself. */
  cta?: { label: string; href: string; note?: string };
  /** The GitHub repository, when `cta` leads to a website instead. */
  repo?: string;
  /** Work for an employer, a personal Android app, or another personal project: the three grids of the Projects section. */
  group: "work" | "android" | "personal";
  /** Android apps: the APK of a GitHub release and the oldest Android version it runs on. A private app has no `href`: its button writes to me instead. */
  download?: { href?: string; version: string; minAndroid: string };
  /** The Android app of a web project (NANDUR): its APK, beside the website button. */
  apk?: { href: string; version: string; minAndroid: string };
  /** Android apps: the one-line reason it exists. */
  why?: string;
  /** Android apps: two or three things the app does. */
  features?: string[];
  /** Work cards: the problem, my part and what came of it, one short line each. */
  brief?: Record<"problem" | "role" | "result", string>;
  design?: DesignRationale;
  gallery: { visual: Visual; caption: string }[];
};
/** `top` shows on the card, `more` opens on a tap. */
export type SkillRow = { title: string; icon: Glyph; top: string[]; more: string[] };
/** `org` is an Organization.slug; body paragraphs may wrap one phrase in [[double brackets]] to highlight it. */
export type Experience = { slug: string; role: string; company: string; org?: string; period: string; logo: string; body: string[]; /** Strength labels this role drew on. */ strengths: string[]; photos: Photo[] };
/** A field photo in the gallery and on the map; `thumb` is a small square for map pins. */
export type Artifact = { title: string; kind: string; caption: string; place: Place; thumb: string; visual: Visual; ratio: number };
/** Counts from the work calendar and Git history; `note` says where they come from and the period. */
/** A short field-to-report story: numbered steps whose text may link to project sheets. */
/** `glossary`: one plain line for each technical term, for readers outside the field. */
export type CaseStudy = { title: string; lead: string; steps: { title: string; body: Seg[]; lead: string; build: string }[]; outcome: string; glossary: { term: string; text: string }[] };

type UiStrings = {
  sections: Record<"now" | "projects" | "skills" | "experience" | "caseStudy" | "blog" | "map" | "gallery", string>;
  /** Photo map: `photo` / `photos` hold "{n}". */
  map: {
    hint: string;
    label: string;
    photo: string;
    photos: string;
    equator: string;
    zoomIn: string;
    zoomOut: string;
    reset: string;
    viewLarger: string;
    countries: Record<"indonesia" | "india", string>;
  };
  /** Names of the section menu and of its button on small screens. */
  nav: Record<"label" | "more" | "menu", string>;
  /** Labels of the three numbers under the hero (components/Hero.tsx). */
  facts: Record<"since" | "sessions" | "apps", string>;
  /** Case study step labels: the management side and the engineering side of each step. */
  caseStudyLabels: Record<"lead" | "build", string>;
  readMore: string;
  visitSite: string;
  opensNewTab: string;
  /** Under the experience and blog rails: tells visitors the cards scroll sideways. */
  /** Skills behind a tap; holds "{n}". */
  moreSkills: string;
  galleryHint: string;
  /** Opens the whole gallery; holds "{n}", the number of photos. */
  allPhotos: string;
  close: string;
  previous: string;
  next: string;
  downloadCv: string;
  backToTop: string;
  language: string;
  moreProjects: string;
  projectGroups: Record<Project["group"], string>;
  /** Android apps: `intro` opens their grid, the rest is for cards and sheets; `min` holds "{v}", the oldest Android version. `private`, `ask`, `askNote` and `askSubject` ("{app}") are for an app without a public download. */
  android: Record<"intro" | "why" | "devices" | "min" | "download" | "install" | "private" | "ask" | "askNote" | "askSubject", string>;
  briefLabels: Record<"problem" | "role" | "result", string>;
  glossaryTitle: string;
  /** Under the hero and in the contact block. */
  cta: Record<"caseStudy" | "email", string>;
};

/** A blog post from content/blog; `html` is rendered from its markdown at build time. */
/** `excerpt`: the summary, or else the start of the text, for the post's card. */
export type Post = { slug: string; title: string; date: string; summary: string; excerpt: string; cover?: string; html: string };

export type Site = {
  lang: Lang;
  meta: { title: string; description: string };
  name: string;
  role: string;
  status: { label: string; note: string };
  /** The hero's main sentence; [[ ]] marks the few words set in handwriting. */
  headline: string;
  hero: Seg[];
  now: { lead: string; role: string; company: string; photo: Photo; focus: { icon: Glyph; title: string; text: string }[]; about: string[] };
  organizations: Organization[];
  productsLine: Seg[];
  projects: Project[];
  moreProjectsHref: string;
  skills: SkillRow[];
  experience: Experience[];
  caseStudy: CaseStudy;
  /** The invitation after the case study. */
  contactCta: { title: string; text: string };
  artifacts: Artifact[];
  contact: { email: string; cv: Record<Lang, string> };
  social: { label: string; href: string; icon: "linkedin" | "github" }[];
  /** Blog posts in this language, newest first; untranslated fields fall back to English. */
  posts: Post[];
  /** Under the Blog heading; kept in content/blog-intro.json, one text per language. */
  blogIntro: string;
  ui: UiStrings;
};
/** What a language file writes: everything but the blog, which comes from content/blog. */
export type SiteContent = Omit<Site, "posts" | "blogIntro">;
