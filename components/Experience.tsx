"use client";

import { firstStatement } from "@/lib/richText";
import { IconArrow } from "./Icons";
import { SectionHeader } from "./SectionHeader";
import { Highlighted, useSheet } from "./SheetProvider";
import { useSite } from "./SiteProvider";

/** A timeline, newest first: the current role as a large card, earlier ones as rows. Each opens its sheet. */
export function Experience() {
  const { experience, ui } = useSite();
  const { open } = useSheet();
  const year = (i: number) => experience[i]?.period.match(/\d{4}/)?.[0];
  return (
    <section id="experience" className="content-width section-gap split">
      <SectionHeader title={ui.sections.experience} />
      <ol className="timeline">
        {experience.map((e, i) => (
          <li key={e.slug} className={i ? "" : "is-now"}>
            {/* a second role of the same year does not repeat it; its period is in the row */}
            <span className="timeline-year" aria-hidden>
              {year(i) !== year(i - 1) && year(i)}
            </span>
            <button
              type="button"
              data-role
              className={i ? "timeline-row" : "doc-page timeline-now"}
              onClick={(ev) => open({ type: "experience", slug: e.slug }, ev.currentTarget)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={e.logo} alt="" width={36} height={36} loading="lazy" className="h-9 w-9 self-start rounded-md object-contain sm:self-center" />
              <span className="min-w-0">
                <span className={`block font-semibold leading-[1.3] ${i ? "text-[17px]" : "text-[20px] sm:text-[23px]"}`}>{e.role}</span>
                <span className="mt-0.5 block text-[14px] leading-[1.45] text-muted">
                  {e.company}
                  <span className="max-sm:hidden"> · </span>
                  <span className="whitespace-nowrap max-sm:block">{e.period}</span>
                </span>
              </span>
              {i ? (
                <IconArrow size={16} className="timeline-arrow" />
              ) : (
                <>
                  <span className="js-only col-span-full text-[16px]">
                    <Highlighted text={firstStatement(e.body[0])} />
                  </span>
                  <span className="col-span-full grid grid-cols-3 gap-2 max-[479px]:hidden">
                    {e.photos.slice(0, 3).map((p) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={p.src} src={p.src} srcSet={p.srcSet} sizes="(min-width: 1024px) 210px, 30vw" width={p.w} height={p.h} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
                    ))}
                  </span>
                  <span className="card-more col-span-full">
                    {ui.readMore}
                    <IconArrow size={16} />
                  </span>
                </>
              )}
              {/* the sheet has the full text; without JavaScript there is no sheet, so it stands here */}
              <span className="no-js-only col-span-full text-[15px]">{e.body.join(" ").replace(/\[\[|\]\]/g, "")}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
