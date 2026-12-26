"use client";

import { hrefFor, LANG_NAME, LANGS } from "@/lib/lang";
import { BarMenu } from "./BarMenu";
import { Flag } from "./Flag";
import { IconCheck, IconChevron } from "./Icons";
import { useSite } from "./SiteProvider";

/** In the bar: a code. In the menu and the lists: the name. */
const CODE = { en: "EN", id: "ID", zh: "中文" } as const;
const SHORT = { en: "English", id: "Indonesia", zh: "中文" } as const;

/** The language button. A choice is remembered, so the English URL redirects next time, and stays at the `section` being read. */
export function LangMenu({ section, inline = false, className = "" }: { section?: string; inline?: boolean; className?: string }) {
  const { lang, ui } = useSite();
  return (
    <BarMenu
      label={ui.language}
      inline={inline}
      className={`lang-menu ${className}`}
      buttonClass={inline ? "btn btn-quiet" : "nav-link"}
      button={
        <>
          <Flag lang={lang} />
          <span className="sr-only">{ui.language}: </span>
          {inline ? SHORT[lang] : CODE[lang]}
          <IconChevron size={16} className="bar-chevron" />
        </>
      }
    >
      {LANGS.map((l) => (
        <a
          key={l}
          href={hrefFor(l) + (section ? `#${section}` : "")}
          lang={l}
          aria-label={LANG_NAME[l]}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => {
            try {
              localStorage.setItem("lang", l);
            } catch {}
          }}
          className="list-row"
        >
          <Flag lang={l} />
          {SHORT[l]}
          {l === lang && <IconCheck size={16} className="ml-auto" />}
        </a>
      ))}
    </BarMenu>
  );
}
