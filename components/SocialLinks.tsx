"use client";

import { IconSocial } from "./Icons";
import { useSite } from "./SiteProvider";

/** LinkedIn and GitHub: round outlined icon buttons, `bare` icons, or `plain` words. */
export function SocialLinks({ plain = false, bare = false }: { plain?: boolean; bare?: boolean }) {
  const { social, ui } = useSite();
  const look = plain
    ? "flex min-h-11 items-center px-3 text-[15px] font-semibold text-muted transition-colors hover:text-ink"
    : bare
      ? "grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-tile"
      : "btn btn-quiet w-12 !px-0";
  return social.map((s) => (
    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (${ui.opensNewTab})`} title={plain ? undefined : s.label} className={look}>
      {plain ? s.label : <IconSocial name={s.icon} size={20} />}
    </a>
  ));
}
