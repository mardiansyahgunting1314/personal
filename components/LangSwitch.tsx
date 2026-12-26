"use client";

import { hrefFor, LANG_LABEL, LANGS } from "@/lib/lang";
import { useSite } from "./SiteProvider";

/** EN, ID, 中文, each a 44px target — remembers the choice so the English URL redirects next time. */
export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, ui } = useSite();
  return (
    <nav aria-label={ui.language} className={`flex items-center whitespace-nowrap text-[15px] text-muted ${className}`}>
      {LANGS.map((l) => (
        <a
          key={l}
          href={hrefFor(l)}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => {
            try {
              localStorage.setItem("lang", l);
            } catch {}
          }}
          className={`grid h-11 min-w-[clamp(38px,11.2vw,44px)] min-[1100px]:min-w-9 place-items-center transition-colors hover:text-ink ${l === lang ? "font-semibold text-accent" : ""}`}
        >
          {LANG_LABEL[l]}
        </a>
      ))}
    </nav>
  );
}
