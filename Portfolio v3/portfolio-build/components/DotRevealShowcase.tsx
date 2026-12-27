"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import MagneticGrid from "./MagneticGrid";

type Project = {
  name: string;
  href: string;
  image: string;
  alt: string;
};

const PROJECTS: Project[] = [
  {
    name: "Kharcha Pani",
    href: "https://www.kharchapani.live/",
    image: "/assets/works/kharchapani-hero.jpg",
    alt: "Kharcha Pani — live expense tracker homepage",
  },
  {
    name: "Deluxe College JEC",
    href: "https://deluxe-college-jec.vercel.app/",
    image: "/assets/works/deluxe-college-hero.jpg",
    alt: "Deluxe College JEC — live music player homepage",
  },
  {
    name: "Portfolio",
    href: "https://www.prashantbairagi.tech/",
    image: "/assets/works/portfolio-hero.jpg",
    alt: "Portfolio — Prashant Bairagi homepage",
  },
];

type GridSettings = {
  dots: number;
  gap: number;
  radius: number;
};

function getGridSettings(width: number): GridSettings {
  if (width < 640) {
    return { dots: 12, gap: 4, radius: 125 };
  }
  if (width < 1024) {
    return { dots: 18, gap: 6, radius: 180 };
  }
  return { dots: 28, gap: 6, radius: 240 };
}

export default function DotRevealShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [grid, setGrid] = useState<GridSettings>(() =>
    getGridSettings(1440),
  );

  useEffect(() => {
    const update = () => setGrid(getGridSettings(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const active = PROJECTS[activeIndex];

  return (
    <section
      aria-label="Interactive project showcase"
      className="relative isolate w-full overflow-hidden border-t border-line py-10 sm:py-12 lg:py-14"
    >
      <div className="shell">
        <div className="flex flex-col gap-3 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label">Dot image reveal / Selected work</p>
            <p className="mt-2 font-display text-[1.35rem] leading-tight tracking-[-0.025em] text-fg sm:text-[1.55rem]">
              Move across the grid to reveal the build.
            </p>
          </div>
          <p className="max-w-[36ch] font-mono text-[10px] leading-relaxed text-muted sm:text-right">
            Each dot crops the live project screenshot. Hover, or drag on
            touch, to open a continuous window.
          </p>
        </div>

        <div className="overflow-hidden rounded-plate border border-line bg-fg">
          <div className="aspect-[4/3] w-full sm:aspect-[16/9]">
            <MagneticGrid
              key={active.image}
              image={{ src: active.image, alt: active.alt }}
              background="transparent"
              dots={grid.dots}
              gap={grid.gap}
              radius={grid.radius}
              intensity={9}
              style={{ height: "100%" }}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Choose a project"
            className="flex flex-wrap gap-2"
          >
            {PROJECTS.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={project.name}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors duration-150 ${
                    isActive
                      ? "border-flag bg-flag text-flag-ink"
                      : "border-line text-muted hover:border-line-strong hover:text-fg"
                  }`}
                >
                  <span className={isActive ? "" : "text-muted"}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {project.name}
                </button>
              );
            })}
          </div>

          <a
            href={active.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm w-fit"
          >
            <span>Open {active.name}</span>
            <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
