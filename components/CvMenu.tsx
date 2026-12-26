"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LANG_NAME, LANGS } from "@/lib/lang";
import { IconChevron } from "./Icons";
import { useSite } from "./SiteProvider";

/**
 * "Download CV" disclosure: one CV per language, each opening in a new tab.
 * The page's own language is drawn in ink. Closes on Escape, an outside click,
 * focus leaving the menu, or picking a CV.
 */
export function CvMenu() {
  const { lang, contact, ui } = useSite();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative inline-flex"
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex min-h-11 items-center gap-1 transition-colors hover:text-ink ${open ? "text-ink" : ""}`}
      >
        {ui.downloadCv}
        <IconChevron size={14} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <ul
        id={listId}
        hidden={!open}
        className="absolute left-1/2 top-full z-10 mt-2 min-w-[11rem] -translate-x-1/2 rounded-lg border border-line bg-tile py-1.5 text-left shadow-[var(--shadow-float)]"
      >
        {LANGS.map((l) => (
          <li key={l}>
            <a
              href={contact.cv[l]}
              target="_blank"
              rel="noopener noreferrer"
              lang={l}
              aria-label={`${LANG_NAME[l]} (${ui.opensNewTab})`}
              onClick={() => setOpen(false)}
              className={`block whitespace-nowrap px-4 py-2.5 transition-colors hover:bg-tile hover:text-ink ${l === lang ? "text-ink" : ""}`}
            >
              {LANG_NAME[l]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
