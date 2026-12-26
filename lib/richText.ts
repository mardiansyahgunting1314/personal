import type { Seg } from "@/content/types";

type SegLink = Exclude<Seg, string>;
/** space = a real space; break = an allowed line break with nothing rendered (between Chinese words). */
export type Unit = { kind: "space" } | { kind: "break" } | { kind: "word"; text: string } | { kind: "link"; seg: SegLink };

const HAN = /\p{Script=Han}/u;
const CJK = /[\p{Script=Han}\u3000-\u303F\uFF00-\uFFEF]/u; // Han plus CJK punctuation and full-width forms
const CLOSING = /^[\p{Pe}\p{Pf}\p{Po}\p{Pd}]+$/u; // ，。、：；！？）」 and dashes stay with the word before
const OPENING = /^[\p{Ps}\p{Pi}]+$/u; // （「“ stay with the word after

/** Invisible marker placed between Chinese words at build time; never rendered. */
export const WORD_BREAK = "\u200B";

let segmenter: Intl.Segmenter | undefined;
function words(text: string): string[] {
  if (text.includes(WORD_BREAK)) return text.split(WORD_BREAK).filter(Boolean);
  if (typeof Intl.Segmenter !== "function") return Array.from(text); // old browsers: break anywhere
  return [...(segmenter ??= new Intl.Segmenter("zh", { granularity: "word" })).segment(text)].map((s) => s.segment);
}

/**
 * Build-time word segmentation for Chinese, so server HTML and browser
 * hydration split text identically (browsers' Intl.Segmenter differ, and some lack it).
 */
export function presegment(segs: Seg[]): Seg[] {
  return segs.map((s) => (typeof s === "string" && HAN.test(s) ? s.split(/(\s+)/).map((t) => (HAN.test(t) ? words(t).join(WORD_BREAK) : t)).join("") : s));
}

/**
 * Splits rich text into words, spaces and links so each word can animate on its own.
 * Text without spaces (Chinese) is segmented into words with break opportunities between them.
 */
export function toUnits(segs: Seg[]): Unit[] {
  const out: Unit[] = [];
  for (const s of segs) {
    if (typeof s !== "string") {
      const last = out[out.length - 1];
      if (last?.kind === "word" && CJK.test(last.text)) out.push({ kind: "break" }); // Chinese may wrap right before a link
      out.push({ kind: "link", seg: s });
      continue;
    }
    for (const tok of s.split(/(\s+)/)) {
      if (!tok) continue;
      if (/^\s+$/.test(tok)) out.push({ kind: "space" });
      else if (!HAN.test(tok)) out.push({ kind: "word", text: tok });
      else {
        let glue = false;
        for (const w of words(tok)) {
          if (!CLOSING.test(w) && !glue) out.push({ kind: "break" });
          out.push({ kind: "word", text: w });
          glue = OPENING.test(w);
        }
      }
    }
  }
  return out;
}

/** Consecutive words/links form one unbreakable group, so "TREEO." never splits from its full stop. */
export function toGroups(units: Unit[]): Unit[][] {
  const groups: Unit[][] = [];
  let cur: Unit[] = [];
  const flush = () => {
    if (cur.length) groups.push(cur);
    cur = [];
  };
  for (const u of units) {
    if (u.kind === "space") {
      flush();
      groups.push([u]);
    } else if (u.kind === "break") flush();
    else cur.push(u);
  }
  flush();
  return groups;
}

/** The end of a sentence: 。 or . ! ? before a space or the end. */
const SENTENCE_END = /。|[.!?](?=\s|$)/;

/** Splits rich text after its first sentence: the line to show, and the rest to fold away. */
export function splitLead(segs: Seg[]): [Seg[], Seg[]] {
  for (const [i, s] of segs.entries()) {
    const m = typeof s === "string" ? SENTENCE_END.exec(s) : null;
    if (!m) continue;
    const at = m.index + 1;
    const rest = (s as string).slice(at).replace(/^[\s\u200B]+/, "");
    return [[...segs.slice(0, i), (s as string).slice(0, at)], [...(rest ? [rest] : []), ...segs.slice(i + 1)]];
  }
  return [segs, []];
}

/** The first statement of a text, whole: up to its first sentence end, or a dash that opens an aside. */
export function firstStatement(text: string): string {
  const dash = /\s—\s|——/.exec(text)?.index ?? Infinity;
  const end = SENTENCE_END.exec(text)?.index ?? text.length;
  return dash < end ? text.slice(0, dash) + (HAN.test(text) ? "。" : ".") : text.slice(0, end + 1);
}
