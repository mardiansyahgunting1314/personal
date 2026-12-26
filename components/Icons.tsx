import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size = 16, rest: SVGProps<SVGSVGElement>) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...rest,
});

export const IconClose = ({ size, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" />
  </svg>
);
export const IconChevron = ({ size, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />
  </svg>
);
export const IconCheck = ({ size, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="m5.5 12.5 4.2 4.2 8.8-9.2" />
  </svg>
);
export const IconMail = ({ size, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M4 6h16v12.5H4zM4.5 6.8 12 13l7.5-6.2" />
  </svg>
);
export const IconMenu = ({ size, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const IconArrow = ({ size, dir = "right", ...p }: P & { dir?: "left" | "right" }) => (
  <svg {...base(size, p)} style={{ transform: dir === "left" ? "scaleX(-1)" : undefined }}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const GLYPHS = {
  layers: "m12 4 8.5 4.5L12 13 3.5 8.5zM4 12.6l8 4.2 8-4.2M4 16.4l8 4.1 8-4.1",
  people: "M9 11.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4M3.2 19c.4-3.2 2.8-5 5.8-5s5.4 1.8 5.8 5M15.6 5.1a3.1 3.1 0 0 1 0 5.8M17.2 14.3c2 .6 3.3 2.2 3.6 4.7",
  shield: "M12 3.6 5 6.2v5.3c0 4.3 2.9 7.3 7 8.9 4.1-1.6 7-4.6 7-8.9V6.2zM8.9 11.9l2.2 2.2 4-4.2",
  leaf: "M5 19c0-8.5 4.5-13.5 14.5-14 .4 9-3.5 14-10 14-1.6 0-3-.5-4-1.5M5 20c1.5-4.5 4.5-7.8 9-9.5",
  code: "m8.5 7.5-5 4.5 5 4.5M15.5 7.5l5 4.5-5 4.5M13.4 5.5l-2.8 13",
  chat: "M4 5.5h16v11h-8.5L7 20v-3.5H4zM8 9.5h8M8 12.7h5",
  board: "M5 5.5h14v15H5zM9 3.8h6v3.4H9zM8.5 13.5l2.2 2.2 4.6-4.7",
  pin: "M12 20.5s6.5-5.3 6.5-10.5a6.5 6.5 0 0 0-13 0c0 5.2 6.5 10.5 6.5 10.5M12 12.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6",
  box: "m12 3.5 7.5 4v9l-7.5 4-7.5-4v-9zM4.5 7.5l7.5 4 7.5-4M12 11.5v9M8.2 5.5l7.5 4",
  globe: "M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17M3.5 12h17M12 3.5c-5 5-5 12 0 17 5-5 5-12 0-17",
  apps: "M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z",
  work: "M4 8h16v11.5H4zM9 8V5h6v3M4 13h16",
  post: "M6 4h12v16H6zM9 8.5h6M9 12h6M9 15.5h3.5",
  star: "m12 4 2.5 5.2 5.7.8-4.1 4 1 5.7L12 17l-5.1 2.7 1-5.7-4.1-4 5.7-.8z",
};
export type Glyph = keyof typeof GLYPHS;
/** Topic icons of the Now and Skills cards and the phone's bar. */
export const IconGlyph = ({ name, size = 22, ...p }: P & { name: Glyph }) => (
  <svg {...base(size, p)}>
    <path d={GLYPHS[name]} />
  </svg>
);
/* social — simple generic glyphs */
export const IconDownload = ({ size, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M12 4.5v10M7.8 10.6 12 14.8l4.2-4.2M5 19h14" />
  </svg>
);
export const IconExternal = ({ size, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M8 16 16.5 7.5M9.5 7H17v7.5" />
  </svg>
);
export const IconSocial = ({ name, size = 16 }: { name: "linkedin" | "github"; size?: number }) => {
  const p = base(size, {});
  if (name === "linkedin")
    return (
      <svg {...p}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
        <path d="M8 10.5V16M8 7.8v.01M11.5 16v-5.5M11.5 13a2.5 2.5 0 0 1 5 0v3" />
      </svg>
    );
  return (
    <svg {...p}>
      <path d="M9.5 19.5c-4 1.2-4-2-5.6-2.4M15 21.5v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.6 3.1 5.6 3.4 5.6 3.4a4.3 4.3 0 0 0-.1 3.2 4.6 4.6 0 0 0-1.3 3.2c0 4.6 2.8 5.7 5.6 6a3 3 0 0 0-.8 2.3v3.4" />
    </svg>
  );
};
export const IconPin = ({ size, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.4" />
  </svg>
);
export const IconFit = ({ size, ...p }: P) => (
  <svg {...base(size, p)}>
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </svg>
);
