"use client";

import type { ReactNode } from "react";
import type { Project } from "@/content/types";
import { AppLinks } from "./AppLinks";
import { IconExternal } from "./Icons";
import { Reveal } from "./Reveal";
import { RichText } from "./RichText";
import { SectionHeader } from "./SectionHeader";
import { useSheet } from "./SheetProvider";
import { useSite } from "./SiteProvider";
import { Visual } from "./visuals/Visual";

/** Three grids: professional work (problem, my role, result), Android apps with their APK, then other personal projects and a link to all repositories. */
export function Projects() {
  const { projects, productsLine, moreProjectsHref, ui } = useSite();
  const work = projects.filter((p) => p.group === "work");
  const [firstApp, ...apps] = projects.filter((p) => p.group === "android");
  const personal = projects.filter((p) => p.group === "personal");
  const stagger = (i: number) => (i % 3) * 60;

  return (
    <section id="projects" className="content-width section-gap">
      <SectionHeader title={ui.sections.projects} />
      <Reveal>
        <p className="max-w-[62ch] text-[18px] leading-[1.6] text-muted">
          <RichText segs={productsLine} />
        </p>
      </Reveal>

      <Group title={ui.projectGroups.work}>
        {/* the two main products large, the rest three to a row */}
        <div className="grid gap-x-7 gap-y-12 min-[720px]:grid-cols-2 min-[1024px]:grid-cols-6">
          {work.map((p, i) => (
            <Reveal key={p.slug} delay={stagger(i)} className={i < 2 ? "min-[1024px]:col-span-3" : "min-[1024px]:col-span-2"}>
              <WorkCard project={p} />
            </Reveal>
          ))}
        </div>
      </Group>

      <Group title={ui.projectGroups.android} intro={ui.android.intro}>
        {firstApp && (
          <Reveal>
            <FeaturedApp project={firstApp} />
          </Reveal>
        )}
        <div className="mt-8 grid gap-x-7 gap-y-8 min-[640px]:mt-10 min-[640px]:grid-cols-2 min-[640px]:gap-y-12 min-[1024px]:grid-cols-3">
          {apps.map((p, i) => (
            <Reveal key={p.slug} delay={stagger(i)}>
              <SmallCard project={p} />
            </Reveal>
          ))}
        </div>
      </Group>

      <Group title={ui.projectGroups.personal}>
        <div className="grid gap-x-7 gap-y-8 min-[640px]:grid-cols-2 min-[640px]:gap-y-12 min-[1024px]:grid-cols-3">
          {personal.map((p, i) => (
            <Reveal key={p.slug} delay={stagger(i)}>
              <SmallCard project={p} />
            </Reveal>
          ))}
        </div>
        <a href={moreProjectsHref} target="_blank" rel="noopener noreferrer" aria-label={`${ui.moreProjects} (${ui.opensNewTab})`} className="btn btn-quiet mt-12 max-sm:w-full max-sm:whitespace-normal">
          {ui.moreProjects}
          <IconExternal size={15} className="shrink-0" />
        </a>
      </Group>
    </section>
  );
}

function Group({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="mt-16 sm:mt-20">
      <h3 className="text-[22px] leading-[1.25] sm:text-[24px]">{title}</h3>
      {intro && <p className="mt-3 max-w-[62ch] text-muted">{intro}</p>}
      <div className="mt-7">{children}</div>
    </div>
  );
}

/** The card's title: its click area is the whole card (`.project-open` in globals.css). */
function OpenTitle({ project: p, className = "" }: { project: Project; className?: string }) {
  const { open } = useSheet();
  return (
    <h4 className={className}>
      <button
        type="button"
        className="project-open"
        aria-label={`${p.title}, ${p.kind}`}
        onClick={(e) => open({ type: "project", slug: p.slug }, e.currentTarget.closest("[data-project-card]")?.querySelector<HTMLElement>("[data-card-media]"))}
      >
        {p.title}
      </button>
    </h4>
  );
}

function WorkCard({ project: p }: { project: Project }) {
  const { ui } = useSite();
  return (
    <article data-project-card className="project-card">
      <div data-card-media className="project-media aspect-[3/2]">
        <Visual visual={p.cover} />
      </div>
      <OpenTitle project={p} className="mt-4 text-[19px] leading-[1.3]" />
      <p className="text-[15px] text-muted">{p.kind}</p>
      {p.brief && (
        <dl className="mt-3 space-y-2 text-[15px] leading-[1.5]">
          {(["problem", "role", "result"] as const).map((k) => (
            <div key={k}>
              <dt className="inline font-semibold">{ui.briefLabels[k]}: </dt>
              <dd className="inline text-muted">{p.brief![k]}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}



/** "Android phone & tablet · Android 6.0 or newer" */
function Runs({ project: p }: { project: Project }) {
  const { ui } = useSite();
  if (!p.download) return null;
  return (
    <p className="text-[14px] leading-[1.5] text-muted">
      <span className="inline-block">{ui.android.devices}</span> <span aria-hidden>·</span> <span className="inline-block">{ui.android.min.replace("{v}", p.download.minAndroid)}</span>
    </p>
  );
}

/** The first Android app, large: why it exists, what it does and its links. */
function FeaturedApp({ project: p }: { project: Project }) {
  const { ui } = useSite();
  return (
    <article data-project-card className="project-card grid items-center gap-x-10 gap-y-6 min-[900px]:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div data-card-media className="project-media aspect-[3/2]">
        <Visual visual={p.cover} />
      </div>
      <div>
        <OpenTitle project={p} className="text-[24px] leading-[1.25] sm:text-[28px]" />
        <p className="mt-1 text-muted">{p.kind}</p>
        <Runs project={p} />
        <p className="mt-4 text-[14px] font-semibold text-accent">{ui.android.why}</p>
        <p>{p.why}</p>
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[15px] leading-[1.55] text-muted">{p.features?.map((f) => <li key={f}>{f}</li>)}</ul>
        <AppLinks project={p} className="project-links mt-6" />
      </div>
    </article>
  );
}

/** Picture above the text; on phones a row with the picture on the left, so ten apps stay a short list. */
function SmallCard({ project: p }: { project: Project }) {
  return (
    <article data-project-card className="project-card max-[639px]:grid max-[639px]:grid-cols-[124px_minmax(0,1fr)] max-[639px]:gap-x-4">
      <div data-card-media className="project-media aspect-[3/2] max-[639px]:aspect-square">
        <Visual visual={p.cover} />
      </div>
      <div className="min-[640px]:mt-4">
        <OpenTitle project={p} className="text-[17px] leading-[1.3] sm:text-[18px]" />
        <p className="text-[15px] leading-[1.45] text-muted">{p.kind}</p>
        <Runs project={p} />
        {p.why && <p className="mt-2 text-[15px] leading-[1.5] max-[639px]:hidden">{p.why}</p>}
        <AppLinks project={p} compact className="project-links mt-3" />
      </div>
    </article>
  );
}
