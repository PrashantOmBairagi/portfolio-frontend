import Capabilities from "@/components/Capabilities";
import Contact from "@/components/Contact";
import Credentials from "@/components/Credentials";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <>
      <main id="main" className="site">
        <a className="skip-link" href="#hero-heading">
          Skip to content
        </a>
        <Hero />
        <Projects />
        <Capabilities />
        <Philosophy />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
