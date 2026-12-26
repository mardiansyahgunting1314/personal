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
