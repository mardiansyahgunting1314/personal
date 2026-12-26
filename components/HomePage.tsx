import { getSite } from "@/content";
import type { Lang } from "@/content/types";
import { BackToTop } from "./BackToTop";
import { Blog } from "./Blog";
import { CaseStudy } from "./CaseStudy";
import { ContactCta } from "./ContactCta";
import { DiveGallery } from "./DiveGallery";
import { Experience } from "./Experience";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { PhotoMap } from "./PhotoMap";
import { Intro } from "./Intro";
import { Projects } from "./Projects";
import { SheetProvider } from "./SheetProvider";
import { Skills } from "./Skills";
import { SiteNav } from "./SiteNav";
import { SiteProvider } from "./SiteProvider";

/** The one-page site for a language. Server component: content never ships as a module to the client. */
export function HomePage({ lang }: { lang: Lang }) {
  return (
    <SiteProvider site={getSite(lang)}>
      <SheetProvider>
        {/* #page is everything behind an open sheet (useModal makes it inert) */}
        <div id="page">
        <SiteNav />
        <main className="relative">
          <Hero />
          <Intro />
          <CaseStudy />
          <ContactCta />
          <Projects />
          <Experience />
          <Skills />
          <PhotoMap />
          <Blog />
          <DiveGallery />
          <Footer buildYear={new Date().getFullYear()} />
        </main>
        </div>
        <BackToTop />
      </SheetProvider>
    </SiteProvider>
  );
}
