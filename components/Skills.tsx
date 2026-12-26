"use client";

import { IconChevron } from "./Icons";
import { SectionHeader } from "./SectionHeader";
import { useSite } from "./SiteProvider";

/** Skill groups, languages, and how often each strength shows up; each row opens on a tap. */
export function Skills() {
  const { skills, ui } = useSite();
  return (
    <section id="skills" className="content-width section-gap split">
      <SectionHeader title={ui.sections.skills} />
      <div className="border-b border-line">
        {skills.map((s) => (
          <details key={s.title} className="fold fold-row border-t border-line">
            <summary>
              <h3 className="text-[17px] leading-[1.3] sm:text-[18px]">{s.title}</h3>
              <IconChevron size={16} className="fold-chevron" />
            </summary>
            <p className="fold-body max-w-[60ch] pb-5 text-muted">{s.text}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
