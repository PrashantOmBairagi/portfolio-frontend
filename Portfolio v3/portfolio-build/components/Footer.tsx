"use client";

import { ArrowUp } from "@phosphor-icons/react";

const FOOTER_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/PrashantOmBairagi",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/prashant-bairagi-kmlpr/",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/prashantbairagi2018/",
  },
] as const;

export default function Footer() {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="surface-canvas border-t border-line">
      <div className="shell py-16 md:py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label flex items-center gap-2">
              <span className="tick" aria-hidden="true" />
              End of document
            </p>
            <p className="display mt-4 text-[clamp(2.5rem,6vw,4.25rem)] italic text-fg">
              Build. Ship. Learn. Repeat.
            </p>
          </div>

          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted md:text-right">
            Java / Spring Boot / AWS
            <br />
            Jabalpur, IN &middot; IST
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-2 md:flex-row md:flex-wrap md:items-center md:justify-between">
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted">
            &copy; {new Date().getFullYear()} Prashant Bairagi{" "}
            <span className="text-line-strong" aria-hidden="true">
              /
            </span>{" "}
            Java Backend Engineer
          </p>

          <nav aria-label="Social links">
            <ul role="list" className="flex flex-wrap items-center">
              {FOOTER_LINKS.map((link, index) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-11 items-center font-mono text-[11px] text-muted transition-colors duration-150 hover:text-fg ${
                      index === 0
                        ? "pr-4"
                        : index === FOOTER_LINKS.length - 1
                          ? "pl-4"
                          : "px-4"
                    }`}
                  >
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-[2px] border border-line px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:border-flag hover:text-fg"
          >
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
