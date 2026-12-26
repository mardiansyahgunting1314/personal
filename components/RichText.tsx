"use client";

import { Fragment, type ReactNode } from "react";
import type { Seg } from "@/content/types";
import { toGroups, toUnits, type Unit } from "@/lib/richText";
import { useSheet } from "./SheetProvider";

/** Renders rich text. Links never get separated from trailing punctuation (wrapped in nowrap groups). */
export function RichText({ segs }: { segs: Seg[] }) {
  const { open } = useSheet();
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
    return (
      <a key={key} href={seg.href} className="hand-link" {...(seg.href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {seg.text}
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
            {g.map((u, ui) => renderUnit(u, ui))}
          </span>
        ),
      )}
    </>
  );
}
