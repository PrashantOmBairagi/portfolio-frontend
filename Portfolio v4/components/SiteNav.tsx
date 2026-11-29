"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  DownloadSimple,
  List,
  PaperPlaneTilt,
  X,
} from "@phosphor-icons/react";
import { NAV_LINKS, SOCIALS } from "@/lib/site-content";
import styles from "./SiteNav.module.css";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SiteNav() {
  const [active, setActive] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const activeLabel =
    NAV_LINKS.find((link) => link.id === active)?.label ?? "Home";

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace("#", "");
      if (NAV_LINKS.some((link) => link.id === id)) setActive(id);
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = sections[0].id;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) {
          current = section.id;
        }
      }

      setActive(current);
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setStickyVisible(!entry.isIntersecting),
      { rootMargin: "-84px 0px 0px 0px", threshold: 0 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuTriggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !overlayRef.current) return;

      const focusable = Array.from(
        overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuTriggerRef.current?.focus();
  };

  const openMenu = (trigger: HTMLButtonElement) => {
    menuTriggerRef.current = trigger;
    setMenuOpen(true);
  };

  const handleNavClick = (id: string) => {
    setActive(id);
    if (menuOpen) setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        className={styles.header}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
      >
        <a
          className={styles.brand}
          href="#home"
          aria-label="Prashant Bairagi, back to top"
          onClick={() => handleNavClick("home")}
        >
          <span className={styles.brandText}>PB</span>
          <span className={styles.brandDot} aria-hidden="true">
            .
          </span>
        </a>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <ul className={styles.links} role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={styles.link}
                  aria-current={active === link.id ? "location" : undefined}
                  onClick={() => handleNavClick(link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a
            className={styles.connect}
            href="#contact"
            onClick={() => handleNavClick("contact")}
          >
            <span>Let&apos;s Connect</span>
            <PaperPlaneTilt size={13} weight="fill" aria-hidden="true" />
          </a>

          <button
            type="button"
            className={styles.menuButton}
            onClick={(event) => openMenu(event.currentTarget)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <List size={18} aria-hidden="true" />
          </button>
        </div>
      </motion.header>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {stickyVisible ? (
              <motion.div
                className={styles.stickyWrap}
                initial={{ y: -22, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -22, opacity: 0 }}
                transition={{ duration: 0.32, ease: EASE }}
              >
                <div className={styles.stickyBar}>
                  <a
                    className={styles.stickyBrand}
                    href="#home"
                    aria-label="Prashant Bairagi, back to top"
                    onClick={() => handleNavClick("home")}
                  >
                    <span>PB</span>
                    <span className={styles.brandDot} aria-hidden="true">
                      .
                    </span>
                  </a>

                  <nav
                    className={styles.stickyNav}
                    aria-label="Section navigation"
                  >
                    <ul className={styles.stickyLinks} role="list">
                      {NAV_LINKS.map((link) => (
                        <li key={link.id}>
                          <a
                            href={link.href}
                            className={styles.stickyLink}
                            aria-current={
                              active === link.id ? "location" : undefined
                            }
                            onClick={() => handleNavClick(link.id)}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <p className={styles.stickyCurrent}>
                    <span className={styles.stickyDot} aria-hidden="true" />
                    {activeLabel}
                  </p>

                  <a
                    className={styles.stickyConnect}
                    href="#contact"
                    onClick={() => handleNavClick("contact")}
                  >
                    Let&apos;s Connect
                    <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    className={styles.stickyMenu}
                    onClick={(event) => openMenu(event.currentTarget)}
                    aria-label="Open menu"
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                  >
                    <List size={16} aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>,
          document.body,
        )}

      {menuOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={overlayRef}
            id="mobile-menu"
            className={styles.mobileOverlay}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className={styles.mobileShell}>
              <div className={styles.mobileTop}>
                <a
                  className={styles.brand}
                  href="#home"
                  aria-label="Prashant Bairagi, back to top"
                  onClick={() => handleNavClick("home")}
                >
                  <span className={styles.brandText}>PB</span>
                  <span className={styles.brandDot} aria-hidden="true">
                    .
                  </span>
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  className={styles.closeButton}
                  onClick={closeMenu}
                  aria-label="Close menu"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className={styles.mobileNav}>
                <ul className={styles.mobileLinks} role="list">
                  {NAV_LINKS.map((link, index) => (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        className={styles.mobileLink}
                        aria-current={
                          active === link.id ? "location" : undefined
                        }
                        onClick={() => handleNavClick(link.id)}
                      >
                        <span>{link.label}</span>
                        <span className={styles.mobileIndex} aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className={styles.mobileBottom}>
                  <a
                    className={styles.mobileConnect}
                    href="#contact"
                    onClick={() => handleNavClick("contact")}
                  >
                    Let&apos;s Connect
                    <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                  </a>

                  <a
                    className={styles.mobileResume}
                    href="/assets/resume.pdf"
                    download="Prashant_Bairagi_Resume.pdf"
                  >
                    <DownloadSimple size={16} aria-hidden="true" />
                    Download Resume
                  </a>

                  <a
                    className={styles.mobileEmail}
                    href="mailto:hello.prashantbairagi@gmail.com"
                  >
                    hello.prashantbairagi@gmail.com
                  </a>

                  <ul className={styles.mobileSocials} role="list">
                    {SOCIALS.map((social) => (
                      <li key={social.href}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {social.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
