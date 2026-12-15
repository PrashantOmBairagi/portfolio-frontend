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

export default function Home() {
  return (
    <>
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
