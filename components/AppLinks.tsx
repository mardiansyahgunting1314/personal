"use client";

import type { Project } from "@/content/types";
import { IconDownload, IconSocial } from "./Icons";
import { useSite } from "./SiteProvider";

/** "Download APK" (the release file itself) and "GitHub" (the repository) of an Android app. */
export function AppLinks({ project: p, className = "" }: { project: Project; className?: string }) {
  const { ui } = useSite();
  if (!p.download) return null;
  const pill = "flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[16px] transition-transform duration-300 hover:scale-[1.04]";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a href={p.download.href} draggable={false} aria-label={`${ui.android.download}: ${p.title} ${p.download.version}`} className={`${pill} bg-[#181818] text-white`}>
        <IconDownload size={16} />
        {ui.android.download}
      </a>
      {p.cta && (
        <a href={p.cta.href} target="_blank" rel="noopener noreferrer" draggable={false} aria-label={`GitHub: ${p.title} (${ui.opensNewTab})`} className={`${pill} bg-white text-[#181818] shadow-[0_0_0_1px_rgb(0_0_0/0.14)]`}>
          <IconSocial name="github" size={16} />
          GitHub
        </a>
      )}
    </div>
  );
}
