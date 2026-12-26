"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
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
    const el = menu.current!;
    const close = () => el.removeAttribute("open");
    // the open menu has its own history entry, so the phone's Back button closes it
    const push = () => history.pushState({ ...history.state, menu: true }, "");
    let leaving = false; // our own back() is under way; it finishes later, with a popstate
    const onToggle = () => {
      if (leaving) return;
      if (el.open) push();
      else if (history.state?.menu) {
        leaving = true;
        history.back();
      }
    };
    const onPop = () => {
      if (!leaving) return close();
      leaving = false;
      if (el.open) push(); // reopened before the old entry was gone
    };
    const onDown = (e: PointerEvent) => !el.contains(e.target as Node) && close();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !el.open) return;
      close();
      el.querySelector("summary")?.focus();
    };
    el.addEventListener("toggle", onToggle);
    addEventListener("popstate", onPop);
    addEventListener("pointerdown", onDown);
    addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("toggle", onToggle);
      removeEventListener("popstate", onPop);
      removeEventListener("pointerdown", onDown);
      removeEventListener("keydown", onKey);
    };
  }, []);

  /** A section picked in the menu takes over the menu's history entry; the browser then scrolls to it. */
  const onPick = (e: MouseEvent) => {
    const href = (e.target as HTMLElement).closest("a")?.getAttribute("href");
    if (!href) return;
    if (href.startsWith("#") && history.state?.menu) {
      e.preventDefault();
      location.replace(href);
    }
    menu.current?.removeAttribute("open");
  };

  const mailto = `mailto:${contact.email}`;
  const current = links.find((l) => l.id === active)?.label;
  const item = (l: { id: string; label: string }) => ({ href: `#${l.id}`, "aria-current": l.id === active ? ("location" as const) : undefined, children: l.label });

  return (
    <header className="site-nav">
      <div className="content-width flex h-full items-center justify-between gap-2 sm:gap-5">
        <a href="#about" className="flex h-11 min-w-0 flex-col min-[1100px]:shrink-0 justify-center leading-tight">
          <span className="block truncate text-[15px] font-bold sm:text-[16px] tracking-[-0.01em]">{name}</span>
          {current && (
            <span className="block truncate text-[13px] text-accent min-[1100px]:hidden" aria-hidden>
              {current}
            </span>
          )}
        </a>

        <nav aria-label={ui.nav.label} className="hidden items-center gap-5 text-[15px] min-[1240px]:gap-6 min-[1100px]:flex">
          {links.map((l) => (
            <a key={l.id} className="nav-link" {...item(l)} />
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <LangSwitch />
          <a href={mailto} aria-label={`${status.label} — ${status.note}`} className="btn btn-sm btn-primary max-[1099px]:hidden">
            {status.label}
          </a>
          <details ref={menu} className="nav-menu min-[1100px]:hidden">
            <summary className="btn btn-sm btn-quiet !min-h-11 max-sm:!w-11 max-sm:!px-0">
              <IconMenu size={18} className="sm:hidden" />
              <span className="max-sm:sr-only">{ui.nav.menu}</span>
              <IconChevron size={14} className="max-sm:hidden" />
            </summary>
            <nav aria-label={ui.nav.label} className="nav-panel absolute inset-x-0 top-full border-b border-line bg-bg shadow-[var(--shadow-float)]" onClick={onPick}>
              <div className="content-width grid grid-cols-2 gap-x-6 py-4 text-[17px]">
                {links.map((l) => (
                  <a key={l.id} className="nav-link min-w-11 justify-self-start !py-3" {...item(l)} />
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
