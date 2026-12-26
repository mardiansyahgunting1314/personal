import { getSite } from "@/content";
import type { Lang } from "@/content/types";
import { BackToTop } from "./BackToTop";
import { Blog } from "./Blog";
import { CaseStudy } from "./CaseStudy";
import { ContactCta } from "./ContactCta";
import { Experience } from "./Experience";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { MapSection } from "./MapSection";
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
          <main className="relative pb-16 sm:pb-20 min-[1024px]:pb-8">
            <Hero />
            <Intro />
            <div className="band bg-leaf">
              <CaseStudy />
            </div>
            <ContactCta />
            <Projects />
            <div className="band bg-tile later [--h:950px]">
              <Experience />
            </div>
            <Skills />
            <div className="band bg-leaf later [--h:980px]">
              <Blog />
            </div>
            <MapSection />
            <Gallery />
          </main>
          <Footer buildYear={new Date().getFullYear()} />
        </div>
        <BackToTop />
      </SheetProvider>
    </SiteProvider>
  );
}
