import type { ReactNode } from "react";
import { IconChevron } from "./Icons";

/**
 * Text folded behind a tap: a native <details>, so it stays in the HTML, opens without
 * JavaScript and works from the keyboard. `about` tells screen readers what the label is about.
 */
export function Fold({ label, about, className = "", children }: { label: string; about?: string; className?: string; children: ReactNode }) {
  return (
    <details className={`fold ${className}`}>
      <summary>
        {label}
        {about && <span className="sr-only">: {about}</span>}
        <IconChevron size={16} className="fold-chevron" />
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}
