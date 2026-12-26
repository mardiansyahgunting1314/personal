import localFont from "next/font/local";

/**
 * The two fonts at the top of the page. next/font preloads them and sizes the fallback to match,
 * so text does not jump when they arrive. Chinese uses the system's fonts (--font-sans in globals.css).
 */
const plusJakartaSans = localFont({
  src: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
});
const kalam = localFont({
  src: "../node_modules/@fontsource/kalam/files/kalam-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-kalam",
});

export const fontVariables = `${plusJakartaSans.variable} ${kalam.variable}`;
