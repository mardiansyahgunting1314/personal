"use client";

import { IconSocial } from "./Icons";
import { Reveal } from "./Reveal";
import { useSheet } from "./SheetProvider";
import { useSite } from "./SiteProvider";

/** Right after the case study, while the reader is most convinced: email, LinkedIn, or the message form. */
export function ContactCta() {
  const { contactCta, contact, social, ui } = useSite();
  const { open } = useSheet();
  const linkedin = social.find((s) => s.icon === "linkedin");
  return (
    <section aria-labelledby="contact-cta" className="content-width section-gap">
      <Reveal className="rounded-lg bg-tile px-6 py-8 sm:px-10">
        <h2 id="contact-cta" className="text-[24px] leading-[1.3] sm:text-[26px]">
          {contactCta.title}
        </h2>
        <p className="mt-3 max-w-[480px] text-muted">{contactCta.text}</p>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[17px]">
          <a href={`mailto:${contact.email}`} className="hand-link">
            {ui.cta.email}
          </a>
          {linkedin && (
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" aria-label={`${linkedin.label} (${ui.opensNewTab})`} className="hand-link inline-flex items-center gap-2">
              <IconSocial name="linkedin" size={16} />
              {linkedin.label}
            </a>
          )}
          <button type="button" onClick={(e) => open({ type: "contact" }, e.currentTarget)} className="hand-link">
            {ui.sendMessage}
          </button>
        </p>
      </Reveal>
    </section>
  );
}
