"use client";

import { CardRail } from "./CardRail";
import { IconArrow } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { formatPostDate, useSheet } from "./SheetProvider";
import { useSite } from "./SiteProvider";

/** Posts from content/blog, newest first, as paper notes like the Experience cards; each opens its sheet. Hidden until the first post. */
export function Blog() {
  const { posts, blogIntro, ui, lang } = useSite();
  const { open } = useSheet();
  if (!posts.length) return null;
  return (
    <section id="blog" className="content-width section-gap">
      <SectionHeader title={ui.sections.blog} />
      <p className="-mt-2 mb-4 max-w-[62ch] text-muted">{blogIntro}</p>
      <Reveal>
        <CardRail
          label={ui.sections.blog}
          cardW="min(340px, 78vw)"
          hint={ui.swipeHint.blog}
          onOpen={(i, el) => open({ type: "post", slug: posts[i].slug }, el.querySelector<HTMLElement>(".doc-page") ?? el)}
          items={posts.map((p) => ({
            key: p.slug,
            label: `${p.title}, ${formatPostDate(p.date, lang)}`,
            node: (
              <span className="doc-page flex flex-col text-left">
                {p.cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.cover} alt="" loading="lazy" className="mb-5 h-[120px] w-full shrink-0 rounded-md object-cover" />
                )}
                <span className="block text-[14px] tabular-nums text-[#5c625e]">{formatPostDate(p.date, lang)}</span>
                <span className="mt-2 block text-[20px] font-semibold leading-[1.25]">{p.title}</span>
                <span className="mt-4 line-clamp-4 text-[#444]">{p.excerpt}</span>
                <span className="card-more">
                  {ui.readMore}
                  <IconArrow size={14} />
                </span>
              </span>
            ),
          }))}
        />
      </Reveal>
    </section>
  );
}
