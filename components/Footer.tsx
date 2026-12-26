"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { IconSocial } from "./Icons";
import { useSite } from "./SiteProvider";

/** The quiet end of the page: a signature that writes itself once, how to reach me, and the year. */
export function Footer({ buildYear }: { buildYear: number }) {
  const { name, contact, social, ui } = useSite();
  // a page built last year still shows this one
  const [year, setYear] = useState(buildYear);
  const [seen, setSeen] = useState(false);
  const sign = useRef<HTMLImageElement>(null);
  useEffect(() => {
    setYear(new Date().getFullYear());
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setSeen(true);
      io.disconnect();
    });
    io.observe(sign.current!.parentElement!);
    return () => io.disconnect();
  }, []);
  return (
    <footer className="site-footer">
      <p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={sign} src={asset("/images/signature.svg")} alt={name} width={616} height={117} loading="lazy" className={`signature ${seen ? "is-on" : ""}`} />
      </p>
      <a href={`mailto:${contact.email}`} className="footer-mail">
        <span>{contact.email}</span>
      </a>
      <p className="mt-2 flex gap-2">
        {social.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (${ui.opensNewTab})`} title={s.label} className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-white/10">
            <IconSocial name={s.icon} size={20} />
          </a>
        ))}
      </p>
      <p className="mt-4 text-[13px] text-white/70">
        © {year} {name}
      </p>
    </footer>
  );
}
