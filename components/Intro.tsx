"use client";

import { Reveal } from "./Reveal";
import { RichText } from "./RichText";
import { SectionHeader } from "./SectionHeader";
import { useSite } from "./SiteProvider";

/** "Now" statement, the numbers behind it, and the products line */
export function Intro() {
  const { lang, now, stats, organizations, productsLine } = useSite();
  const treeo = organizations[0];
  return (
    <section className="content-width section-gap">
      <div id="now">
        <Reveal>
          <p className="leading-[1.5]">
            {now.lead} <CompanyBadge name={now.company} logo={treeo.logo} />
            {lang === "zh" ? "。" : "."}
            <br />
            {now.rest}
          </p>
          {now.about.map((t, i) => (
            <p key={i} className="mt-5 text-muted">
              {t}
            </p>
          ))}
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <div id="numbers">
          <SectionHeader title={stats.title} id="numbers" />
          {/* same ruled rows as the Skills list: figure on the left, what it counts on the right */}
          <dl className="border-b border-line">
            {stats.items.map((s) => (
              <div key={s.label} className="grid grid-cols-[84px_1fr] items-baseline border-t border-line py-4">
                <dt className="order-2 text-muted">{s.label}</dt>
                <dd className="order-1 text-[26px] leading-none tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[14px] text-muted">{stats.note}</p>
        </div>
      </Reveal>

      <Reveal className="mt-16">
        <p className="max-w-[540px] text-[24px] leading-[1.3] sm:text-[26px]">
          <RichText segs={productsLine} />
        </p>
      </Reveal>
    </section>
  );
}

/** Inline logo + name for the "Now" sentence. */
function CompanyBadge({ name, logo }: { name: string; logo: string }) {
  return (
    <span className="inline-flex translate-y-[2px] items-center gap-1.5 align-baseline">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />
      <span className="font-bold tracking-[0.18em]">{name}</span>
    </span>
  );
}
