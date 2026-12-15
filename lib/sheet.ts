import type { Site } from "@/content/types";

/** What a detail sheet shows; each one is deep-linkable through the URL hash. */
export type SheetTarget = { type: "project" | "experience" | "post"; slug: string } | { type: "contact" };

const SEGMENT = { project: "work", experience: "experience", post: "blog" } as const;

export function hashFor(t: SheetTarget): string {
  if (t.type === "contact") return "#/contact";
  return `#/${SEGMENT[t.type]}/${t.slug}`;
}

export function parseHash(hash: string, site: Site): SheetTarget | null {
  if (hash === "#/contact") return { type: "contact" };
  const m = hash.match(/^#\/(work|experience|blog)\/([\w-]+)$/);
  if (!m) return null;
  const slug = m[2];
  const type = m[1] === "work" ? "project" : m[1] === "blog" ? "post" : "experience";
  return listFor(type, site).some((x) => x.slug === slug) ? { type, slug } : null;
}

/** The items a sheet type steps through, in page order. */
export function listFor(type: "project" | "experience" | "post", site: Site): { slug: string }[] {
  return type === "project" ? site.projects : type === "post" ? site.posts : site.experience;
}
