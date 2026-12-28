"use client";

import type { Project } from "@/content/types";
import { IconDownload, IconExternal, IconSocial } from "./Icons";
import { useSite } from "./SiteProvider";

/** An app's launcher icon, beside its name. */
export function AppIcon({ project: p, className }: { project: Project; className: string }) {
  if (!p.icon) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={p.icon} alt="" width={72} height={72} loading="lazy" className={`shrink-0 rounded-[23%] ${className}`} />;
}

/** A work project's public page, in a new tab, with a line on where it leads. */
export function SiteLink({ project: p, className = "" }: { project: Project; className?: string }) {
  const { ui } = useSite();
  if (!p.cta || p.download) return null;
  return (
    <a href={p.cta.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.cta.label}: ${p.title} (${ui.opensNewTab})`} className={`btn btn-sm btn-primary ${className}`}>
      {p.cta.label}
      <IconExternal size={16} />
    </a>
  );
}

/** The source of a project whose main button leads to its website. */
export function RepoLink({ project: p }: { project: Project }) {
  const { ui } = useSite();
  if (!p.repo) return null;
  return (
    <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`GitHub: ${p.title} (${ui.opensNewTab})`} className="btn btn-sm btn-quiet">
      <IconSocial name="github" size={16} />
      GitHub
    </a>
  );
}

/** The Android app of a web project, beside its website button. */
export function ApkLink({ project: p }: { project: Project }) {
  const { ui } = useSite();
  if (!p.apk) return null;
  return (
    <a href={p.apk.href} aria-label={`${ui.android.download}: ${p.title} ${p.apk.version}`} className="btn btn-sm btn-quiet">
      <IconDownload size={16} />
      {ui.android.download}
    </a>
  );
}

/** "Download APK" (the release file itself) and "GitHub" (the repository) of an Android app; `compact`: a phone shows just "APK", so the name beside it has room, and GitHub waits in the sheet up to an upright tablet. */
export function AppLinks({ project: p, compact = false, className = "" }: { project: Project; compact?: boolean; className?: string }) {
  const { ui } = useSite();
  if (!p.download) return null;
  if (!p.download.href) return <AskLinks project={p} compact={compact} className={className} />;
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <a href={p.download.href} draggable={false} aria-label={`${ui.android.download}: ${p.title} ${p.download.version}`} className="btn btn-sm btn-primary">
        <IconDownload size={16} />
        {compact ? (
          <span>
            <span className="max-sm:hidden">{ui.android.download.replace("APK", "")}</span>APK
          </span>
        ) : (
          ui.android.download
        )}
      </a>
      {p.cta && (
        <a href={p.cta.href} target="_blank" rel="noopener noreferrer" draggable={false} aria-label={`GitHub: ${p.title} (${ui.opensNewTab})`} className={`btn btn-sm btn-quiet ${compact ? "max-[1023px]:hidden" : ""}`}>
          <IconSocial name="github" size={16} />
          GitHub
        </a>
      )}
    </div>
  );
}

/** A private app has nothing to download: an email to me with the app as its subject, or LinkedIn. */
function AskLinks({ project: p, compact, className }: { project: Project; compact: boolean; className: string }) {
  const { ui, contact, social } = useSite();
  const linkedin = social.find((s) => s.icon === "linkedin");
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <a href={`mailto:${contact.email}?subject=${encodeURIComponent(ui.android.askSubject.replace("{app}", p.title))}`} draggable={false} aria-label={`${ui.android.ask}: ${p.title}`} className="btn btn-sm btn-primary">
        {ui.android.ask}
      </a>
      {linkedin && (
        <a href={linkedin.href} target="_blank" rel="noopener noreferrer" draggable={false} aria-label={`${linkedin.label}: ${p.title} (${ui.opensNewTab})`} className={`btn btn-sm btn-quiet ${compact ? "max-[1023px]:hidden" : ""}`}>
          <IconSocial name="linkedin" size={16} />
          {linkedin.label}
        </a>
      )}
    </div>
  );
}
