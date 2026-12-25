import type { CSSProperties, ReactNode } from "react";
import "@fontsource/kalam/400.css";
import "@fontsource/kalam/700.css";
import "@fontsource/mrs-saint-delafield/400.css";
import "lxgw-wenkai-screen-webfont/lxgwwenkaigbscreen.css";
import "@/app/globals.css";
import type { Lang } from "@/content/types";
import { handLine } from "@/lib/handLine";
import { redirectScript, SITE_URL } from "@/lib/lang";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "Mardiansyah Gunting", inLanguage: ["en", "id", "zh"] },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Mardiansyah Gunting",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/profile.jpg`,
      jobTitle: "Technology & Customer Success Manager",
      worksFor: { "@type": "Organization", name: "TREEO Indonesia", url: "https://treeo.id/" },
      sameAs: ["https://github.com/mardiansyahgunting1314", "https://www.linkedin.com/in/mardiansyahgunting168/"],
      knowsAbout: ["Carbon MRV", "Product Management", "Customer Success", "Data Validation", "Flutter", "Next.js", "Python Automation", "Android Development"],
    },
  ],
};

/** The <html> shell shared by every language's root layout. */
export function Document({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} suppressHydrationWarning style={{ ["--hand-line" as string]: handLine() } as CSSProperties}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js");${lang === "en" ? redirectScript() : ""}` }} />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
