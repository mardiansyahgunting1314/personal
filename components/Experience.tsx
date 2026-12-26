"use client";

import { firstStatement } from "@/lib/richText";
import { CardRail } from "./CardRail";
import { IconArrow } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { Highlighted, useSheet } from "./SheetProvider";
import { useSite } from "./SiteProvider";

/** One paper "document" per role, newest first; opening one grows its sheet. */
export function Experience() {
  const { experience, ui } = useSite();
  const { open } = useSheet();
  return (
    <section id="experience" className="content-width section-gap">
      <SectionHeader title={ui.sections.experience} />
      <Reveal>
        <CardRail
          label={ui.sections.experience}
          cardW="min(340px, 78vw)"
          hint={ui.swipeHint.experience}
          onOpen={(i, el) => open({ type: "experience", slug: experience[i].slug }, el.querySelector<HTMLElement>(".doc-page") ?? el)}
          items={experience.map((e) => ({
            key: e.slug,
            label: `${e.role}, ${e.company}, ${e.period}`,
            node: (
              <span className="doc-page flex flex-col text-left">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={e.logo} alt="" width={36} height={36} loading="lazy" className="mb-4 h-9 w-9 rounded-md object-contain" />
                <span className="block text-[20px] font-semibold leading-[1.25]">{e.role}</span>
                <span className="mt-2 block text-[14px] text-[#5c625e]">
                  {e.company} · {e.period}
                </span>
                <span className="js-only mt-4">
                  <Highlighted text={firstStatement(e.body[0])} />
                </span>
                {/* the sheet has the full text; without JavaScript there is no sheet, so it stands here */}
                <span className="no-js-only mt-4">{e.body.join(" ").replace(/\[\[|\]\]/g, "")}</span>
                <span className="card-more">
                  {ui.readMore}
                  <IconArrow size={14} />
                </span>
              </span>
            ),
          }))}
        />
      </Reveal>
    </section>
  );
}
