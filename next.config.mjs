import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

const basePath = "/personal";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  experimental: { globalNotFound: true },
};

/** `next dev` does not serve a folder's index.html; GitHub Pages does. Map /personal/admin to it in dev only. */
export default function config(phase) {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return nextConfig;
  return { ...nextConfig, rewrites: async () => [{ source: "/admin/", destination: "/admin/index.html" }] };
}
