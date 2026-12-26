"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LANG_NAME, LANGS } from "@/lib/lang";
import { IconChevron, IconDownload } from "./Icons";
import { Flag } from "./Flag";
import { useSite } from "./SiteProvider";

/**
 * "Download CV" disclosure: one CV per language, each opening in a new tab.
 * The page's own language is drawn in ink. Closes on Escape, an outside click,
 * focus leaving the menu, or picking a CV. It opens upwards where there is no room below.
 * `plain`: a text link among the footer's, not a button shape.
 */
export function CvMenu({ plain = false, className = "" }: { plain?: boolean; className?: string }) {
  const { lang, contact, ui } = useSite();
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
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
      className={`relative inline-flex ${className}`}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={(e) => {
          setUp(innerHeight - e.currentTarget.getBoundingClientRect().bottom < 170);
          setOpen((o) => !o);
        }}
        className={plain ? "footer-link" : "btn btn-quiet w-full !px-[1.1em] max-[379px]:!px-[0.85em]"}
      >
        <IconDownload size={16} />
        {ui.downloadCv}
        <IconChevron size={14} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <ul
        id={listId}
        hidden={!open}
        className={`absolute z-10 min-w-full ${plain ? "right-0" : "left-0"} rounded-xl border border-line bg-bg py-1.5 text-left text-[16px] text-muted shadow-[var(--shadow-float)] ${up ? "bottom-full mb-2" : "top-full mt-2"}`}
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
              className={`flex items-center gap-2.5 whitespace-nowrap px-4 py-2.5 transition-colors hover:bg-tile hover:text-ink ${l === lang ? "text-ink" : ""}`}
            >
              <Flag lang={l} />
              {LANG_NAME[l]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
