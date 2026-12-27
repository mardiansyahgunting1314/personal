/**
 * Visual = what fills a card / gallery tile.
 * - `kind: "image"` → a real asset (path already passed through asset()).
 * - `kind: "phone"` / `"tablet"` → a real, full screenshot (its own status bar included) in a plain, unbranded frame.
 * - `kind: "devices"` → both of those together: the tablet with the phone in front.
 * - `kind: "android"` → a real phone screenshot (no status bar) in an Android phone frame with a drawn status bar.
 * - `kind: "ipad"` → a real landscape web screenshot in an iPad frame.
 * - `kind: "laptop"` → a real app screenshot (16:10) in a window on a drawn macOS desktop, inside a MacBook.
 * - any other kind → a built-in generative mockup (components/visuals/Visual.tsx).
 */
export type Visual =
  | { kind: "image"; src: string; srcSet?: string; sizes?: string; alt: string; fit?: "cover" | "contain" }
  /** `ratio` is the screenshot's width / height; phones default to 9:20 and tablets to 16:10. */
  | { kind: "phone" | "tablet"; src: string; alt: string; ratio?: number }
  | { kind: "devices"; phone: string; tablet: string; alt: string; phoneRatio?: number; tabletRatio?: number; /** The phone screenshot is cropped below its status bar: leave room for one in this colour. */ phoneBar?: string }
  /** A real phone screenshot cropped below its status bar; `bar` is the status bar colour (the app's top colour), `light` draws white icons on it. */
  | { kind: "android"; src: string; alt: string; bar?: string; light?: boolean }
  /** A real landscape screenshot (1180×820) in an iPad frame. */
  | { kind: "ipad"; src: string; alt: string }
  /** A real app screenshot (16:10) as a window on a drawn desktop (menu bar, dock) inside a MacBook; `app` names the window and its dock icon. */
  | { kind: "laptop"; src: string; alt: string; app: { name: string; title: string; icon: string } }
  | { kind: "darkapp" | "pipeline" | "transcript" | "flow" | "notebook" | "map" | "clinometer" | "toolkit" | "toolrun" | "examquiz" | "examcourse" | "examcourses"; label?: string };
