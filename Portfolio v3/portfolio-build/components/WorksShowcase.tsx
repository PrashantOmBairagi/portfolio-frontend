"use client";

import { useEffect, useState } from "react";
import CoverflowCarousel, { type CoverflowImage } from "./CoverflowCarousel";

const WORKS_IMAGES: CoverflowImage[] = [
  {
    srcUrl: "/assets/works/kharchapani-hero.jpg",
    alt: "Kharcha Pani — Live finance app homepage",
    href: "https://www.kharchapani.live/",
  },
  {
    srcUrl: "/assets/works/deluxe-college-hero.jpg",
    alt: "Deluxe College JEC — Live music player homepage",
    href: "https://deluxe-college-jec.vercel.app/",
  },
  {
    srcUrl: "/assets/works/portfolio-hero.jpg",
    alt: "Portfolio — Prashant Bairagi homepage",
    href: "https://www.prashantbairagi.tech/",
  },
];

type ResponsiveDims = {
  activeWidth: number;
  activeHeight: number;
  restWidth: number;
  restHeight: number;
  gap: number;
  arrowSize: number;
  stageHeight: number;
  arrowPlacement: "overlay" | "below";
};

function getDims(width: number): ResponsiveDims {
  const w = Math.max(320, width);

  if (w < 640) {
    const activeWidth = Math.round(w * 0.6);
    const restWidth = Math.round(activeWidth * 0.23);
    const gap = Math.max(10, Math.round(w * 0.03));
    const activeHeight = Math.round(activeWidth / 1.6);
    const restHeight = Math.round(restWidth * 2);
    const arrowSize = w < 360 ? 36 : 40;
    return {
      activeWidth,
      activeHeight,
      restWidth,
      restHeight,
      gap,
      arrowSize,
      stageHeight: activeHeight + 60 + arrowSize + 14,
      arrowPlacement: "below",
    };
  }

  if (w < 1024) {
    const activeWidth = Math.round(w * 0.54);
    const restWidth = Math.round(activeWidth * 0.29);
    const gap = Math.max(14, Math.round(w * 0.03));
    const activeHeight = Math.round(activeWidth / 1.6);
    const restHeight = Math.round(restWidth * 1.58);
    const arrowSize = Math.round(Math.min(56, Math.max(44, activeWidth * 0.11)));
    return {
      activeWidth,
      activeHeight,
      restWidth,
      restHeight,
      gap,
      arrowSize,
      stageHeight: activeHeight + 60 + arrowSize + 14,
      arrowPlacement: "below",
    };
  }

  const late = Math.min(1, Math.max(0, (w - 1280) / 160));
  const fitActive = Math.floor((w - 120) / 1.766);
  const activeWidth = Math.min(
    Math.round(600 + 80 * late),
    Math.max(480, fitActive),
  );
  const restRatio = (1 / 3) * (1 - late) + 0.382 * late;
  const restWidth = Math.round(activeWidth * restRatio);
  const gap = Math.round(activeWidth * 0.052);
  const activeHeight = Math.round(activeWidth / 1.6);
  const restHeight = Math.round(
    restWidth * (1.35 * (1 - late) + 1.23 * late),
  );
  const arrowSize = Math.round(Math.min(56, Math.max(46, activeWidth * 0.093)));
  return {
    activeWidth,
    activeHeight,
    restWidth,
    restHeight,
    gap,
    arrowSize,
    stageHeight: activeHeight + 84,
    arrowPlacement: "overlay",
  };
}

export default function WorksShowcase() {
  const [dims, setDims] = useState<ResponsiveDims>(() => getDims(1280));

  useEffect(() => {
    const update = () => setDims(getDims(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="relative isolate w-full overflow-hidden border-t border-line py-10 sm:py-12 lg:py-14">
      <div style={{ height: dims.stageHeight }} className="w-full">
        <CoverflowCarousel
          images={WORKS_IMAGES}
          activeWidth={dims.activeWidth}
          activeHeight={dims.activeHeight}
          restWidth={dims.restWidth}
          restHeight={dims.restHeight}
          gap={dims.gap}
          radius={2}
          showArrows
          arrowColor="#000000"
          arrowBackground="#FFFFFF"
          arrowSize={dims.arrowSize}
          arrowPosition={95}
          arrowPlacement={dims.arrowPlacement}
          autoplay={false}
          transition={{
            type: "tween",
            duration: 0.3,
            delay: 1,
            ease: "easeInOut",
          }}
        />
      </div>
    </div>
  );
}
