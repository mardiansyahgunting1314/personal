"use client";

import { useEffect, useState } from "react";
import { IconArrow } from "./Icons";
import { useSite } from "./SiteProvider";

/**
 * Round "back to top" button (`.to-top` in globals.css). It appears only while scrolling up, once
 * the hero has gone, so it never sits on text being read downwards; while hidden it is inert.
 * It also steps aside for the footer.
 */
export function BackToTop() {
  const { ui } = useSite();
  const [on, setOn] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (y < innerHeight) setOn(false);
      else if (Math.abs(y - last) < 6) return; // ignore jitter, and keep adding up slow scrolls
      else setOn(y < last);
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting));
    io.observe(document.querySelector("footer")!);
    return () => io.disconnect();
  }, []);

  const shown = on && !atEnd;
  return (
    <button
      type="button"
      aria-label={ui.backToTop}
      title={ui.backToTop}
      inert={!shown}
      onClick={() => {
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className={`glass-btn to-top ${shown ? "is-on" : ""}`}
    >
      <IconArrow size={16} className="-rotate-90" />
    </button>
  );
}
