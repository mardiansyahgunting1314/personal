"use client";

import { useEffect, useState } from "react";
import { IconArrow } from "./Icons";
import { useSite } from "./SiteProvider";

/**
 * Round "back to top" button, styled like the sheet close button (`.to-top` in globals.css).
 * It appears once the hero has scrolled away; while hidden it is inert, so it is never focused.
 */
export function BackToTop() {
  const { ui } = useSite();
  const [on, setOn] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      setOn(window.scrollY > window.innerHeight);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label={ui.backToTop}
      title={ui.backToTop}
      inert={!on}
      onClick={() => {
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className={`to-top ${on ? "is-on" : ""}`}
    >
      <IconArrow size={16} className="-rotate-90" />
    </button>
  );
}
