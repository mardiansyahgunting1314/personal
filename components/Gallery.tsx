"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { SectionHeader } from "./SectionHeader";
import { useSite } from "./SiteProvider";

const photos = () => import("./DiveGallery");
const DiveGallery = lazy(() => photos().then((m) => ({ default: m.DiveGallery })));
const Lightbox = lazy(() => photos().then((m) => ({ default: m.Lightbox })));

const WIDE = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * Field photos. The page ships a short mosaic with a "show all" button, which phones, tablets and
 * visitors who prefer less motion keep; wide screens swap it for the scroll-through "dive".
 */
export function Gallery() {
  const { ui } = useSite();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = matchMedia(WIDE);
    // the code first, then the swap: the mosaic stands until the dive can take its place
    const update = () => (mq.matches ? photos().then(() => setWide(mq.matches), () => {}) : setWide(false));
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return (
    <section id="gallery" className="section-gap">
      <div className="content-width">
        <SectionHeader title={ui.sections.gallery} />
        {!wide && <Mosaic />}
      </div>
      {wide && (
        <Suspense>
          <DiveGallery />
        </Suspense>
      )}
    </section>
  );
}

function Mosaic() {
  const { artifacts: items, ui } = useSite();
  const [all, setAll] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  // the preview takes photos from across the years, not just the newest role; the rest follow in order
  const step = Math.max(1, Math.floor(items.length / 6));
  const first = items.map((_, i) => i).filter((i) => i % step === 0).slice(0, 6);
  const order = [...first, ...items.map((_, i) => i).filter((i) => !first.includes(i))];
  return (
    <>
      <div id="gallery-photos" className={`mosaic ${all ? "is-open" : ""}`}>
        {order.map((i) => {
          const it = items[i];
          return (
            <button key={i} type="button" data-photo aria-label={`${it.caption} — ${it.title}, ${it.kind}, ${it.place.name}`} onClick={() => setLightbox(i)}>
              {it.visual.kind === "image" && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={it.visual.src} srcSet={it.visual.srcSet} sizes="(min-width: 640px) 25vw, 34vw" alt="" loading="lazy" />
              )}
            </button>
          );
        })}
      </div>
      {!all && (
        <button type="button" className="mosaic-more btn btn-quiet mt-5 max-sm:w-full" aria-controls="gallery-photos" aria-expanded={false} onClick={() => setAll(true)}>
          {ui.allPhotos.replace("{n}", String(items.length))}
        </button>
      )}
      {lightbox !== null && (
        <Suspense>
          <Lightbox items={items} labels={ui} index={lightbox} onChange={setLightbox} onClose={() => setLightbox(null)} />
        </Suspense>
      )}
    </>
  );
}
