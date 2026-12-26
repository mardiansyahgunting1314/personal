"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LANG_NAME, LANGS } from "@/lib/lang";
import { IconCheck, IconChevron, IconDownload } from "./Icons";
import { Flag } from "./Flag";
import { useSite } from "./SiteProvider";

/**
 * "Download CV" disclosure: one CV per language, each opening in a new tab; the page's own language
 * is marked. Escape closes it.
 * By default the list floats, upwards where there is no room below, and also closes on an outside
 * click, focus leaving it, or picking a CV. `plain` does the same from a text link among the footer's.
 * `inline` (the phone menu's grid) opens the list in place, as a full row under the buttons. It closes
 * only on its button: closing on a tap elsewhere would move the button being tapped.
 */
export function CvMenu({ variant = "button", className = "" }: { variant?: "button" | "plain" | "inline"; className?: string }) {
  const { lang, contact, ui } = useSite();
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const listId = useId();
  const plain = variant === "plain";
  const inline = variant === "inline";

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!inline && !root.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      button.current?.focus();
    };
    const menu = root.current?.closest("details"); // closed with its list open, it starts closed next time
    if (inline) list.current?.scrollIntoView({ block: "nearest" });
    menu?.addEventListener("toggle", close);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      menu?.removeEventListener("toggle", close);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, inline]);

  const [, label, format] = ui.downloadCv.match(/^(.*?)(\s*[(（].*)?$/)!; // "Download CV" + " (PDF)"
  return (
    <div
      ref={root}
      className={`${inline ? "contents" : "relative inline-flex"} ${className}`}
      onBlur={(e) => {
        if (!inline && !root.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-label={ui.downloadCv}
        aria-expanded={open}
        aria-controls={listId}
        onClick={(e) => {
          setUp(innerHeight - e.currentTarget.getBoundingClientRect().bottom < 170);
          setOpen((o) => !o);
        }}
        className={plain ? "footer-link" : "btn btn-quiet w-full max-sm:!px-2"}
      >
        <IconDownload size={16} className={`shrink-0 ${plain ? "" : "max-[379px]:hidden"}`} />
        <span>
          {label}
          {/* two buttons share a phone's width */}
          <span className={plain ? "" : "max-sm:hidden"}>{format}</span>
        </span>
        <IconChevron size={14} className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <ul
        ref={list}
        id={listId}
        hidden={!open}
        className={
          inline
            ? "menu-box col-span-2"
            : `absolute z-10 min-w-full rounded-[14px] bg-bg p-1.5 text-left text-[16px] shadow-[var(--shadow-float)] ${plain ? "right-0" : "left-0 max-sm:left-auto max-sm:right-0"} ${up ? "bottom-full mb-2" : "top-full mt-2"}`
        }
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
              className={`lang-row whitespace-nowrap ${l === lang ? "is-own" : ""}`}
            >
              <Flag lang={l} />
              {LANG_NAME[l]}
              {l === lang && <IconCheck size={16} className="ml-auto" />}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
