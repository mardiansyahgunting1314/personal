"use client";

import { Fold } from "./Fold";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { useSite } from "./SiteProvider";

/** "Now" statement */
export function Intro() {
  const { lang, now, organizations, ui } = useSite();
  const treeo = organizations[0];
  return (
    <section className="content-width section-gap split">
      <SectionHeader title={ui.sections.now} />
      <div id="now" className="max-w-[640px]">
        <Reveal>
          <p className="leading-[1.5]">
            {now.lead} <CompanyBadge name={now.company} logo={treeo.logo} />
            {lang === "zh" ? "。" : "."}
            <br />
            {now.rest}
          </p>
          <Fold label={ui.readMore} about={ui.sections.now}>
            {now.about.map((t) => (
              <p key={t} className="text-muted not-first:mt-4">
                {t}
              </p>
            ))}
          </Fold>
        </Reveal>
      </div>
    </section>
  );
}

/** Inline logo + name for the "Now" sentence. */
function CompanyBadge({ name, logo }: { name: string; logo: string }) {
  return (
    <span className="inline-flex translate-y-[2px] items-center gap-1.5 align-baseline">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />
      <span className="font-bold tracking-[0.04em]">{name}</span>
    </span>
  );
}
