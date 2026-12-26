"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { CvMenu } from "./CvMenu";
import { IconChevron, IconClose, IconGlyph, IconMail, IconMenu, type Glyph } from "./Icons";
import { LangMenu } from "./LangMenu";
import { useSite } from "./SiteProvider";
import { SocialLinks } from "./SocialLinks";

/** The four sections on the phone's bar; the fifth place is the menu. */
const TABS: Record<string, Glyph> = { "case-study": "leaf", projects: "apps", experience: "work", blog: "post" };

/**
 * A floating bar of glass. Laptop: at the top, with every section, the language and contact.
 * Tablet: at the top, with the name and a menu. Phone (`phone:`): at the bottom, four sections and the menu.
 * The menu fills the screen behind the bar: sections, language, CV and contact. It is a <details>, so it
 * opens without JavaScript.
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
      document.documentElement.classList.toggle("has-menu", el.open); // the page behind does not scroll
      document.querySelectorAll("main, footer").forEach((x) => x.toggleAttribute("inert", el.open));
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
    const onKey = (e: KeyboardEvent) => {
      if (!el.open || e.defaultPrevented) return;
      if (e.key === "Escape") {
        if (el.querySelector("[aria-expanded=true], details[open]")) return; // Escape first closes the open list
        close();
        el.querySelector("summary")?.focus();
      } else if (e.key === "Tab") {
        // Tab goes round inside the bar and its menu
        const stops = [...el.closest("header")!.querySelectorAll<HTMLElement>("summary, a, button")].filter((x) => x.checkVisibility?.() ?? x.offsetParent);
        const at = stops.indexOf(document.activeElement as HTMLElement);
        const to = e.shiftKey ? (at <= 0 ? stops.length - 1 : -1) : at === stops.length - 1 || at < 0 ? 0 : -1;
        if (to < 0) return;
        e.preventDefault();
        stops[to].focus();
      }
    };
    const wide = matchMedia("(min-width: 1240px)"); // the menu does not exist there
    wide.addEventListener("change", close);
    el.addEventListener("toggle", onToggle);
    addEventListener("popstate", onPop);
    addEventListener("keydown", onKey, true);
    return () => {
      el.removeEventListener("toggle", onToggle);
      removeEventListener("popstate", onPop);
      wide.removeEventListener("change", close);
      document.documentElement.classList.remove("has-menu");
      removeEventListener("keydown", onKey, true);
    };
  }, []);

  /** A section picked in the menu takes over the menu's history entry; the browser then scrolls to it. */
  const onPick = (e: MouseEvent) => {
    const href = (e.target as HTMLElement).closest("a")?.getAttribute("href");
    if (!href?.startsWith("#")) return; // other links leave the page or open a tab; the menu stays as it is
    if (history.state?.menu) {
      e.preventDefault();
      location.replace(href);
    }
    menu.current?.removeAttribute("open");
  };

  const mailto = `mailto:${contact.email}`;
  const current = links.find((l) => l.id === active)?.label;
  const item = (l: { id: string; label: string }) => ({ href: `#${l.id}`, "aria-current": l.id === active ? ("location" as const) : undefined, children: l.label });

  return (
    <header className="site-nav" onClick={onPick}>
      <div className="nav-bar">
        <a href="#about" className="nav-name flex flex-col justify-center phone:hidden">
          <span className="block truncate text-[15px] font-bold tracking-[-0.01em] sm:text-[16px]">{name}</span>
          {current && (
            <span className="block truncate text-[13px] min-[1240px]:hidden" aria-hidden>
              {current}
            </span>
          )}
        </a>

        <nav aria-label={ui.nav.label} className="hidden text-[15px] min-[1240px]:flex">
          {links.map((l) => (
            <a key={l.id} className="nav-link" {...item(l)} />
          ))}
        </nav>
        <nav aria-label={ui.nav.label} className="hidden flex-1 phone:flex">
          {links.map(
            (l) =>
              TABS[l.id] && (
                <a key={l.id} href={`#${l.id}`} aria-current={l.id === active ? "location" : undefined} className="nav-tab">
                  <IconGlyph name={TABS[l.id]} size={21} />
                  <span>{l.label}</span>
                </a>
              ),
          )}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <LangMenu section={active} className="max-[1239px]:hidden" />
          <a href={mailto} aria-label={`${status.label} — ${status.note}`} className="btn btn-sm btn-primary phone:hidden">
            {status.label}
          </a>
          <details ref={menu} className="nav-menu min-[1240px]:hidden">
            <summary className="nav-tab">
              <IconMenu size={21} className="nav-burger" />
              <IconClose size={21} className="nav-x" />
              <span>{ui.nav.menu}</span>
            </summary>
            <div className="nav-panel">
              <div className="menu-body">
                <nav aria-label={ui.nav.menu}>
                  {links.map((l, i) => {
                    const { children, ...a } = item(l);
                    return (
                      <a key={l.id} className="menu-link" style={{ ["--i" as string]: i }} {...a}>
                        {children}
                        <IconChevron size={18} className="-rotate-90" />
                      </a>
                    );
                  })}
                </nav>
                <div className="menu-foot">
                  <p className="mb-2 text-[14px] font-semibold text-muted" aria-hidden>
                    {ui.language}
                  </p>
                  <LangMenu inline section={active} />
                  <div className="mt-6 grid grid-cols-2 gap-2">
                    <a href={mailto} className="btn btn-primary">
                      <IconMail size={17} />
                      {ui.cta.email}
                    </a>
                    <CvMenu inline />
                    <SocialLinks labels />
                  </div>
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
