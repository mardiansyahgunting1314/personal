"use client";

import { splitLead } from "@/lib/richText";
import { Fold } from "./Fold";
import { Reveal } from "./Reveal";
import { RichText } from "./RichText";
import { SectionHeader } from "./SectionHeader";
import { Highlighted } from "./SheetProvider";
import { useSite } from "./SiteProvider";

/**
 * A short field-to-report story along a line that draws itself as the page scrolls. Each step
 * shows its first sentence; the rest, with links to project sheets, opens on a tap.
 */
export function CaseStudy() {
  const { caseStudy, ui } = useSite();
  return (
    <section id="case-study" className="content-width section-gap split">
      <div>
        <SectionHeader title={ui.sections.caseStudy} />
      </div>
      <div className="max-w-[680px]">
        <Reveal>
          <h3 className="text-[24px] leading-[1.25] sm:text-[28px]">{caseStudy.title}</h3>
          <p className="mt-4 text-muted">{caseStudy.lead}</p>
        </Reveal>

        <ol className="flow mt-9">
          {caseStudy.steps.map((s, i) => {
            const [gist, rest] = splitLead(s.body);
            return (
              <li key={s.title} className="relative pb-8 pl-14 last:pb-0">
                <span className="flow-dot" aria-hidden>
                  {i + 1}
                </span>
                <h4 className="pt-1.5 text-[19px] leading-[1.3]">{s.title}</h4>
                <p className="mt-1.5">
                  <RichText segs={gist} />
                </p>
                <Fold label={ui.readMore} about={s.title}>
                  {rest.length > 0 && (
                    <p className="text-muted">
                      <RichText segs={rest} />
                    </p>
                  )}
                  <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[15px] leading-[1.5]">
                    <dt className="font-semibold">{ui.caseStudyLabels.lead}</dt>
                    <dd className="text-muted">{s.lead}</dd>
                    <dt className="font-semibold">{ui.caseStudyLabels.build}</dt>
                    <dd className="text-muted">{s.build}</dd>
                  </dl>
                </Fold>
              </li>
            );
          })}
        </ol>

        <p className="mt-8 rounded-2xl bg-tile px-5 py-5 sm:px-7">
          <Highlighted text={caseStudy.outcome} />
        </p>
        <Fold label={ui.glossaryTitle} className="mt-3">
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[15px] leading-[1.5]">
            {caseStudy.glossary.map((g) => (
              <div key={g.term} className="contents">
                <dt className="font-semibold">{g.term}</dt>
                <dd className="text-muted">{g.text}</dd>
              </div>
            ))}
          </dl>
        </Fold>
      </div>
    </section>
  );
}
