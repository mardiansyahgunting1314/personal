"use client";

import { useEffect, useState } from "react";
import { SocialLinks } from "./SocialLinks";
import { useSite } from "./SiteProvider";

/** One small line: the year and the name, LinkedIn and GitHub. */
export function Footer({ buildYear }: { buildYear: number }) {
  const { name } = useSite();
  // a page built last year still shows this one
  const [year, setYear] = useState(buildYear);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="site-footer">
      <div className="content-width flex h-[60px] items-center justify-between gap-4">
        <p className="text-[14px] text-muted max-[359px]:text-[13px]">
          © {year} {name}
        </p>
        <p className="-mr-3 flex">
          <SocialLinks bare />
        </p>
      </div>
    </footer>
  );
}
