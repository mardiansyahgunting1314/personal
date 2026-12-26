"use client";

import { IconArrow } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { formatPostDate, useSheet } from "./SheetProvider";
import { useSite } from "./SiteProvider";

/** Posts from content/blog: the newest large, the others as a compact list; each opens its sheet. Hidden until the first post. */
export function Blog() {
  const { posts, blogIntro, ui, lang } = useSite();
  const { open } = useSheet();
  if (!posts.length) return null;
  const [first, ...rest] = posts;
  const date = (d: string) => <span className="block text-[14px] tabular-nums text-muted">{formatPostDate(d, lang)}</span>;
  return (
    <section id="blog" className="content-width section-gap">
      <SectionHeader title={ui.sections.blog} />
      <p className="-mt-2 mb-6 max-w-[62ch] text-muted">{blogIntro}</p>
      <div className="grid items-start gap-x-10 gap-y-4 min-[900px]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Reveal>
          <button
            type="button"
            data-post
            aria-label={`${first.title}, ${formatPostDate(first.date, lang)}`}
            onClick={(e) => open({ type: "post", slug: first.slug }, e.currentTarget)}
            className="doc-page is-link !p-0 text-left"
          >
            {first.cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={first.cover} alt="" loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
            )}
            <span className="block px-5 pb-4 pt-5 sm:px-7">
              {date(first.date)}
              <span className="mt-1.5 block text-[21px] font-semibold leading-[1.25] sm:text-[25px]">{first.title}</span>
              <span className="mt-3 line-clamp-2 text-muted sm:line-clamp-3">{first.excerpt}</span>
              <span className="card-more">
                {ui.readMore}
                <IconArrow size={14} />
              </span>
            </span>
          </button>
        </Reveal>
        <ul>
          {rest.map((p) => (
            <li key={p.slug} className="border-t border-line first:border-t-0 min-[900px]:first:pt-0">
              <button
                type="button"
                data-post
                aria-label={`${p.title}, ${formatPostDate(p.date, lang)}`}
                onClick={(e) => open({ type: "post", slug: p.slug }, e.currentTarget)}
                className="post-row"
              >
                <span className="min-w-0 flex-1">
                  {date(p.date)}
                  <span className="mt-1 block text-[17px] font-semibold leading-[1.35]">{p.title}</span>
                  <span className="mt-1.5 text-[15px] leading-[1.5] text-muted max-[899px]:hidden min-[900px]:line-clamp-2">{p.excerpt}</span>
                </span>
                {p.cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.cover} alt="" loading="lazy" decoding="async" className="h-[76px] w-[76px] shrink-0 rounded-lg object-cover min-[900px]:h-[92px] min-[900px]:w-[120px]" />
                ) : (
                  <IconArrow size={16} className="shrink-0 text-accent" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
