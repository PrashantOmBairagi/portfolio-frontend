import BootScreen from "@/components/BootScreen";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TechStrip from "@/components/TechStrip";
import ProjectStack from "@/components/ProjectStack";
import SkillsBento from "@/components/SkillsBento";
import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { PROFILE_PAGE_JSON_LD } from "@/lib/schema";
import { SITE_CANONICAL_URL } from "@/lib/site";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PROFILE_PAGE_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      {/*
        Next's Metadata API collapses a root URL back to its origin, dropping
        the trailing slash from `rel="canonical"` and `og:url`. Declare both
        here so the homepage matches the JSON-LD and sitemap, without leaking
        the home canonical onto nested routes that set their own.
      */}
      <link rel="canonical" href={SITE_CANONICAL_URL} />
      <meta property="og:url" content={SITE_CANONICAL_URL} />
      <BootScreen />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-flag focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-flag-ink"
      >
        Skip to content
      </a>
      <main id="main" className="relative min-h-[100dvh] bg-canvas text-fg">
        <Nav />
        <Hero />
        <TechStrip />
        <ProjectStack />
        <SkillsBento />
        <About />
        <Certifications />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
