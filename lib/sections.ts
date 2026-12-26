import type { Site } from "@/content/types";

/** The page's sections in order, for the menus at the top and bottom. */
export function sectionLinks({ posts, ui: { sections: s } }: Site): { id: string; label: string }[] {
  return [
    { id: "case-study", label: s.caseStudy },
    { id: "projects", label: s.projects },
    { id: "experience", label: s.experience },
    { id: "skills", label: s.skills },
    { id: "map", label: s.map },
    ...(posts.length ? [{ id: "blog", label: s.blog }] : []),
    { id: "gallery", label: s.gallery },
  ];
}
