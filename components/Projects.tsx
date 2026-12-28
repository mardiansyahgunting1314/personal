"use client";

import type { ReactNode } from "react";
import type { Project } from "@/content/types";
import { ApkLink, AppIcon, AppLinks, RepoLink, SiteLink } from "./AppLinks";
import { Fold } from "./Fold";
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
  const [firstPersonal, ...personal] = projects.filter((p) => p.group === "personal");
  const stagger = (i: number) => (i % 3) * 60;

  return (
    <section id="projects" className="content-width section-gap">
      <SectionHeader title={ui.sections.projects} />
      <Reveal>
        <p className="max-w-[62ch] text-[18px] leading-[1.6] text-muted">
          <RichText segs={productsLine} />
        </p>
      </Reveal>

      <Group title={ui.projectGroups.work} h="2000px">
        {/* the two apps side by side, the website across the full width, then the two internal tools */}
        <div className="grid gap-x-7 gap-y-9 min-[720px]:grid-cols-2 min-[720px]:gap-y-14">
          {work.map((p, i) => (
            <Reveal key={p.slug} delay={stagger(i)} className={i === 2 ? "min-[720px]:col-span-2" : ""}>
              <WorkCard project={p} size={i < 2 ? "large" : i === 2 ? "wide" : "small"} />
            </Reveal>
          ))}
        </div>
      </Group>

      <Group title={ui.projectGroups.android} intro={ui.android.intro} h="1800px">
        {firstApp && (
          <Reveal>
            <FeaturedApp project={firstApp} />
          </Reveal>
        )}
        <div className="mt-9 grid gap-x-7 gap-y-5 min-[640px]:mt-10 min-[640px]:grid-cols-2 min-[640px]:gap-y-12 roomy:grid-cols-3 tablet:gap-x-5">
          {apps.map((p, i) => (
            <Reveal key={p.slug} delay={stagger(i)}>
              <SmallCard project={p} />
            </Reveal>
          ))}
        </div>
      </Group>

      <Group title={ui.projectGroups.personal} h="1000px">
        {/* the platform (web and Android) across the full width, then three smaller projects in a row */}
        {firstPersonal && (
          <Reveal>
            <WorkCard project={firstPersonal} size="wide" />
          </Reveal>
        )}
        <div className="mt-10 grid gap-x-7 gap-y-8 min-[640px]:grid-cols-2 min-[640px]:gap-y-12 roomy:grid-cols-3 tablet:gap-x-5">
          {personal.map((p, i) => (
            <Reveal key={p.slug} delay={stagger(i)}>
              <SmallCard project={p} />
            </Reveal>
          ))}
        </div>
        <a href={moreProjectsHref} target="_blank" rel="noopener noreferrer" aria-label={`${ui.moreProjects} (${ui.opensNewTab})`} className="btn btn-quiet mt-9 max-sm:w-full max-sm:whitespace-normal">
          {ui.moreProjects}
          <IconExternal size={16} className="shrink-0" />
        </a>
      </Group>
    </section>
  );
}

