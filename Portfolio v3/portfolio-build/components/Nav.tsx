"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { DownloadSimple, List, X } from "@phosphor-icons/react";
import ScribbleLoopNav from "@/components/ui/scribble-loop-nav";

const NAV_LINKS = [
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Capabilities", href: "#skills", id: "skills" },
  { label: "Philosophy", href: "#about", id: "about" },
  { label: "Credentials", href: "#certifications", id: "certifications" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

const NAV_ITEMS = NAV_LINKS.map((link) => link.label);
const NAV_HREFS = NAV_LINKS.map((link) => link.href);

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const springProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const progress = reduceMotion ? scrollYProgress : springProgress;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);

      const sections = NAV_LINKS.map((link) => document.getElementById(link.id));
      const probe = window.scrollY + 200;
      let nextActive = "";

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= probe) {
          nextActive = NAV_LINKS[i].id;
          break;
        }
      }

      setActiveSection(nextActive);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    desktop.addEventListener("change", handleDesktop);
    return () => desktop.removeEventListener("change", handleDesktop);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className="absolute inset-x-0 top-0 z-[60] h-[2px] bg-line"
        aria-hidden="true"
      >
        <motion.div
          style={{ scaleX: progress }}
          className="h-full origin-left bg-flag"
        />
      </div>

      <div
        className={`border-b transition-colors duration-150 ${
          scrolled ? "border-line bg-surface" : "border-transparent bg-transparent"
        }`}
      >
        <nav
          className="shell flex h-16 items-center justify-between gap-4"
          aria-label="Primary navigation"
        >
          <a
            href="#main"
            className="inline-flex min-h-11 shrink-0 items-center"
            aria-label="Prashant Bairagi, open for backend or full stack roles, back to top"
          >
            <span className="flex flex-col items-start justify-center">
              <span className="bg-flag px-1.5 py-0.5 font-display text-[13px] font-bold uppercase leading-none tracking-[0.12em] text-flag-ink">
                Prashant Bairagi
              </span>
              <span className="mt-1 hidden font-mono text-[9px] font-medium uppercase leading-none tracking-[0.18em] text-muted sm:block">
                Open for backend or full stack roles
              </span>
            </span>
          </a>

          <div className="hidden h-full min-w-0 flex-1 items-center justify-center lg:flex">
            <ScribbleLoopNav
              theme="light"
              background="transparent"
              textColor="var(--muted)"
              activeTextColor="var(--fg)"
              strokeColor="var(--flag)"
              items={NAV_ITEMS}
              hrefs={NAV_HREFS}
              active={NAV_LINKS.findIndex((link) => link.id === activeSection) + 1}
              size={13}
              gap={24}
              strokeWidth={3}
              speed={32}
              stretch={35}
              wobble={50}
              leave="return"
              demo
              font={{
                fontFamily: "var(--font-sans)",
                fontWeight: 400,
                letterSpacing: "0",
              }}
              style={{ height: "100%", minHeight: 0 }}
            />
          </div>

          <div className="flex shrink-0 items-center">
            <a
              href="/assets/resume.pdf"
              download="Prashant_Bairagi_Resume.pdf"
              className="hidden min-h-11 items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted transition-colors duration-150 hover:text-fg sm:inline-flex"
            >
              <DownloadSimple size={14} aria-hidden="true" />
              <span>Resume</span>
              <span className="sr-only"> (PDF)</span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors duration-150 hover:border-line-strong hover:text-fg lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? (
                <X size={18} aria-hidden="true" />
              ) : (
                <List size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        className={`fixed inset-x-0 bottom-0 top-16 z-40 border-t border-line bg-surface transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          menuOpen
            ? "visible translate-y-0"
            : "pointer-events-none invisible -translate-y-2"
        }`}
      >
        <div className="shell flex h-full min-h-0 flex-col overflow-y-auto overscroll-contain pb-6 pt-2">
          <ul role="list" className="divide-y divide-line border-b border-line">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className="flex min-h-[52px] items-center font-sans text-[15px] text-muted transition-colors duration-150 hover:text-fg"
                  >
                    <span className={isActive ? "text-fg underline-flag" : undefined}>
                      {link.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto pt-8">
            <div className="border-t border-line pt-4">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <span className="tick" aria-hidden="true" />
                Open for backend or full stack roles
              </p>

              <a
                href="/assets/resume.pdf"
                download="Prashant_Bairagi_Resume.pdf"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex min-h-11 w-full items-center gap-2 font-sans text-[15px] text-muted transition-colors duration-150 hover:text-fg"
              >
                <DownloadSimple size={16} aria-hidden="true" />
                <span>Download resume</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
