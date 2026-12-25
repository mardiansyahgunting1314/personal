"use client";

import type { ComponentProps } from "react";
import type { Project } from "@/content/types";
import { AppLinks } from "./AppLinks";
import { CardRail } from "./CardRail";
import { IconExternal } from "./Icons";
import { Reveal } from "./Reveal";
import { RichText } from "./RichText";
import { SectionHeader } from "./SectionHeader";
import { useSheet } from "./SheetProvider";
import { useSite } from "./SiteProvider";
import { SwipeHint } from "./SwipeHint";
import { Visual } from "./visuals/Visual";

/** Three rails: professional work (each card says problem, my role, result), Android apps with their APK, then other personal projects ending in a GitHub card. */
export function Projects() {
  const { projects, productsLine, ui } = useSite();
  const work = projects.filter((p) => p.group === "work");
  const android = projects.filter((p) => p.group === "android");
  const personal = projects.filter((p) => p.group === "personal");

  return (
    <section id="projects" className="content-width section-gap">
      <SectionHeader title={ui.sections.projects} />
      <Reveal>
        <p className="max-w-[540px] text-[24px] leading-[1.3] sm:text-[26px]">
          <RichText segs={productsLine} />
        </p>
      </Reveal>
      <ProjectRail title={ui.projectGroups.work} items={work} />
      <ProjectRail title={ui.projectGroups.android} intro={ui.android.intro} items={android} />
      <ProjectRail title={ui.projectGroups.personal} items={personal} withMore />
    </section>
  );
}

function ProjectRail({ title, intro, items, withMore = false }: { title: string; intro?: string; items: Project[]; withMore?: boolean }) {
  const { moreProjectsHref, ui } = useSite();
  const { open } = useSheet();
  if (!items.length && !withMore) return null;
  const cards: ComponentProps<typeof CardRail>["items"] = items.map((p) => ({
    key: p.slug,
    label: `${p.title}, ${p.kind}`,
    actions: p.download && <AppLinks project={p} />,
    node: (
      <>
        <span data-card-media className={`relative block aspect-[3/2] overflow-hidden rounded-lg ${p.portrait ? "" : "bg-tile"}`}>
          <Visual visual={p.cover} bare={p.portrait} />
        </span>
        <span className="card-foot mt-3 flex items-baseline justify-between gap-4 text-[16px]">
          <span>{p.title}</span>
          <span className="text-right text-muted">{p.download ? ui.android.devices : p.kind}</span>
        </span>
        {p.download && (
          <span className="card-foot mt-1 flex items-baseline justify-between gap-4 text-[15px] text-muted">
            <span>{p.kind}</span>
            <span className="text-right">{ui.android.min.replace("{v}", p.download.minAndroid)}</span>
          </span>
        )}
        {p.brief && (
          <span className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-left text-[15px] leading-[1.45]">
            {(["problem", "role", "result"] as const).map((k) => (
              <span key={k} className="contents">
                <span>{ui.briefLabels[k]}</span>
                <span className="text-muted">{p.brief![k]}</span>
              </span>
            ))}
          </span>
        )}
      </>
    ),
  }));
  if (withMore)
    cards.push({
      key: "more",
      label: `${ui.moreProjects} (${ui.opensNewTab})`,
      node: (
        <>
          <span data-card-media className="relative grid aspect-[3/2] place-items-center overflow-hidden rounded-lg bg-tile px-8 text-center">
            <span className="text-[22px] leading-snug">{ui.moreProjects}</span>
          </span>
          <span className="card-foot mt-3 flex items-baseline justify-between text-[16px]">
            <span>GitHub</span>
            <IconExternal size={15} className="text-muted" />
          </span>
        </>
      ),
    });

  return (
    <Reveal className="mt-14">
      <h3 className={`${intro ? "mb-2" : "mb-6"} text-[18px] leading-7`}>{title}</h3>
      {intro && <p className="text-muted">{intro}</p>}
      <CardRail
        label={title}
        cardW="min(540px, 84vw)"
        onOpen={(i, el) => {
          if (i === items.length) {
            window.open(moreProjectsHref, "_blank", "noopener,noreferrer");
            return;
          }
          open({ type: "project", slug: items[i].slug }, el.querySelector<HTMLElement>("[data-card-media]") ?? el);
        }}
        items={cards}
      />
      {cards.length > 1 && <SwipeHint text={ui.swipeHint.projects} />}
    </Reveal>
  );
}
