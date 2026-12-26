"use client";

import { useEffect, useRef } from "react";
import { hrefFor, LANG_NAME, LANGS } from "@/lib/lang";
import { Flag } from "./Flag";
import { IconCheck, IconChevron } from "./Icons";
import { useSite } from "./SiteProvider";

/** Short enough for the bar. */
const SHORT = { en: "English", id: "Indonesia", zh: "中文" } as const;

/**
 * The language button: flag and name of the current language; a click opens the three links. A choice is
 * remembered, so the English URL redirects next time, and stays at the `section` being read. A <details>,
 * so it works without JavaScript; Escape closes it.
 * In the laptop bar the list floats, and closes on a click or focus elsewhere. `inline` (the phone menu)
 * opens it in place and closes only on its button: closing on a tap elsewhere would move what is tapped.
 */
export function LangMenu({ section, inline = false, className = "" }: { section?: string; inline?: boolean; className?: string }) {
  const { lang, ui } = useSite();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const close = () => el.removeAttribute("open");
    const onLeave = (to: EventTarget | null) => !inline && to && !el.contains(to as Node) && close();
    const onDown = (e: PointerEvent) => onLeave(e.target);
    const onFocusOut = (e: FocusEvent) => onLeave(e.relatedTarget);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !el.open) return;
      close();
      el.querySelector("summary")?.focus();
    };
    const onToggle = () => inline && el.open && el.querySelector("nav")?.scrollIntoView({ block: "nearest" });
    const menu = el.parentElement?.closest("details"); // closed with this list open, it starts closed next time
    menu?.addEventListener("toggle", close);
    el.addEventListener("toggle", onToggle);
    el.addEventListener("focusout", onFocusOut);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      menu?.removeEventListener("toggle", close);
      el.removeEventListener("toggle", onToggle);
      el.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [inline]);
  return (
    <details ref={ref} className={`lang-menu ${inline ? "is-inline" : ""} ${className}`}>
      <summary className={`btn btn-quiet ${inline ? "" : "btn-sm"}`}>
        <Flag lang={lang} />
        <span className="sr-only">{ui.language}: </span>
        {SHORT[lang]}
        <IconChevron size={15} className="lang-chevron" />
      </summary>
      <nav aria-label={ui.language} className={`whitespace-nowrap text-[15px] ${inline ? "menu-box mt-2" : "glass-list lang-panel"}`}>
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
            className="lang-row"
          >
            <Flag lang={l} />
            {SHORT[l]}
            {l === lang && <IconCheck size={16} className="ml-auto" />}
          </a>
        ))}
      </nav>
    </details>
  );
}
