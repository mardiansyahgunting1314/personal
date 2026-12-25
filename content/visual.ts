/**
 * Visual = what fills a card / gallery tile.
 * - `kind: "image"` → a real asset (path already passed through asset()).
 * - `kind: "screen"` → a real phone screenshot, framed like the drawn phone.
 * - `kind: "android"` → a real phone screenshot (no status bar) in an Android phone frame with a drawn status bar.
 * - `kind: "ipad"` → a real landscape web screenshot in an iPad frame.
 * - `kind: "laptop"` → a real app screenshot (16:10) in a window on a drawn macOS desktop, inside a MacBook.
 * - any other kind → a built-in generative mockup (components/visuals/Visual.tsx).
 */
export type Visual =
  | { kind: "image"; src: string; alt: string; fit?: "cover" | "contain" }
  /** A real phone screenshot inside the same phone frame as the drawn mockups. */
  | { kind: "screen"; src: string; alt: string }
  /** A real phone screenshot cropped below its status bar; `bar` is the status bar colour (the app's top colour), `light` draws white icons on it. */
  | { kind: "android"; src: string; alt: string; bar?: string; light?: boolean }
  /** A real landscape screenshot (1180×820) in an iPad frame. */
  | { kind: "ipad"; src: string; alt: string }
  /** A real app screenshot (16:10) as a window on a drawn desktop (menu bar, dock) inside a MacBook; `app` names the window and its dock icon. */
  | { kind: "laptop"; src: string; alt: string; app: { name: string; title: string; icon: string } }
  | { kind: "phone" | "browser" | "darkapp" | "pipeline" | "transcript" | "flow" | "notebook" | "map" | "clinometer" | "heightapp" | "gpswalk" | "toolkit" | "toolrun" | "examquiz" | "examcourse" | "examcourses" | "dmrv" | "plotmap"; tone?: string; label?: string };
