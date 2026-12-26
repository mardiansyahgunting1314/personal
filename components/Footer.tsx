"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { sectionLinks } from "@/lib/sections";
import { CvMenu } from "./CvMenu";
import { IconMail, IconSocial } from "./Icons";
import { useSite } from "./SiteProvider";

/** Who, where to on the page, how to reach me, and the year. Short: the contact block is further up. */
export function Footer({ buildYear }: { buildYear: number }) {
  const site = useSite();
  const { name, role, contact, social, ui } = site;
  // a page built last year still shows this one
  const [year, setYear] = useState(buildYear);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="site-footer">
      <div className="content-width grid gap-x-12 gap-y-3 pt-7 min-[900px]:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] min-[900px]:pt-14">
        <div className="flex items-center gap-3.5 min-[900px]:items-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/favicon.svg")} alt="" width={44} height={44} loading="lazy" className="h-11 w-11 shrink-0 rounded-[11px] shadow-[0_0_0_1px_rgb(255_255_255/0.3)]" />
          <div>
            <p className="text-[18px] font-semibold leading-[1.3]">{name}</p>
            <p className="mt-0.5 text-[14px] leading-[1.45] opacity-85">{role.split(" · ")[0]}</p>
          </div>
        </div>
        <nav aria-label={ui.nav.menu} className="grid grid-cols-2 content-start gap-x-6">
          {sectionLinks(site).map((l) => (
            <a key={l.id} href={`#${l.id}`} className="footer-link">
              {l.label}
            </a>
          ))}
        </nav>
        <ul className="grid grid-cols-[1fr_auto] content-start gap-x-6 max-[899px]:border-t max-[899px]:border-white/20 max-[899px]:pt-3 min-[900px]:grid-cols-1">
          <li>
            <a href={`mailto:${contact.email}`} className="footer-link">
              <IconMail size={17} />
              {ui.cta.email}
            </a>
          </li>
          {social.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (${ui.opensNewTab})`} className="footer-link">
                <IconSocial name={s.icon} size={17} />
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <CvMenu variant="plain" />
          </li>
        </ul>
      </div>
      <div className="content-width mt-2 min-[900px]:mt-10">
        <p className="border-t border-white/20 py-4 text-[14px] opacity-85">
          © {year} {name}
        </p>
      </div>
    </footer>
  );
}
