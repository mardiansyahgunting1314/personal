"use client";

import { CardRail } from "./CardRail";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { formatPostDate, useSheet } from "./SheetProvider";
import { useSite } from "./SiteProvider";
import { SwipeHint } from "./SwipeHint";

/** Posts from content/blog, newest first, as paper notes like the Experience cards; each opens its sheet. Hidden until the first post. */
export function Blog() {
  const { posts, blogIntro, ui, lang } = useSite();
  const { open } = useSheet();
  if (!posts.length) return null;
  return (
    <section id="blog" className="content-width section-gap">
      <SectionHeader title={ui.sections.blog} />
      <p className="-mt-2 mb-10 max-w-[480px] text-muted">{blogIntro}</p>
      <Reveal>
        <CardRail
          label={ui.sections.blog}
          cardW="min(340px, 78vw)"
          gap={40}
          onOpen={(i, el) => open({ type: "post", slug: posts[i].slug }, el.querySelector<HTMLElement>(".doc-page") ?? el)}
          items={posts.map((p) => ({
            key: p.slug,
            label: `${p.title}, ${formatPostDate(p.date, lang)}`,
            node: (
              <>
                <span className="block h-[440px] max-h-[130vw]">
                  <span className="doc-page flex flex-col text-left">
                    {p.cover && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.cover} alt="" loading="lazy" className="mb-5 h-[120px] w-full shrink-0 rounded-md object-cover" />
                    )}
                    <span className="block text-[14px] tabular-nums text-[#666]">{formatPostDate(p.date, lang)}</span>
                    <span className="mt-2 block text-[22px] font-semibold leading-[1.2]">{p.title}</span>
                    <span className="doc-fade mt-5 block min-h-0 flex-1 overflow-hidden text-[#444]">{p.excerpt}</span>
                  </span>
                </span>
                <span className="card-foot mt-3 flex items-baseline justify-between gap-4 text-[16px]">
                  <span className="truncate text-muted">{ui.sections.blog}</span>
                  <span className="shrink-0 text-muted">{ui.readMore}</span>
                </span>
              </>
            ),
          }))}
        />
        {posts.length > 1 && <SwipeHint text={ui.swipeHint.blog} />}
      </Reveal>
    </section>
  );
}
