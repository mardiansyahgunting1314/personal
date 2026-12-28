"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { asset } from "@/lib/asset";
import type { Project } from "@/content/types";
import { CvMenu } from "./CvMenu";
import { IconArrow, IconClose } from "./Icons";
import { RichText } from "./RichText";
import { useSheet } from "./SheetProvider";
import { useSite } from "./SiteProvider";
import { SocialLinks } from "./SocialLinks";
import { useModal } from "./useModal";
import { Visual } from "./visuals/Visual";

/** Who, for whom, what to click; three numbers; and two real apps beside them. */
export function Hero() {
  const { name, role, headline, hero, contact, projects, ui } = useSite();
  const [photoOpen, setPhotoOpen] = useState(false);
  const [title, work] = role.split(" · ");
  const facts = [
    { label: ui.facts.since, value: "2019" },
    { label: ui.facts.sessions, value: "50+" }, // the case study's figure
    { label: ui.facts.apps, value: String(projects.filter((p) => p.download?.href).length) },
  ];

  return (
    <section id="about" className="content-width grid items-center gap-x-12 gap-y-7 tablet:gap-x-8 tablet:gap-y-7 tablet:pt-7 pt-7 sm:gap-y-10 sm:pt-10 roomy:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      <div>
        <div className="rise-in flex items-center gap-4">
          <button type="button" onClick={() => setPhotoOpen(true)} aria-label={name} className="shrink-0 cursor-zoom-in rounded-2xl transition-transform duration-200 hover:scale-[1.03]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/profile.webp")} alt="" width={320} height={400} className="h-[100px] w-[80px] rounded-2xl object-cover sm:h-[120px] sm:w-[96px]" />
          </button>
          <div>
            <h1 className="text-[20px] leading-[1.3] sm:text-[22px]">{name}</h1>
            {/* title and what it means: one line each where there is room */}
            <p className="mt-1 text-[15px] leading-[1.45] text-muted">
              <span className="sm:block">{title}</span>
              <span className="sm:hidden"> · </span>
              <span className="sm:block">{work}</span>
            </p>
          </div>
        </div>

        <p className="rise-in mt-7 text-pretty text-[clamp(28px,3.4vw,43px)] font-bold leading-[1.14] tracking-[-0.018em] [word-spacing:0.08em]" style={{ animationDelay: "60ms" }}>
          <Headline text={headline} />
        </p>
        <p className="rise-in mt-5 max-w-[58ch] text-[17px] text-muted sm:text-[18px]" style={{ animationDelay: "120ms" }}>
          <RichText segs={hero} />
        </p>
        {/* phone and tablet: two full rows, the case study with the two icons, then email and CV; laptop: one row, as the bar has the email */}
        <div className="rise-in relative z-10 mt-7 flex flex-wrap gap-2 min-[640px]:max-[1239px]:max-w-[440px]" style={{ animationDelay: "180ms" }}>
          <a href="#case-study" className="btn btn-primary max-[1239px]:grow max-[1239px]:!px-4 min-[768px]:max-[819px]:!px-2">
            {ui.cta.caseStudy}
            <IconArrow size={16} className="rotate-90" />
          </a>
          <a href={`mailto:${contact.email}`} className="btn btn-quiet order-1 w-[calc(50%-4px)] !px-2 laptop:hidden">
            {ui.cta.email}
          </a>
          <CvMenu className="max-[1239px]:order-1 max-[1239px]:w-[calc(50%-4px)]" />
          <div className="flex gap-2">
            <SocialLinks />
          </div>
        </div>
      </div>

      <HeroDevices />

      <dl className="rise-in grid grid-cols-3 gap-x-4 border-t border-line pt-6 sm:gap-x-12 roomy:col-span-2" style={{ animationDelay: "240ms" }}>
        {facts.map((f) => (
          <div key={f.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 max-w-[26ch] text-[13px] leading-[1.4] text-muted sm:text-[15px]">{f.label}</dt>
            <dd className="text-[28px] font-bold leading-[1.1] tabular-nums tracking-[-0.02em] sm:text-[36px]">{f.value}</dd>
          </div>
        ))}
      </dl>
      {photoOpen && <PhotoViewer name={name} closeLabel={ui.close} onClose={() => setPhotoOpen(false)} />}
    </section>
  );
}

/** [[ ]] sets a few words in handwriting: the page's one flourish. */
function Headline({ text }: { text: string }) {
  const [before, hand, after] = text.split(/\[\[|\]\]/);
  return (
    <>
      {before}
      <span className="whitespace-nowrap font-hand font-normal tracking-normal text-accent">{hand}</span>
      {after}
    </>
  );
}

/** A work app (AKAR) on a phone in front of a personal one (NANDUR) on a tablet; the names below open their sheets. */
function HeroDevices() {
  const { projects } = useSite();
  const { open } = useSheet();
  const phone = projects.find((p) => p.slug === "akar-dmrv");
  const tablet = projects.find((p) => p.slug === "nandur");
  if (!phone || tablet?.cover.kind !== "devices") return null;
  const label = (p: Project) => (
    <button type="button" className="hand-link inline-flex min-h-11 items-center" onClick={(e) => open({ type: "project", slug: p.slug }, e.currentTarget)}>
      {p.title}
    </button>
  );
  const drift = (y: string) => ({ ["--drift" as string]: y }) as CSSProperties;
  return (
    <div className="rise-in" style={{ animationDelay: "120ms" }}>
      <div className="relative mx-auto aspect-[11/10] w-full max-w-[540px]">
        <div className="drift absolute left-0 top-[6%] aspect-[16/11] w-[90%]" style={drift("-14px")}>
          <Visual bare visual={{ kind: "tablet", src: tablet.cover.tablet, alt: tablet.title, ratio: tablet.cover.tabletRatio }} />
        </div>
        <div className="drift absolute bottom-0 right-0 aspect-[1/2] h-[84%]" style={drift("18px")}>
          <Visual bare visual={phone.gallery[0].visual} />
        </div>
      </div>
      <p className="mt-2 flex items-center justify-center gap-3 text-[14px] text-muted">
        {label(tablet)} <span aria-hidden>·</span> {label(phone)}
      </p>
    </div>
  );
}

/** The profile photo, full size; Escape, the close button or a click outside closes it. */
function PhotoViewer({ name, closeLabel, onClose }: { name: string; closeLabel: string; onClose: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  useModal(boxRef, true);

  useEffect(() => {
    boxRef.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    document.documentElement.classList.add("has-sheet");
    return () => {
      removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("has-sheet");
    };
  }, [onClose]);

  return createPortal(
    <div
      ref={boxRef}
      role="dialog"
      aria-modal="true"
      aria-label={name}
      className="fixed inset-0 z-[65] grid place-items-center"
      style={{ background: "color-mix(in srgb, var(--bg) 88%, transparent)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", animation: "lightboxFade 300ms ease-out" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/images/profile-large.webp")}
        alt={name}
        width={1200}
        height={1200}
        className="h-auto w-[min(86vw,72vh)] rounded-xl bg-tile object-cover shadow-[var(--shadow-float)]"
        style={{ animation: "lightboxIn 450ms var(--ease-out)" }}
      />
      <button onClick={onClose} aria-label={closeLabel} className="glass-btn sheet-close">
        <IconClose size={16} />
      </button>
    </div>,
    document.body,
  );
}
