"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { IconArrow } from "./Icons";
import { useSite } from "./SiteProvider";

/**
 * A row of cards that scrolls sideways: swipe, mouse drag, the two arrow buttons, or ←/→ on a
 * focused card. Cards line up with the page's left edge (scroll snap).
 */
export function CardRail({
  items,
  cardW,
  gap = 24,
  label,
  hint,
  onOpen,
}: {
  items: { key: string; node: ReactNode; label: string }[];
  cardW: string; // any CSS length, e.g. "min(340px, 78vw)"
  gap?: number;
  label: string;
  /** Tells visitors the cards scroll sideways. */
  hint: string;
  onOpen: (index: number, el: HTMLElement) => void;
}) {
  const { ui } = useSite();
  const railRef = useRef<HTMLDivElement>(null);
  /** A mouse drag just ended: the click that follows it must not open a card. */
  const dragged = useRef(false);
  const [ends, setEnds] = useState({ start: true, end: false });

  const cards = () => Array.from(railRef.current?.querySelectorAll<HTMLElement>("[data-rail-card]") ?? []);
  const scrollToIndex = useCallback((i: number) => {
    const rail = railRef.current;
    const all = cards();
    if (!rail || !all[i]) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left: all[i].offsetLeft - all[0].offsetLeft, behavior: reduce ? "auto" : "smooth" });
  }, []);
  /** The card nearest the left edge when the rail is scrolled to `left`. */
  const nearest = (left: number) => {
    const all = cards();
    const d = all.map((c) => Math.abs(c.offsetLeft - all[0].offsetLeft - left));
    return d.indexOf(Math.min(...d));
  };

  useEffect(() => {
    const rail = railRef.current!;
    const update = () => {
      const start = rail.scrollLeft < 8;
      const end = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8;
      setEnds((e) => (e.start === start && e.end === end ? e : { start, end }));
    };
    rail.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(rail);
    return () => {
      rail.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  // mouse drag with momentum (touch and trackpads scroll natively)
  useEffect(() => {
    const rail = railRef.current!;
    let down = false;
    let dragging = false;
    let startX = 0;
    let startLeft = 0;
    let lastX = 0;
    let lastT = 0;
    let v = 0;
    let unsnapTimer = 0;

    const onDown = (e: PointerEvent) => {
      dragged.current = false;
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true;
      dragging = false;
      startX = lastX = e.clientX;
      startLeft = rail.scrollLeft;
      lastT = performance.now();
      v = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!dragging && Math.abs(dx) > 5) {
        dragging = dragged.current = true;
        clearTimeout(unsnapTimer);
        rail.classList.add("is-dragging");
        rail.style.scrollSnapType = "none";
      }
      if (!dragging) return;
      const now = performance.now();
      v = (e.clientX - lastX) / Math.max(1, now - lastT);
      lastX = e.clientX;
      lastT = now;
      rail.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      if (!dragging) return;
      rail.classList.remove("is-dragging");
      scrollToIndex(nearest(rail.scrollLeft - v * 260)); // momentum: where the drag would have landed
      unsnapTimer = window.setTimeout(() => (rail.style.scrollSnapType = ""), 650);
    };

    rail.addEventListener("pointerdown", onDown);
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onUp);
    return () => {
      rail.removeEventListener("pointerdown", onDown);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
      clearTimeout(unsnapTimer);
    };
  }, [scrollToIndex]);

  const onKey = (e: React.KeyboardEvent) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const all = cards();
    const to = all.indexOf(document.activeElement as HTMLElement) + dir;
    if (!dir || !all[to]) return;
    e.preventDefault();
    scrollToIndex(to);
    all[to].focus({ preventScroll: true });
  };
  const step = (dir: 1 | -1) => scrollToIndex(Math.min(items.length - 1, Math.max(0, nearest(railRef.current!.scrollLeft) + dir)));

  return (
    <>
      <div
        ref={railRef}
        className="rail relative"
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        onKeyDown={onKey}
        style={{ ["--card-w" as string]: cardW, ["--rail-gap" as string]: `${gap}px` } as CSSProperties}
      >
        {items.map((it, i) => (
          <button key={it.key} type="button" className="rail-card" data-rail-card aria-label={it.label} onClick={(e) => !dragged.current && onOpen(i, e.currentTarget)}>
            {it.node}
          </button>
        ))}
      </div>
      {items.length > 1 && (
        <div className="flex items-center gap-2">
          <button type="button" className="round-btn" aria-label={`${ui.previous}: ${label}`} disabled={ends.start} onClick={() => step(-1)}>
            <IconArrow dir="left" size={16} />
          </button>
          <button type="button" className="round-btn" aria-label={`${ui.next}: ${label}`} disabled={ends.end} onClick={() => step(1)}>
            <IconArrow size={16} />
          </button>
          <span className="ml-2 text-[14px] text-muted" aria-hidden>
            {hint}
          </span>
        </div>
      )}
    </>
  );
}
