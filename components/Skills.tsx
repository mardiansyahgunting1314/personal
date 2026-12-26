"use client";

import type { SkillRow } from "@/content/types";
import { IconChevron, IconGlyph } from "./Icons";
import { SectionHeader } from "./SectionHeader";
import { useSite } from "./SiteProvider";

/** Skill groups as cards: an icon and the first skills; a tap opens the rest. */
export function Skills() {
  const { skills, ui } = useSite();
  return (
    <section id="skills" className="content-width section-gap later [--h:680px]">
      <SectionHeader title={ui.sections.skills} />
      <div className="grid items-start gap-3 min-[640px]:grid-cols-2 min-[640px]:gap-4 min-[1100px]:grid-cols-4">
        {skills.map((s) =>
          s.more.length ? (
            <details key={s.title} data-skill className="fold skill-card">
              <summary>
                <Head s={s} more={ui.moreSkills.replace("{n}", String(s.more.length))} />
              </summary>
              <p className="fold-body pt-1 text-[15px] leading-[1.55] text-muted">{s.more.join(" · ")}</p>
            </details>
          ) : (
            <div key={s.title} data-skill className="skill-card">
              <Head s={s} />
            </div>
          ),
        )}
      </div>
    </section>
  );
}

function Head({ s, more }: { s: SkillRow; more?: string }) {
  return (
    <div className="skill-head">
      <span className="glyph">
        <IconGlyph name={s.icon} />
      </span>
      <div className="min-w-0">
        <h3 className="text-[17px] leading-[1.3]">{s.title}</h3>
        {/* phones: one line of skills and a chevron; the open card shows them all */}
        <p className="skill-top text-[15px] font-normal leading-[1.5] text-muted">
          {s.top.join(" · ")}{" "}
          {more && <span className="ml-1 whitespace-nowrap font-semibold text-accent max-[639px]:hidden">{more}</span>}
        </p>
      </div>
      {more && <IconChevron size={16} className="fold-chevron self-center text-accent min-[640px]:self-start" />}
    </div>
  );
}
