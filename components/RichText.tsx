"use client";

import { Fragment, type ReactNode } from "react";
import type { Seg } from "@/content/types";
import { toGroups, toUnits, type Unit } from "@/lib/richText";
import { IconExternal } from "./Icons";
import { useSheet } from "./SheetProvider";
import { useSite } from "./SiteProvider";

/** Renders rich text. Links never get separated from trailing punctuation (wrapped in nowrap groups). */
export function RichText({ segs }: { segs: Seg[] }) {
  const { open } = useSheet();
  const { ui } = useSite();
  const groups = toGroups(toUnits(segs));

  const renderUnit = (u: Unit, key: number): ReactNode => {
    if (u.kind === "space") return " ";
    if (u.kind === "break") return null;
    if (u.kind === "word") return <span key={key}>{u.text}</span>;
    const { seg } = u;
    if (seg.project || seg.experience) {
      return (
        <button
          key={key}
          type="button"
          className="hand-link cursor-pointer"
          onClick={(e) => open(seg.project ? { type: "project", slug: seg.project } : { type: "experience", slug: seg.experience! }, e.currentTarget)}
        >
          {seg.text}
        </button>
      );
    }
    const out = seg.href?.startsWith("http");
    return (
      <a key={key} href={seg.href} className="hand-link" {...(out ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {seg.text}
        {out && (
          <>
            <IconExternal size={13} className="ml-0.5 inline" />
            <span className="sr-only"> ({ui.opensNewTab})</span>
          </>
        )}
      </a>
    );
  };

  return (
    <>
      {groups.map((g, gi) =>
        g.length === 1 ? (
          <Fragment key={gi}>{renderUnit(g[0], gi)}</Fragment>
        ) : (
          <span key={gi} className="whitespace-nowrap">
            {g.map((u, i) => renderUnit(u, i))}
          </span>
        ),
      )}
    </>
  );
}
