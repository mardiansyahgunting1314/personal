"use client";

import { IconSocial } from "./Icons";
import { useSite } from "./SiteProvider";

/** Right after the case study, while the reader is most convinced: email or LinkedIn. The one strip in full colour. */
export function ContactCta() {
  const { contactCta, contact, social, ui } = useSite();
  const linkedin = social.find((s) => s.icon === "linkedin");
  return (
    <section id="contact" aria-labelledby="contact-cta" className="contact-band">
      <div className="content-width grid items-center gap-x-12 gap-y-6 py-12 sm:py-16 min-[860px]:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <h2 id="contact-cta" className="text-[27px] leading-[1.2] sm:text-[34px]">
            {contactCta.title}
          </h2>
          <p className="mt-3 max-w-[54ch] opacity-90">{contactCta.text}</p>
        </div>
        <p className="flex flex-wrap items-center gap-3">
          <a href={`mailto:${contact.email}`} className="btn btn-light">
            {ui.cta.email}
          </a>
          {linkedin && (
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" aria-label={`${linkedin.label} (${ui.opensNewTab})`} className="btn btn-outline-light">
              <IconSocial name="linkedin" size={16} />
              {linkedin.label}
            </a>
          )}
        </p>
      </div>
    </section>
  );
}
