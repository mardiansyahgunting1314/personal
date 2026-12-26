"use client";

import { IconSocial } from "./Icons";
import { useSite } from "./SiteProvider";

/** LinkedIn and GitHub: round outlined icon buttons, or with `labels` buttons with icon and name. */
export function SocialLinks({ labels = false }: { labels?: boolean }) {
  const { social, ui } = useSite();
  return social.map((s) => (
    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (${ui.opensNewTab})`} title={labels ? undefined : s.label} className={`btn btn-quiet ${labels ? "" : "w-12 !px-0"}`}>
      <IconSocial name={s.icon} size={labels ? 17 : 20} />
      {labels && s.label}
    </a>
  ));
}
