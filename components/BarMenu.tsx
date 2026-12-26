"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A button that opens a short list of links. A <details>, so it works without JavaScript; Escape closes it.
 * In the bar the list floats, and closes on a choice, or a click or focus elsewhere. `inline` (inside the
 * full-screen menu) opens it in place and closes only on its button: closing on a tap elsewhere would move
 * what is tapped.
 */
export function BarMenu({ button, buttonClass, label, inline = false, className = "", children }: { button: ReactNode; buttonClass: string; /** Names the list. */ label: string; inline?: boolean; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const close = () => el.removeAttribute("open");
    const onLeave = (to: EventTarget | null) => !inline && to && !el.contains(to as Node) && close();
    const onDown = (e: PointerEvent) => onLeave(e.target);
    const onFocusOut = (e: FocusEvent) => onLeave(e.relatedTarget);
    const onClick = (e: MouseEvent) => (e.target as HTMLElement).closest("a") && close();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !el.open) return;
      close();
      el.querySelector("summary")?.focus();
    };
    const onToggle = () => inline && el.open && el.querySelector("nav")?.scrollIntoView({ block: "nearest" });
    const menu = el.parentElement?.closest("details"); // closed with this list open, it starts closed next time
    menu?.addEventListener("toggle", close);
    el.addEventListener("toggle", onToggle);
    el.addEventListener("focusout", onFocusOut);
    el.addEventListener("click", onClick);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      menu?.removeEventListener("toggle", close);
      el.removeEventListener("toggle", onToggle);
      el.removeEventListener("focusout", onFocusOut);
      el.removeEventListener("click", onClick);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [inline]);
  return (
    <details ref={ref} className={`bar-menu ${inline ? "is-inline" : ""} ${className}`}>
      <summary className={buttonClass}>{button}</summary>
      <nav aria-label={label} className={`whitespace-nowrap text-[15px] ${inline ? "menu-box mt-2" : "glass-list bar-list"}`}>
        {children}
      </nav>
    </details>
  );
}
