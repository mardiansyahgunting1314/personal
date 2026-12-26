"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { Artifact } from "@/content/types";
import { SectionHeader } from "./SectionHeader";
import { useSite } from "./SiteProvider";

const PhotoMap = lazy(() => import("./PhotoMap").then((m) => ({ default: m.PhotoMap })));

/**
 * "Places". The map, with its coastlines and code, loads when the reader comes near. Until then
 * (and without JavaScript) a stage of the same size and the list of places stand in, so nothing moves.
 */
export function MapSection() {
  const { artifacts, ui } = useSite();
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "1400px 0px" },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <section id="map" ref={ref} className="section-gap">
      <div className="content-width">
        <SectionHeader title={ui.sections.map} />
        <p className="max-w-[62ch] text-muted">{ui.map.hint}</p>
      </div>
      <div className="content-width mt-6">{near ? <Suspense fallback={<Standin artifacts={artifacts} />}>{<PhotoMap />}</Suspense> : <Standin artifacts={artifacts} />}</div>
    </section>
  );
}

function Standin({ artifacts }: { artifacts: Artifact[] }) {
  const n = new Map<string, number>();
  for (const a of artifacts) n.set(a.place.name, (n.get(a.place.name) ?? 0) + 1);
  return (
    <>
      <div className="map-stage" />
      <ul className="map-chips">
        {[...n]
          .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
          .map(([name, count]) => (
            <li key={name}>
              <span className="map-chip">
                {name}
                <span className="tabular-nums text-muted">{count}</span>
              </span>
            </li>
          ))}
      </ul>
    </>
  );
}