function Group({ title, intro, h, children }: { title: string; intro?: string; /** Its rough height, until it is drawn. */ h: string; children: ReactNode }) {
  return (
    <div className="later mt-12 sm:mt-20" style={{ ["--h" as string]: h }}>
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

/**
 * Picture, name and result; the problem and my role open on a tap. `small`: on phones the picture
 * sits beside the name. `wide`: on laptops the text stands beside a large picture.
 */
function WorkCard({ project: p, size }: { project: Project; size: "large" | "wide" | "small" }) {
  const { ui } = useSite();
  const layout = {
    large: { card: "", media: "aspect-[3/2]", head: "mt-4", title: "text-[20px] sm:text-[22px]", rest: "" },
    wide: {
      card: "min-[900px]:grid min-[900px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] min-[900px]:gap-x-10",
      media: "aspect-[3/2] min-[900px]:row-span-2 min-[900px]:aspect-[16/10]",
      head: "mt-4 min-[900px]:self-end",
      title: "text-[20px] sm:text-[24px]",
      rest: "",
    },
    small: {
      card: "max-[719px]:grid max-[719px]:grid-cols-[112px_minmax(0,1fr)] max-[719px]:items-center max-[719px]:gap-x-3.5",
      media: "aspect-[3/2] max-[719px]:aspect-[4/3]",
      head: "min-[720px]:mt-4",
      title: "text-[17px] min-[720px]:text-[20px]",
      rest: "max-[719px]:col-span-2",
    },
  }[size];
  return (
    <article data-project-card className={`project-card ${layout.card}`}>
      <div data-card-media className={`project-media ${layout.media}`}>
        <Visual visual={p.cover} />
      </div>
      <div className={layout.head}>
        <OpenTitle project={p} className={`leading-[1.3] ${layout.title}`} />
        <p className="text-[15px] text-muted">{p.kind}</p>
      </div>
      <div className={layout.rest}>
        {p.brief && (
          <>
            <p className="mt-2 text-[15px] leading-[1.55]">{p.brief.result}</p>
            <Fold label={`${ui.briefLabels.problem} · ${ui.briefLabels.role}`} about={p.title} className="project-links text-[15px]">
              <dl className="space-y-2 leading-[1.5]">
                {(["problem", "role"] as const).map((k) => (
                  <div key={k}>
                    <dt className="font-semibold">{ui.briefLabels[k]}</dt>
                    <dd className="text-muted">{p.brief![k]}</dd>
                  </div>
                ))}
              </dl>
            </Fold>
          </>
        )}
        {/* the project's public page: its website or its GitHub repository */}
        {p.cta && (
          <div className="project-links mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <SiteLink project={p} />
            <ApkLink project={p} />
            <RepoLink project={p} />
            {p.cta.note && <p className="text-[13px] leading-[1.4] text-muted">{p.cta.note}</p>}
          </div>
        )}
      </div>
    </article>
  );
}

/** What the app runs on, and the version the button downloads. `short`: phones and tablets see it without the devices; the section already says these are Android apps. */
function Runs({ project: p, short }: { project: Project; short?: boolean }) {
  const { ui } = useSite();
  if (!p.download) return null;
  return (
    <p className={`text-[13px] leading-[1.5] text-muted ${short ? "min-[768px]:max-[819px]:text-[12px]" : "min-[1024px]:text-[14px]"}`}>
      <span className={short ? "max-[1239px]:hidden" : ""}>
        <span className="inline-block">{ui.android.devices}</span> <span aria-hidden>·</span>{" "}
      </span>
      <span className="inline-block">{ui.android.min.replace("{v}", p.download.minAndroid)}</span>{" "}
      <span className="inline-block">
        <span aria-hidden>·</span> {p.download.version}
      </span>{" "}
      {!p.download.href && (
        <span className="inline-block">
          <span aria-hidden>·</span> {ui.android.private}
        </span>
      )}
    </p>
  );
}

/** The first Android app, large: why it exists, what it does and its links. */
function FeaturedApp({ project: p }: { project: Project }) {
  const { ui } = useSite();
  return (
    <article data-project-card className="project-card grid items-center gap-x-10 gap-y-6 roomy:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] max-[1023px]:roomy:grid-cols-2 max-[1023px]:gap-x-6">
      <div data-card-media className="project-media aspect-[3/2]">
        <Visual visual={p.cover} />
      </div>
      <div>
        <div className="flex items-center gap-4">
          <AppIcon project={p} className="h-14 w-14" />
          <div>
            <OpenTitle project={p} className="text-[24px] leading-[1.25] min-[1024px]:text-[28px]" />
            <p className="text-muted">{p.kind}</p>
          </div>
        </div>
        <Runs project={p} />
        <p className="mt-4 text-[14px] font-semibold text-accent">{ui.android.why}</p>
        <p>{p.why}</p>
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[15px] leading-[1.55] text-muted">{p.features?.map((f) => <li key={f}>{f}</li>)}</ul>
        <AppLinks project={p} className="project-links mt-6" />
      </div>
    </article>
  );
}

/**
 * Picture above the text. On phones a row: an app shows its icon and a download button (its
 * GitHub link is in the sheet), another project a small picture and its links.
 */
function SmallCard({ project: p }: { project: Project }) {
  const app = !!p.download;
  return (
    <article
      data-project-card
      className={`project-card max-[639px]:grid max-[639px]:items-center max-[639px]:gap-x-3.5 ${app ? "max-[639px]:grid-cols-[minmax(0,1fr)_auto]" : "max-[639px]:grid-cols-[112px_minmax(0,1fr)]"}`}
    >
      <div data-card-media className={`project-media aspect-[3/2] ${app ? "max-[639px]:hidden" : "max-[639px]:aspect-[4/3]"}`}>
        <Visual visual={p.cover} />
      </div>
      <div className="flex min-w-0 items-center gap-3.5 min-[640px]:mt-4">
        <AppIcon project={p} className="h-[52px] w-[52px] min-[640px]:h-11 min-[640px]:w-11" />
        <div className="min-w-0">
          <OpenTitle project={p} className="text-[17px] leading-[1.3] min-[1024px]:text-[18px]" />
          <p className="text-[14px] leading-[1.4] text-muted sm:text-[15px]">{p.kind}</p>
        </div>
      </div>
      {p.why && <p className="mt-3 text-[15px] leading-[1.5] max-[639px]:hidden">{p.why}</p>}
      {!app && p.cta && (
        <div className="project-links flex flex-wrap items-center gap-2 max-[639px]:col-start-2 max-[639px]:mt-2 min-[640px]:mt-3">
          <SiteLink project={p} />
          <RepoLink project={p} />
        </div>
      )}
      <div className={app ? "max-[639px]:contents" : "hidden"}>
        <AppLinks project={p} compact className="project-links min-[640px]:mt-3" />
        <div className="max-[639px]:col-span-2 max-[639px]:pl-[66px] min-[640px]:mt-3">
          <Runs project={p} short />
        </div>
      </div>
    </article>
  );
}
