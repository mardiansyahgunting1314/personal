/**
 * Visual = what fills a card / gallery tile.
 * - `kind: "image"` → a real asset (path already passed through asset()).
 * - `kind: "screen"` → a real phone screenshot, framed like the drawn phone.
 * - any other kind → a built-in generative mockup (components/visuals/Visual.tsx).
 */
export type Visual =
  | { kind: "image"; src: string; alt: string; fit?: "cover" | "contain" }
  /** A real phone screenshot inside the same phone frame as the drawn mockups. */
  | { kind: "screen"; src: string; alt: string }
  | { kind: "phone" | "browser" | "darkapp" | "pipeline" | "transcript" | "flow" | "notebook" | "map" | "clinometer" | "heightapp" | "gpswalk" | "toolkit" | "toolrun" | "examquiz" | "examcourse" | "examcourses" | "dmrv" | "plotmap"; tone?: string; label?: string };
