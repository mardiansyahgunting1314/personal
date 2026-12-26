"use client";

import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { COUNTRY_LABELS, LAND, placePoint, WORLD, type CountryKey, type PlaceKey, type Point } from "@/content/places";
import type { Artifact } from "@/content/types";
import { boundsOf, clampView, cluster, easeInOut, fit, flight, placeAt, placeCard, splitZoom, toScreen, viewBox, zoomAround, type Group, type Size, type View } from "@/lib/mapView";
import { photoCount, placeLabel } from "@/lib/place";
import { Lightbox } from "./DiveGallery";
import { IconArrow, IconClose, IconFit, IconPin } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { useSite } from "./SiteProvider";

const PIN_H = 56; // a pin's height: its tip sits on the place
const PIN_W = 46;
const GAP = 54; // pins closer than this (px) share one
const K_MAX = 18; // deepest zoom: 180 px per degree
const K_OPEN = 3; // opening a place zooms in at least this far…
const K_OPEN_MAX = 8; // …and at most this far: closer, 1:50m coastlines turn blocky (neighbours then open together)
const K_DETAIL = 1.4; // detailed coastlines from here on
const K_LABELS = 2.4; // country names fade out past this
const PAD = { top: PIN_H + 28, right: 90, bottom: 40, left: 90 }; // room for pins, labels and the zoom buttons
const CARD_W = 300;
const CARD_H = 350; // a first guess at the card's height; the card is measured once shown
const CARD_GAP = 14; // between a pin and its card

type PlaceInfo = { key: PlaceKey; point: Point; count: number; photos: Artifact[] };
type Open = { keys: PlaceKey[]; index: number };
type Gesture = { kind: "drag"; from: Point; view: View; moved: boolean } | { kind: "pinch"; dist: number; mid: Point; view: View };

/** Zoomed all the way out the map still fills the stage, so its drawn edges never show. */
const kMin = (s: Size) => Math.max(s.w / (WORLD.x1 - WORLD.x0), s.h / (WORLD.y1 - WORLD.y0));
const clamp = (v: View, s: Size) => clampView(v, s, WORLD, kMin(s), K_MAX);
/** Where the word "Equator" is written: the open Indian Ocean (world x of 66° E). */
const EQUATOR_LABEL_X = 660;
/** The photo card docks to the bottom of the map on narrow screens; wider ones keep it beside its pin. */
const docked = (s: Size) => s.w < 600;
/** Screen positions to the hundredth of a pixel, so the server's HTML and the browser's first render agree. */
const r2 = (p: Point): Point => ({ x: Math.round(p.x * 100) / 100, y: Math.round(p.y * 100) / 100 });

/**
 * "Places": an interactive map of where the field photos were taken. Pins show a photo from
 * each place; nearby pins merge and split as you zoom. A pin flies the map there and opens a
 * card with that place's photos; the card opens the gallery's lightbox for a closer look.
 * Drag or pinch to move, Ctrl/⌘ + scroll or the buttons to zoom, arrow keys when focused.
 */
