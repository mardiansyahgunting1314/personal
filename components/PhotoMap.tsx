"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { equatorY, MAP, type MapFrameKey, type PlaceKey } from "@/content/places";
import type { Artifact, Lang } from "@/content/types";
import { cluster } from "@/lib/mapCluster";
import { photoCount, placeLabel } from "@/lib/place";
import { Lightbox } from "./DiveGallery";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { useSite } from "./SiteProvider";

/**
 * "Places": a hand-inked map of where the field photos were taken — Indonesia, plus
 * India and Uganda as small insets. Pins carry a photo count; a pin or a place in the
 * list below opens the gallery's lightbox with just that place's photos.
 */
export function PhotoMap() {
  const { artifacts, lang, ui } = useSite();
  const [hovered, setHovered] = useState<PlaceKey | null>(null);
  const [view, setView] = useState<{ keys: PlaceKey[]; index: number } | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const counts = useMemo(() => {
    const m = new Map<PlaceKey, number>();
    for (const a of artifacts) m.set(a.place.key, (m.get(a.place.key) ?? 0) + 1);
    return m;
  }, [artifacts]);
  const names = useMemo(() => new Map(artifacts.map((a) => [a.place.key, a.place])), [artifacts]);
  const places = useMemo(() => [...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)! || names.get(a)!.name.localeCompare(names.get(b)!.name)), [counts, names]);
  const items = useMemo(() => (view ? artifacts.filter((a) => view.keys.includes(a.place.key)) : []), [artifacts, view]);

  const open = useCallback((keys: PlaceKey[], el: HTMLElement) => {
    openerRef.current = el;
    setView({ keys, index: 0 });
  }, []);
  const close = useCallback(() => {
    setView(null);
    requestAnimationFrame(() => openerRef.current?.focus({ preventScroll: true }));
  }, []);

  const pins = { counts, names, hovered, active: view?.keys ?? [], onOpen: open, lang, label: ui.map };

  return (
    <section id="map" className="section-gap overflow-x-clip">
      <div className="content-width">
        <SectionHeader title={ui.sections.map} id="map" />
        <p className="max-w-[480px] text-muted">{ui.map.hint}</p>
      </div>
      <Reveal className="mx-auto mt-10 w-[min(1040px,94vw)]">
        <MapView frame="main" equator={ui.map.equator} {...pins} />
        {/* below the map: the two insets, then every place as a list (beside the insets on wide screens) */}
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
          <div className="flex shrink-0 justify-center gap-4 sm:justify-start">
            {(["india", "uganda"] as const).map((frame, i) => (
              <figure key={frame} className="w-[min(200px,43vw)] rounded-xl bg-tile p-3">
                <MapView frame={frame} tip={i ? "end" : "start"} {...pins} />
                <figcaption className="mt-2 text-center text-[15px] text-muted">{ui.map.countries[frame]}</figcaption>
              </figure>
            ))}
          </div>
          <ul className="flex flex-wrap content-start gap-2 lg:pt-1" aria-label={ui.sections.map}>
            {places.map((key) => {
              const n = counts.get(key)!;
              return (
                <li key={key}>
                  <button
                    type="button"
                    className={`map-chip ${hovered === key ? "is-hot" : ""}`}
                    aria-label={`${placeLabel(names.get(key)!, lang)} — ${photoCount(ui.map, n)}`}
                    onMouseEnter={() => setHovered(key)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(key)}
                    onBlur={() => setHovered(null)}
                    onClick={(e) => open([key], e.currentTarget)}
                  >
                    {names.get(key)!.name}
                    <span className="tabular-nums text-muted">{n}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
      {view && items.length > 0 && <Lightbox items={items} labels={ui} index={view.index} onChange={(index) => setView({ ...view, index })} onClose={close} />}
    </section>
  );
}

type PinProps = {
  counts: Map<PlaceKey, number>;
  names: Map<PlaceKey, Artifact["place"]>;
  hovered: PlaceKey | null;
  active: PlaceKey[];
  onOpen: (keys: PlaceKey[], el: HTMLElement) => void;
  lang: Lang;
  label: { photo: string; photos: string };
};

/** One frame of the map: inked outlines in an SVG, pins as real buttons laid over it. */
function MapView({ frame, equator, tip, counts, names, hovered, active, onOpen, lang, label }: PinProps & { frame: MapFrameKey; equator?: string; tip?: "start" | "end" }) {
  const f = MAP[frame];
  const ref = useRef<HTMLDivElement>(null);
  // a server-side guess at the rendered width; measured for real once mounted
  const [width, setWidth] = useState(frame === "main" ? 960 : 176);
  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(([e]) => e.contentRect.width > 0 && setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const spots = useMemo(() => cluster(frame, counts, width / f.width), [frame, counts, width, f.width]);
  const eq = equator ? equatorY(frame) : null;
  const filter = `map-ink-${frame}`;

  return (
    <div ref={ref} className="relative" style={{ aspectRatio: `${f.width} / ${f.height}` }}>
      <svg viewBox={`0 0 ${f.width} ${f.height}`} className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          {/* a little wobble, so coastlines read as drawn by hand like the rest of the page */}
          <filter id={filter} x="-2%" y="-2%" width="104%" height="104%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed={7} />
            <feDisplacementMap in="SourceGraphic" scale={frame === "main" ? 2.4 : 3} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        {eq !== null && <path d={`M0 ${eq}H${f.width}`} className="map-equator" vectorEffect="non-scaling-stroke" />}
        <g filter={`url(#${filter})`}>
          {f.land.map((l) => (
            <path key={l.id} d={l.d} className={l.home ? "map-home" : "map-land"} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      </svg>
      {eq !== null && (
        <span className="pointer-events-none absolute left-1 hidden -translate-y-full pb-0.5 text-[12px] text-muted sm:block" style={{ top: `${(eq / f.height) * 100}%` }}>
          {equator} · 0°
        </span>
      )}
      {spots.map((s) => {
        const place = s.keys.map((k) => names.get(k)!);
        const text = `${place.map((p) => (s.keys.length > 1 ? p.name : placeLabel(p, lang))).join(" · ")} — ${photoCount(label, s.count)}`;
        const x = s.x / f.width;
        const align = tip ?? (x < 0.3 ? "start" : x > 0.7 ? "end" : "center");
        const on = active.some((k) => s.keys.includes(k)) || (hovered !== null && s.keys.includes(hovered));
        return (
          <button
            key={s.keys.join("+")}
            type="button"
            className={`map-pin ${on ? "is-hot" : ""}`}
            data-tip={align}
            style={{ left: `${x * 100}%`, top: `${(s.y / f.height) * 100}%` }}
            aria-label={text}
            onClick={(e) => onOpen(s.keys, e.currentTarget)}
          >
            <span className="tabular-nums">{s.count}</span>
            <span className="map-tip" aria-hidden>
              {text}
            </span>
          </button>
        );
      })}
    </div>
  );
}
