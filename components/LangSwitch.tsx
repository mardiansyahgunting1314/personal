"use client";

import { useEffect, useRef } from "react";
import { hrefFor, LANG_NAME, LANGS } from "@/lib/lang";
import { Flag } from "./Flag";
import { IconCheck, IconChevron } from "./Icons";
import { useSite } from "./SiteProvider";

/** Short enough for three across a phone, and for the bar. */
const SHORT = { en: "English", id: "Indonesia", zh: "中文" } as const;

/**
 * Three links, flag and name. A choice is remembered, so the English URL redirects next time, and
 * stays at the `section` being read.
 */
export function LangSwitch({ section = "", list = false, className = "" }: { section?: string; /** One below the other, the current one ticked. */ list?: boolean; className?: string }) {
  const { lang, ui } = useSite();
  return (
    <nav aria-label={ui.language} className={`${list ? "" : "menu-box grid grid-cols-3 gap-1"} whitespace-nowrap text-[15px] ${className}`}>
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
          className={list ? "lang-row" : "lang-link"}
        >
          <Flag lang={l} />
          {SHORT[l]}
          {list && l === lang && <IconCheck size={16} className="ml-auto" />}
        </a>
      ))}
    </nav>
  );
}

/** The laptop bar's language button: the current language; a click opens the list. A <details>, so it works without JavaScript. */
export function LangMenu({ section, className = "" }: { section?: string; className?: string }) {
  const { lang, ui } = useSite();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const onDown = (e: PointerEvent) => !el.contains(e.target as Node) && (el.open = false);
    const onFocusOut = (e: FocusEvent) => e.relatedTarget && !el.contains(e.relatedTarget as Node) && (el.open = false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !el.open) return;
      el.open = false;
      el.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    el.addEventListener("focusout", onFocusOut);
    el.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      el.removeEventListener("focusout", onFocusOut);
      el.removeEventListener("keydown", onKey);
    };
  }, []);
  return (
    <details ref={ref} className={`lang-menu ${className}`}>
      <summary className="btn btn-sm btn-quiet">
        <Flag lang={lang} />
        <span className="sr-only">{ui.language}: </span>
        {SHORT[lang]}
        <IconChevron size={15} className="lang-chevron" />
      </summary>
      <LangSwitch list section={section} className="lang-panel" />
    </details>
  );
}
