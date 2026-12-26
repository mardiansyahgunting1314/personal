"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { BarMenu } from "./BarMenu";
import { CvMenu } from "./CvMenu";
import { IconChevron, IconClose, IconGlyph, IconMail, IconMenu, type Glyph } from "./Icons";
import { LangMenu } from "./LangMenu";
import { useSite } from "./SiteProvider";
import { SocialLinks } from "./SocialLinks";

/** Sections named in the laptop's bar; the others are one click further, under "More". */
const MAIN = ["case-study", "projects", "experience", "blog"];
/** The phone's bar: three sections and the menu. */
const TABS: Record<string, Glyph> = { "case-study": "leaf", projects: "apps", experience: "work" };

/**
 * A small floating bar of glass. Laptop: at the top, with the main sections, the language and contact.
 * Tablet: at the top, with the name, contact and a menu. Phone (`phone:`): at the bottom, as icons; only
 * the section being read shows its name. The menu fills the screen behind the bar: every section,
 * language, CV and contact. It is a <details>, so it opens without JavaScript.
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
    const wide = matchMedia("(min-width: 1024px)"); // the menu does not exist there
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
  const more = links.filter((l) => !MAIN.includes(l.id));
  const item = (l: { id: string; label: string }) => ({ href: `#${l.id}`, "aria-current": l.id === active ? ("location" as const) : undefined, children: l.label });

  return (
    <header className="site-nav" onClick={onPick}>
      <div className="nav-bar">
        <a href="#about" className="nav-name flex items-center phone:hidden">
          <span className="truncate">{name}</span>
        </a>

        <nav aria-label={ui.nav.label} className="mx-auto hidden items-center min-[1024px]:flex">
          {links
            .filter((l) => MAIN.includes(l.id))
            .map((l) => (
              <a key={l.id} className="nav-link" {...item(l)} />
            ))}
          <BarMenu
            label={ui.nav.more}
            buttonClass={`nav-link ${more.some((l) => l.id === active) ? "is-here" : ""}`}
            button={
              <>
                {ui.nav.more}
                <IconChevron size={16} className="bar-chevron" />
              </>
            }
          >
            {more.map((l) => (
              <a key={l.id} className="list-row" {...item(l)} />
            ))}
          </BarMenu>
        </nav>
        <nav aria-label={ui.nav.label} className="hidden phone:flex">
          {links.map(
            (l) =>
              TABS[l.id] && (
                <a key={l.id} href={`#${l.id}`} aria-current={l.id === active ? "location" : undefined} className="nav-tab">
                  <IconGlyph name={TABS[l.id]} />
                  <span>{l.label}</span>
                </a>
              ),
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-1 max-[1023px]:ml-auto">
          <LangMenu section={active} className="max-[1023px]:hidden" />
          <a href={mailto} aria-label={`${status.label} — ${status.note}`} className="btn btn-sm btn-primary phone:hidden">
            {status.label}
          </a>
          <details ref={menu} className="nav-menu min-[1024px]:hidden">
            <summary className="nav-tab">
              <IconMenu size={20} className="nav-burger" />
              <IconClose size={20} className="nav-x" />
              <span>{ui.nav.menu}</span>
            </summary>
            <div className="nav-panel">
              <div className="menu-body">
                <nav aria-label={ui.nav.menu}>
                  {links.map((l, i) => (
                    <a key={l.id} className="menu-link" style={{ ["--i" as string]: i }} {...item(l)} />
                  ))}
                </nav>
                <div className="menu-foot">
                  <p className="mb-2 text-[14px] font-semibold text-muted" aria-hidden>
                    {ui.language}
                  </p>
                  <LangMenu inline section={active} />
                  <div className="mt-6 grid grid-cols-2 gap-2">
                    <a href={mailto} className="btn btn-primary">
                      <IconMail size={16} />
                      {ui.cta.email}
                    </a>
                    <CvMenu inline />
                  </div>
                  <p className="mt-2 flex justify-center gap-4">
                    <SocialLinks plain />
                  </p>
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
