"use client";

import type { Project } from "@/content/types";
import { IconDownload, IconSocial } from "./Icons";
import { useSite } from "./SiteProvider";

/** "Download APK" (the release file itself) and "GitHub" (the repository) of an Android app; `compact` keeps only the GitHub icon on phones. */
export function AppLinks({ project: p, compact = false, className = "" }: { project: Project; compact?: boolean; className?: string }) {
  const { ui } = useSite();
  if (!p.download) return null;
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <a href={p.download.href} draggable={false} aria-label={`${ui.android.download}: ${p.title} ${p.download.version}`} className="btn btn-sm btn-primary">
        <IconDownload size={16} />
        {ui.android.download}
      </a>
      {p.cta && (
        <a href={p.cta.href} target="_blank" rel="noopener noreferrer" draggable={false} aria-label={`GitHub: ${p.title} (${ui.opensNewTab})`} className="btn btn-sm btn-quiet">
          <IconSocial name="github" size={16} />
          <span className={compact ? "max-sm:hidden" : ""}>GitHub</span>
        </a>
      )}
    </div>
  );
}
