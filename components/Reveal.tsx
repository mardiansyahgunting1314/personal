"use client";

import { useEffect, useRef, type HTMLAttributes, type CSSProperties } from "react";

/**
 * Lifts its children into place the first time they scroll into view. They are never invisible:
 * only position moves, and only for what is still below the screen once the page is ready.
 */
export function Reveal({
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove("is-waiting");
          io.disconnect();
        } else if (entry.boundingClientRect.top > 0) el.classList.add("is-waiting");
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ ...style, ["--reveal-delay" as string]: `${delay}ms` } as CSSProperties} {...rest}>
      {children}
    </div>
  );
}
