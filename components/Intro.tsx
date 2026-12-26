"use client";

import { Fold } from "./Fold";
import { IconGlyph } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { useSite } from "./SiteProvider";

/** "Now" as a profile card: the role, what it is about, and a photo from the field. */
export function Intro() {
  const { now, organizations, experience, ui } = useSite();
  const { photo } = now;
  return (
    <section className="content-width section-gap">
      <SectionHeader title={ui.sections.now} />
      <Reveal>
        <div id="now" className="grid overflow-hidden rounded-2xl bg-bg shadow-[0_0_0_1px_var(--paper-edge),var(--shadow-card)] min-[860px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <figure className="relative max-[859px]:aspect-[2/1] min-[860px]:order-last">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 860px) 440px, 92vw" width={photo.w} height={photo.h} alt={photo.caption} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          </figure>
          <div className="px-5 pb-3 pt-5 sm:px-9 sm:py-9">
            <p className="text-[15px] text-muted">{now.lead}</p>
            <h3 className="mt-1 text-[22px] leading-[1.25] sm:text-[27px]">{now.role}</h3>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 text-[15px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={organizations[0].logo} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
              <span className="font-semibold">{now.company}</span>
              <span className="text-muted">{experience[0].period}</span>
            </p>
            <ul className="mt-5 grid gap-4 sm:gap-5">
              {now.focus.map((f) => (
                <li key={f.title} className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-3.5">
                  <span className="glyph">
                    <IconGlyph name={f.icon} />
                  </span>
                  <div>
                    <p className="font-semibold leading-[1.35]">{f.title}</p>
                    <p className="text-[15px] leading-[1.5] text-muted">{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Fold label={ui.readMore} about={ui.sections.now} className="mt-3">
              {now.about.map((t) => (
                <p key={t} className="text-[15px] leading-[1.6] text-muted not-first:mt-3">
                  {t}
                </p>
              ))}
            </Fold>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
