"use client";

import { hrefFor, LANG_LABEL, LANG_NAME, LANGS } from "@/lib/lang";
import { Flag } from "./Flag";
import { useSite } from "./SiteProvider";

/** Names in the menu, short enough for three across a phone. */
const SHORT = { en: "English", id: "Indonesia", zh: "中文" } as const;

/**
 * Three languages, flag and text: codes in the bar, names (`menu`) in the phone menu. Remembers the
 * choice, so the English URL redirects next time, and stays at the `section` being read.
 */
export function LangSwitch({ menu = false, section = "", className = "" }: { menu?: boolean; section?: string; className?: string }) {
  const { lang, ui } = useSite();
  return (
    <nav aria-label={ui.language} className={`${menu ? "grid grid-cols-3 gap-2" : "flex items-center"} whitespace-nowrap text-[15px] text-muted ${className}`}>
      {LANGS.map((l) => (
        <a
          key={l}
          href={hrefFor(l) + (section ? `#${section}` : "")}
          lang={l}
          aria-label={menu ? LANG_NAME[l] : `${LANG_LABEL[l]}, ${LANG_NAME[l]}`}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => {
            try {
              localStorage.setItem("lang", l);
            } catch {}
          }}
          className={`lang-link ${menu ? "is-menu" : ""}`}
        >
          <Flag lang={l} />
          {menu ? SHORT[l] : LANG_LABEL[l]}
        </a>
      ))}
    </nav>
  );
}
