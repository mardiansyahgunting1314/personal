"use client";

import { IconSocial } from "./Icons";
import { useSite } from "./SiteProvider";

/** LinkedIn and GitHub as icon buttons. */
export function SocialLinks() {
  const { social, ui } = useSite();
  return social.map((s) => (
    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (${ui.opensNewTab})`} title={s.label} className="grid h-12 w-12 max-[379px]:w-11 place-items-center rounded-full text-muted transition-colors hover:bg-tile hover:text-ink">
      <IconSocial name={s.icon} size={20} />
    </a>
  ));
}
