"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { sectionLinks } from "@/lib/sections";
import { CvMenu } from "./CvMenu";
import { IconChevron, IconClose, IconMail, IconMenu } from "./Icons";
import { LangMenu } from "./LangMenu";
import { useSite } from "./SiteProvider";
import { SocialLinks } from "./SocialLinks";

/**
 * Sticky bar with the page's sections; the one being read is underlined. Below 1240px the bar holds
 * the name and a menu that fills the screen: sections, languages, CV and contact. It is a <details>,
 * so it opens without JavaScript.
 */
export function SiteNav() {
  const site = useSite();
  const { name, status, contact, ui } = site;
  const links = sectionLinks(site);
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
        // Tab goes round inside the menu
        const stops = [...el.querySelectorAll<HTMLElement>("summary, a, button")].filter((x) => x.checkVisibility?.() ?? x.offsetParent);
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
    <header className="site-nav">
      <div className="content-width flex h-full items-center justify-between gap-2 sm:gap-5">
        <a href="#about" className="flex h-11 min-w-0 flex-col min-[1240px]:shrink-0 justify-center leading-tight">
          <span className="block truncate text-[15px] font-bold sm:text-[16px] tracking-[-0.01em]">{name}</span>
          {current && (
            <span className="block truncate text-[13px] text-accent min-[1240px]:hidden" aria-hidden>
              {current}
            </span>
          )}
        </a>

        <nav aria-label={ui.nav.label} className="hidden items-center gap-4 text-[15px] min-[1240px]:flex">
          {links.map((l) => (
            <a key={l.id} className="nav-link" {...item(l)} />
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LangMenu section={active} className="max-[1239px]:hidden" />
          <a href={mailto} aria-label={`${status.label} — ${status.note}`} className="btn btn-sm btn-primary max-[1239px]:hidden">
            {status.label}
          </a>
          <details ref={menu} className="nav-menu min-[1240px]:hidden">
            <summary className="-mr-2.5 grid h-12 w-12 place-items-center rounded-full">
              <IconMenu size={24} className="nav-burger" />
              <IconClose size={24} className="nav-x" />
              <span className="sr-only">{ui.nav.menu}</span>
            </summary>
            <div className="nav-panel" onClick={onPick}>
              <div className="menu-body">
                <nav aria-label={ui.nav.label}>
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
                    <CvMenu variant="inline" />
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
