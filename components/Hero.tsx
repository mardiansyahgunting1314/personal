"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { asset } from "@/lib/asset";
import { IconClose } from "./Icons";
import { LangSwitch } from "./LangSwitch";
import { RichText } from "./RichText";
import { useSite } from "./SiteProvider";
import { useModal } from "./useModal";

/** Name, photo and the one-line offer up top, with the two next steps: the case study, or an email. */
export function Hero() {
  const { name, role, status, hero, contact, ui } = useSite();
  const mailto = `mailto:${contact.email}`;
  const [photoOpen, setPhotoOpen] = useState(false);

  return (
    <section id="about" className="content-width pt-24 sm:pt-32">
      <div className="flex items-start justify-between gap-6">
        <div className="stagger-in flex items-center gap-3">
          <button type="button" onClick={() => setPhotoOpen(true)} aria-label={name} className="shrink-0 cursor-zoom-in rounded-full transition-transform duration-300 hover:scale-105">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/profile.webp")} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover grayscale-[15%]" />
          </button>
          <div>
            <h1 className="text-[18px] leading-[1.35]">{name}</h1>
            <span className="block leading-[1.35] text-muted">{role}</span>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <a
            href={mailto}
            className="group stagger-in relative flex items-center gap-2 text-[16px] leading-[1.35]"
            style={{ animationDelay: "80ms" }}
            aria-label={`${status.label} — ${status.note}`}
          >
            <span className="status-dot" />
            <span className="whitespace-nowrap">{status.label}</span>
            <span className="pointer-events-none absolute right-0 top-[calc(100%+10px)] z-10 translate-y-1 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[14px] text-bg opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
              {status.note}
            </span>
          </a>
          <LangSwitch className="stagger-in" />
        </div>
      </div>

      <div className="hero-fog mt-20 sm:mt-24">
        <p className="max-w-[540px] text-[26px] leading-[1.25] sm:text-[30px]">
          <RichText segs={hero} animate />
        </p>
        <p className="stagger-in mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[17px]" style={{ animationDelay: "240ms" }}>
          <a href="#case-study" className="hand-link">
            {ui.cta.caseStudy}
          </a>
          <a href={mailto} className="hand-link">
            {ui.cta.email}
          </a>
        </p>
      </div>
      {photoOpen && <PhotoViewer name={name} closeLabel={ui.close} onClose={() => setPhotoOpen(false)} />}
    </section>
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
      <button onClick={onClose} aria-label={closeLabel} className="sheet-close">
        <IconClose size={16} />
      </button>
    </div>,
    document.body,
  );
}
