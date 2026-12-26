"use client";

import { Reveal } from "./Reveal";
import { RichText } from "./RichText";
import { SectionHeader } from "./SectionHeader";
import { Highlighted } from "./SheetProvider";
import { useSite } from "./SiteProvider";

/** A short field-to-report story: numbered steps (styled like the Skills rows) whose text links to project sheets. */
export function CaseStudy() {
  const { caseStudy, ui } = useSite();
  return (
    <section id="case-study" className="content-width section-gap split">
      <SectionHeader title={ui.sections.caseStudy} />
      <div className="max-w-[640px]">
      <Reveal>
        <h3 className="max-w-[540px] text-[24px] leading-[1.3] sm:text-[26px]">{caseStudy.title}</h3>
        <p className="mt-5 text-muted">{caseStudy.lead}</p>
        <div className="mt-8 max-w-[540px]">
          <h4 className="text-[16px] leading-[1.4]">{ui.glossaryTitle}</h4>
          <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[15px] leading-[1.5]">
            {caseStudy.glossary.map((g) => (
              <div key={g.term} className="contents">
                <dt>{g.term}</dt>
                <dd className="text-muted">{g.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
      <ol className="mt-10 border-b border-line">
        {caseStudy.steps.map((s, i) => (
          <li key={s.title} className="border-t border-line">
            <Reveal delay={i * 70} className="grid grid-cols-[54px_1fr] py-5">
              <span className="text-[15px] leading-[1.75] tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h4 className="text-[18px] leading-[1.3]">{s.title}</h4>
                <p className="mt-2 max-w-[480px] text-muted">
                  <RichText segs={s.body} />
                </p>
                <dl className="mt-3 grid max-w-[480px] grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[15px] leading-[1.5]">
                  <dt>{ui.caseStudyLabels.lead}</dt>
                  <dd className="text-muted">{s.lead}</dd>
                  <dt>{ui.caseStudyLabels.build}</dt>
                  <dd className="text-muted">{s.build}</dd>
                </dl>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal>
        <p className="mt-8 max-w-[540px]">
          <Highlighted text={caseStudy.outcome} />
        </p>
      </Reveal>
      </div>
    </section>
  );
}