export function PhotoMap() {
  const { artifacts, lang, ui } = useSite();
  const t = ui.map;

  const places = useMemo<PlaceInfo[]>(() => {
    const m = new Map<PlaceKey, Artifact[]>();
    for (const a of artifacts) m.set(a.place.key, [...(m.get(a.place.key) ?? []), a]);
    return [...m].map(([key, photos]) => ({ key, point: placePoint(key), count: photos.length, photos }));
  }, [artifacts]);
  const byKey = useMemo(() => new Map(places.map((p) => [p.key, p])), [places]);
  const pins = useMemo(() => places.map(({ key, point, count }) => ({ key, point, count })), [places]);
  // the opening view: every place if they fit on screen, otherwise Indonesia, where most photos are
  const home = useCallback(
    (s: Size) => {
      const all = fit(boundsOf(places.map((p) => p.point)), s, PAD);
      const v = all.k >= kMin(s) ? all : fit(boundsOf(places.filter((p) => p.point.x > 950).map((p) => p.point)), s, PAD);
      return clamp(v, s);
    },
    [places],
  );
  const photosOf = useCallback((keys: PlaceKey[]) => keys.flatMap((k) => byKey.get(k)!.photos), [byKey]);
  const centre = useCallback(
    (keys: PlaceKey[]): Point => {
      const ps = keys.map((k) => byKey.get(k)!);
      const n = ps.reduce((s, p) => s + p.count, 0);
      return { x: ps.reduce((s, p) => s + p.point.x * p.count, 0) / n, y: ps.reduce((s, p) => s + p.point.y * p.count, 0) / n };
    },
    [byKey],
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size>({ w: 1040, h: 560 }); // a server-side guess, measured once mounted
  const sizeRef = useRef(size);
  const [view, setView] = useState<View>(() => home({ w: 1040, h: 560 }));
  const viewRef = useRef(view);
  const [settledK, setSettledK] = useState(view.k); // clustering follows the zoom once it comes to rest
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState<Open | null>(null);
  const [cardShown, setCardShown] = useState(false);
  const [cardH, setCardH] = useState(CARD_H);
  const cardHRef = useRef(CARD_H);
  const [big, setBig] = useState<number | null>(null);
  const [hot, setHot] = useState<PlaceKey | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const anim = useRef(0);
  const touched = useRef(false);
  const reduce = useRef(false);
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef<Gesture | null>(null);
  const settleTimer = useRef(0);

  const commit = useCallback((v: View, settle: boolean) => {
    viewRef.current = v;
    setView(v);
    if (settle) setSettledK(v.k);
  }, []);
  const settleSoon = useCallback(() => {
    clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => setSettledK(viewRef.current.k), 160);
  }, []);

  /** Animated camera move (the "fly-to"): long trips zoom out, travel and zoom back in. */
  const flyTo = useCallback(
    (target: View, done?: () => void, minMs = 420) => {
      cancelAnimationFrame(anim.current);
      const s = sizeRef.current;
      const to = clamp(target, s);
      const from = viewRef.current;
      const m = Math.max(s.w, s.h);
      const f = flight([from.x, from.y, m / from.k], [to.x, to.y, m / to.k]);
      const duration = reduce.current ? 0 : Math.min(1700, Math.max(minMs, f.duration * 0.85));
      const t0 = performance.now();
      const step = (now: number) => {
        const p = duration ? Math.min(1, (now - t0) / duration) : 1;
        if (p < 1) {
          const [x, y, w] = f.at(easeInOut(p));
          commit(clamp({ x, y, k: m / w }, s), false);
          anim.current = requestAnimationFrame(step);
        } else {
          commit(to, true);
          done?.();
        }
      };
      anim.current = requestAnimationFrame(step);
    },
    [commit],
  );

  // measure the stage; the first measurement frames every place
  useEffect(() => {
    reduce.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = stageRef.current!;
    const ro = new ResizeObserver(([e]) => {
      const s = { w: e.contentRect.width, h: e.contentRect.height };
      if (!s.w || !s.h) return;
      sizeRef.current = s;
      setSize(s);
      commit(touched.current ? clamp(viewRef.current, s) : home(s), true);
      setReady(true);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(anim.current);
      clearTimeout(settleTimer.current);
    };
  }, [commit, home]);

  const closeCard = useCallback(() => {
    setOpen(null);
    setCardShown(false);
    const el = openerRef.current;
    openerRef.current = null;
    if (el?.isConnected) el.focus({ preventScroll: true });
  }, []);

  /** Fly to a place, close enough that its pin stands alone if it can, then open its photos. */
  const openPlace = useCallback(
    (key: PlaceKey, opener: HTMLElement | null) => {
      touched.current = true;
      const s = sizeRef.current;
      const p = byKey.get(key)!;
      const need = Math.max(0, ...places.filter((q) => q.key !== key).map((q) => splitZoom([p.point, q.point], GAP)).filter((k) => k <= K_OPEN_MAX));
      const k = Math.min(K_MAX, Math.max(viewRef.current.k, K_OPEN, need));
      // places that still share a pin at that zoom (e.g. two spots in Bali) open together
      const group = cluster(pins, k, GAP).find((g) => g.keys.includes(key))!;
      const photos = photosOf(group.keys);
      openerRef.current = opener;
      setCardShown(false);
      setOpen({ keys: group.keys, index: Math.max(0, photos.findIndex((a) => a.place.key === key)) });
      // where the pin should land: docked card below it; room above it for the card; or, on a short map, the card beside it (the pair centred)
      const at = docked(s)
        ? { x: s.w / 2, y: Math.max(PIN_H + 16, s.h * 0.34) }
        : s.h * 0.8 - PIN_H - CARD_GAP - cardHRef.current >= 12
          ? { x: s.w / 2, y: s.h * 0.8 }
          : { x: s.w / 2 - (CARD_GAP + CARD_W) / 2, y: s.h / 2 + PIN_H / 2 };
      flyTo(placeAt(centre(group.keys), at, k, s), () => setCardShown(true), 600);
    },
    [byKey, places, pins, photosOf, centre, flyTo],
  );

  /** A merged pin zooms in until its places separate; a single pin (or one that cannot split) opens. */
  const onPin = useCallback(
    (g: Group<PlaceKey>, el: HTMLElement) => {
      touched.current = true;
      if (g.keys.length > 1) {
        // zoom until every pair that can stand apart does; pairs too close even at K_MAX (Samboja Lestari and Balikpapan) stay merged
        const pts = g.keys.map((k) => byKey.get(k)!.point);
        const need = Math.max(0, ...pts.flatMap((a, i) => pts.slice(i + 1).map((b) => splitZoom([a, b], GAP))).filter((k) => k <= K_MAX));
        if (need > viewRef.current.k * 1.02) {
          const s = sizeRef.current;
          setOpen(null);
          setCardShown(false);
          flyTo(placeAt(g.point, { x: s.w / 2, y: s.h / 2 + PIN_H / 2 }, Math.min(K_MAX, need * 1.08), s), undefined, 600);
          return;
        }
      }
      openPlace(g.keys[0], el);
    },
    [byKey, flyTo, openPlace],
  );

  const zoomBy = useCallback(
    (factor: number, at?: Point) => {
      touched.current = true;
      const s = sizeRef.current;
      flyTo(zoomAround(viewRef.current, factor, at ?? { x: s.w / 2, y: s.h / 2 }, s), undefined, 320);
    },
    [flyTo],
  );
  const showAll = useCallback(() => {
    setOpen(null);
    setCardShown(false);
    flyTo(home(sizeRef.current), undefined, 600);
  }, [flyTo, home]);

  // Ctrl/⌘ + wheel (and trackpad pinch) zooms; a plain wheel keeps scrolling the page
  useEffect(() => {
    const el = stageRef.current!;
    const onWheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      touched.current = true;
      cancelAnimationFrame(anim.current);
      const r = el.getBoundingClientRect();
      const s = sizeRef.current;
      commit(clamp(zoomAround(viewRef.current, Math.exp(-e.deltaY * 0.01), { x: e.clientX - r.left, y: e.clientY - r.top }, s), s), false);
      settleSoon();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [commit, settleSoon]);

  // Escape closes the photo card (the lightbox handles its own Escape)
  useEffect(() => {
    if (!open || big !== null) return;
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && closeCard();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, big, closeCard]);

  // measure the card before it is painted (and again when a longer caption grows it), so it is placed by its real height
  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!cardShown || !el) return;
    const measure = () => {
      cardHRef.current = el.offsetHeight;
      setCardH(el.offsetHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [cardShown]);

  // the card takes focus when it appears, so keyboard users land on its photo
  useEffect(() => {
    if (cardShown) cardRef.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
  }, [cardShown]);

  /* ── drag to pan, two fingers to pinch-zoom ── */
  const local = (e: { clientX: number; clientY: number }): Point => {
    const r = stageRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const beginGesture = () => {
    const pts = [...pointers.current.values()];
    const v = viewRef.current;
    if (pts.length >= 2) {
      const [a, b] = pts;
      gesture.current = { kind: "pinch", dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, view: v };
    } else gesture.current = pts.length ? { kind: "drag", from: pts[0], view: v, moved: false } : null;
  };
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.pointerType === "mouse" && e.button !== 0) || (e.target as Element).closest("button, .map-card")) return;
    cancelAnimationFrame(anim.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, local(e));
    beginGesture();
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, local(e));
    const g = gesture.current;
    const s = sizeRef.current;
    if (!g) return;
    if (g.kind === "drag") {
      const p = pointers.current.values().next().value!;
      const dx = p.x - g.from.x;
      const dy = p.y - g.from.y;
      if (!g.moved && Math.hypot(dx, dy) < 4) return;
      g.moved = true;
      touched.current = true;
      commit(clamp({ ...g.view, x: g.view.x - dx / g.view.k, y: g.view.y - dy / g.view.k }, s), false);
    } else {
      const [a, b] = [...pointers.current.values()];
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const v = zoomAround(g.view, Math.hypot(a.x - b.x, a.y - b.y) / g.dist, g.mid, s);
      touched.current = true;
      commit(clamp({ ...v, x: v.x - (mid.x - g.mid.x) / v.k, y: v.y - (mid.y - g.mid.y) / v.k }, s), false);
    }
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    const g = gesture.current;
    pointers.current.delete(e.pointerId);
    if (e.type === "pointerup" && g?.kind === "drag" && !g.moved && pointers.current.size === 0 && open) closeCard(); // a plain click on the map
    if (pointers.current.size === 0) {
      gesture.current = null;
      setSettledK(viewRef.current.k);
    } else beginGesture();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    const s = sizeRef.current;
    const v = viewRef.current;
    const pan = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (pan) {
      e.preventDefault();
      touched.current = true;
      flyTo({ ...v, x: v.x + (pan[0] * s.w) / 4 / v.k, y: v.y + (pan[1] * s.h) / 4 / v.k }, undefined, 260);
    } else if (e.key === "+" || e.key === "=") zoomBy(2);
    else if (e.key === "-") zoomBy(0.5);
    else if (e.key === "0") showAll();
  };

  /* ── what is on screen ── */
  const groups = useMemo(() => cluster(pins, settledK, GAP), [pins, settledK]);
  const cardPhotos = open ? photosOf(open.keys) : [];
  const current = open ? cardPhotos[open.index] : undefined;
  const anchor = open ? toScreen(centre(open.keys), view, size) : null;
  const isDocked = docked(size);
  const cardStyle = (): CSSProperties | undefined => {
    if (isDocked || !anchor) return undefined;
    const w = Math.min(CARD_W, size.w - 24);
    return { ...placeCard(anchor, { w, h: cardH }, size, { w: PIN_W, h: PIN_H }, CARD_GAP), width: w };
  };
  const equator = r2(toScreen({ x: EQUATOR_LABEL_X, y: 0 }, view, size));
  const equatorX = equator.x > 12 && equator.x < size.w - 150 ? equator.x : 14;
  const label = (g: Group<PlaceKey>) =>
    `${g.keys.map((k) => (g.keys.length > 1 ? byKey.get(k)!.photos[0].place.name : placeLabel(byKey.get(k)!.photos[0].place, lang))).join(" · ")} — ${photoCount(t, g.count)}`;
  const chips = useMemo(() => [...places].sort((a, b) => b.count - a.count || a.photos[0].place.name.localeCompare(b.photos[0].place.name)), [places]);

  return (
    <section id="map" className="section-gap">
      <div className="content-width">
        <SectionHeader title={ui.sections.map} />
        <p className="max-w-[62ch] text-muted">{t.hint}</p>
      </div>
      <Reveal className="content-width mt-6">
        <div
          ref={stageRef}
          className={`map-stage ${ready ? "is-ready" : ""}`}
          role="region"
          aria-label={t.label}
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onDoubleClick={(e) => !(e.target as Element).closest("button, .map-card") && zoomBy(2, local(e))}
          onKeyDown={onKeyDown}
        >
          <svg className="absolute inset-0 h-full w-full" viewBox={viewBox(view, size)} aria-hidden>
            <Land detailed={view.k >= K_DETAIL} />
            <path className="map-equator" d={`M${WORLD.x0} 0H${WORLD.x1}`} vectorEffect="non-scaling-stroke" />
          </svg>

          {equator.y > 24 && equator.y < size.h - 8 && (equatorX !== 14 || size.w >= 600) && (
            <span className="map-equator-label" style={{ top: equator.y, left: equatorX }}>
              {t.equator} · 0°
            </span>
          )}
          {(Object.keys(COUNTRY_LABELS) as CountryKey[]).map((c) => {
            const p = r2(toScreen(COUNTRY_LABELS[c], view, size));
            return (
              <span key={c} className="map-country" style={{ left: p.x, top: p.y, opacity: view.k < K_LABELS ? 1 : 0 }} aria-hidden>
                {t.countries[c]}
              </span>
            );
          })}

          {groups.map((g) => {
            const p = r2(toScreen(g.point, view, size));
            if (p.x < -40 || p.x > size.w + 40 || p.y < 0 || p.y > size.h + PIN_H) return null;
            const isOpen = !!open && g.keys.some((k) => open.keys.includes(k));
            return (
              <button
                key={g.keys.join("+")}
                type="button"
                className={`map-marker ${isOpen ? "is-active" : ""} ${hot && g.keys.includes(hot) ? "is-hot" : ""}`}
                style={{ left: p.x, top: p.y }}
                aria-label={label(g)}
                aria-expanded={isOpen && cardShown}
                onClick={(e) => onPin(g, e.currentTarget)}
              >
                <span className="map-marker-pin" aria-hidden>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={byKey.get(g.keys[0])!.photos[0].thumb} alt="" width={38} height={38} loading="lazy" draggable={false} />
                </span>
                {g.count > 1 && (
                  <span className="map-marker-count" aria-hidden>
                    {g.count}
                  </span>
                )}
                <span className="map-marker-name" aria-hidden>
                  {shortNames(g.keys.map((k) => byKey.get(k)!.photos[0].place.name))}
                </span>
              </button>
            );
          })}

          {open && current && cardShown && (
            <div ref={cardRef} className={`map-card ${isDocked ? "is-docked" : ""}`} style={cardStyle()} role="dialog" aria-label={placeLabel(current.place, lang)}>
              <div className="relative">
                <button type="button" className="map-card-photo" onClick={() => setBig(open.index)} aria-label={`${t.viewLarger}: ${current.caption}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img key={current.thumb} {...(current.visual.kind === "image" ? { src: current.visual.src, srcSet: current.visual.srcSet, sizes: "360px" } : { src: current.thumb })} alt="" draggable={false} />
                </button>
                {cardPhotos.length > 1 && (
                  <>
                    <button type="button" className="map-card-nav left-2" aria-label={ui.previous} onClick={() => setOpen({ ...open, index: (open.index - 1 + cardPhotos.length) % cardPhotos.length })}>
                      <IconArrow dir="left" size={14} />
                    </button>
                    <button type="button" className="map-card-nav right-2" aria-label={ui.next} onClick={() => setOpen({ ...open, index: (open.index + 1) % cardPhotos.length })}>
                      <IconArrow size={14} />
                    </button>
                  </>
                )}
                <button type="button" className="map-card-close" aria-label={ui.close} onClick={closeCard}>
                  <IconClose size={14} />
                </button>
              </div>
              <div className="px-4 pb-3.5 pt-3">
                <p className="text-[16px] leading-snug">{current.caption}</p>
                <p className="mt-1.5 flex items-center gap-1 text-[14px] text-muted">
                  <IconPin size={13} className="shrink-0" />
                  {placeLabel(current.place, lang)}
                </p>
                <p className="flex items-baseline justify-between gap-3 text-[14px] text-muted">
                  <span>
                    {current.title} — {current.kind}
                  </span>
                  {cardPhotos.length > 1 && (
                    <span className="shrink-0 tabular-nums">
                      {open.index + 1} / {cardPhotos.length}
                    </span>
                  )}
                </p>
              </div>
            </div>
          )}

          <div className="map-controls">
            <button type="button" aria-label={t.zoomIn} onClick={() => zoomBy(2)}>
              +
            </button>
            <button type="button" aria-label={t.zoomOut} onClick={() => zoomBy(0.5)}>
              −
            </button>
            <button type="button" aria-label={t.reset} onClick={showAll}>
              <IconFit size={16} />
            </button>
          </div>
        </div>

        <ul className="map-chips" aria-label={ui.sections.map}>
          {chips.map((p) => (
            <li key={p.key}>
              <button
                type="button"
                className={`map-chip ${hot === p.key || open?.keys.includes(p.key) ? "is-hot" : ""}`}
                aria-label={`${placeLabel(p.photos[0].place, lang)} — ${photoCount(t, p.count)}`}
                onMouseEnter={() => setHot(p.key)}
                onMouseLeave={() => setHot(null)}
                onFocus={() => setHot(p.key)}
                onBlur={() => setHot(null)}
                onClick={(e) => {
                  // the chips sit below the map: bring the map into view, or the card would open off screen
                  stageRef.current?.scrollIntoView({ block: "nearest", behavior: reduce.current ? "auto" : "smooth" });
                  openPlace(p.key, e.currentTarget);
                }}
              >
                {p.photos[0].place.name}
                <span className="tabular-nums text-muted">{p.count}</span>
              </button>
            </li>
          ))}
        </ul>
      </Reveal>
      {open && big !== null && (
        <Lightbox
          items={cardPhotos}
          labels={ui}
          index={big}
          onChange={(i) => {
            setBig(i);
            setOpen({ ...open, index: i });
          }}
          onClose={() => {
            setBig(null);
            requestAnimationFrame(() => cardRef.current?.querySelector<HTMLElement>(".map-card-photo")?.focus({ preventScroll: true }));
          }}
        />
      )}
    </section>
  );
}

/** "Gunung Mas · Palangka Raya +2": a merged pin's hover label stays short. */
const shortNames = (names: string[]) => (names.length <= 2 ? names.join(" · ") : `${names.slice(0, 2).join(" · ")} +${names.length - 2}`);

/** Country outlines: coarse when zoomed out, detailed close up (home countries only). Memoised: the camera moves, the land does not. */
const Land = memo(function Land({ detailed }: { detailed: boolean }) {
  return (
    <g>
      {LAND.map((l) => (
        <path key={l.id} d={detailed && l.hi ? l.hi : l.lo} className={l.home ? "map-home" : "map-land"} vectorEffect="non-scaling-stroke" />
      ))}
    </g>
  );
});
