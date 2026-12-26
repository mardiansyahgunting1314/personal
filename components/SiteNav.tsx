"use client";

import { useEffect, useRef, useState } from "react";
import { IconChevron, IconMenu } from "./Icons";
import { LangSwitch } from "./LangSwitch";
import { useSite } from "./SiteProvider";

/**
 * Sticky bar with the page's sections; the one being read is underlined. Below 1100px the
 * sections sit in a <details> menu (it opens without JavaScript) and the bar names the current one.
 */
export function SiteNav() {
  const { name, status, contact, posts, ui } = useSite();
  const s = ui.sections;
  const links: { id: string; label: string }[] = [
    { id: "case-study", label: s.caseStudy },
    { id: "projects", label: s.projects },
    { id: "experience", label: s.experience },
    { id: "skills", label: s.skills },
    { id: "map", label: s.map },
    ...(posts.length ? [{ id: "blog", label: s.blog }] : []),
    { id: "gallery", label: s.gallery },
  ];
  const ids = links.map((l) => l.id).join(" ");
  const [active, setActive] = useState("");
  const menu = useRef<HTMLDetailsElement>(null);

  // the section crossing a line 40% down the screen is the one being read
  useEffect(() => {
    const seen = new Set<string>();
    const order = ids.split(" ");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) seen.add(e.target.id);
          else seen.delete(e.target.id);
        }
        setActive(order.findLast((id) => seen.has(id)) ?? "");
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const id of order) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [ids]);

  useEffect(() => {
    const close = () => menu.current?.removeAttribute("open");
    const onDown = (e: PointerEvent) => !menu.current?.contains(e.target as Node) && close();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !menu.current?.open) return;
      close();
      menu.current.querySelector("summary")?.focus();
    };
    addEventListener("pointerdown", onDown);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("pointerdown", onDown);
      removeEventListener("keydown", onKey);
    };
  }, []);

  const mailto = `mailto:${contact.email}`;
  const current = links.find((l) => l.id === active)?.label;
  const item = (l: { id: string; label: string }) => ({ href: `#${l.id}`, "aria-current": l.id === active ? ("location" as const) : undefined, children: l.label });

  return (
    <header className="site-nav">
      <div className="content-width flex h-full items-center justify-between gap-3 sm:gap-5">
        <a href="#about" className="min-w-0 leading-tight">
          <span className="block truncate text-[16px] font-bold tracking-[-0.01em]">{name}</span>
          {current && (
            <span className="block truncate text-[13px] text-accent min-[1100px]:hidden" aria-hidden>
              {current}
            </span>
          )}
        </a>

        <nav aria-label={ui.nav.label} className="hidden items-center gap-6 text-[15px] min-[1100px]:flex">
          {links.map((l) => (
            <a key={l.id} className="nav-link" {...item(l)} />
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <LangSwitch />
          <a href={mailto} aria-label={`${status.label} — ${status.note}`} className="btn btn-sm btn-primary max-[1099px]:hidden">
            {status.label}
          </a>
          <details ref={menu} className="nav-menu min-[1100px]:hidden">
            <summary className="btn btn-sm btn-quiet max-sm:!px-[11px]">
              <IconMenu size={18} className="sm:hidden" />
              <span className="max-sm:sr-only">{ui.nav.menu}</span>
              <IconChevron size={14} className="max-sm:hidden" />
            </summary>
            <nav aria-label={ui.nav.label} className="nav-panel absolute inset-x-0 top-full border-b border-line bg-bg shadow-[var(--shadow-float)]" onClick={(e) => (e.target as HTMLElement).closest("a") && menu.current?.removeAttribute("open")}>
              <div className="content-width grid grid-cols-2 gap-x-6 py-4 text-[17px]">
                {links.map((l) => (
                  <a key={l.id} className="nav-link justify-self-start !py-3" {...item(l)} />
                ))}
                <a href={mailto} className="btn btn-primary col-span-2 mt-3">
                  {status.label}
                </a>
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
