"use client";

import { useEffect, useState } from "react";
import CoverflowCarousel, { type CoverflowImage } from "./CoverflowCarousel";

const WORKS_IMAGES: CoverflowImage[] = [
  {
    srcUrl: "/assets/works/portfolio-hero.jpg",
    alt: "Portfolio — Prashant Bairagi homepage",
  },
  {
    srcUrl: "/assets/works/kharchapani-hero.jpg",
    alt: "Kharcha Pani — Live finance app homepage",
  },
  {
    srcUrl: "/assets/works/deluxe-college-hero.jpg",
    alt: "Deluxe College JEC — Live web app homepage",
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
};

function getDims(width: number): ResponsiveDims {
  if (width < 640) {
    return {
      activeWidth: 250,
      activeHeight: 166,
      restWidth: 58,
      restHeight: 120,
      gap: 12,
      arrowSize: 40,
      stageHeight: 240,
    };
  }
  if (width < 1024) {
    return {
      activeWidth: 440,
      activeHeight: 292,
      restWidth: 130,
      restHeight: 205,
      gap: 20,
      arrowSize: 48,
      stageHeight: 360,
    };
  }
  if (width >= 1440) {
    return {
      activeWidth: 680,
      activeHeight: 440,
      restWidth: 260,
      restHeight: 320,
      gap: 36,
      arrowSize: 56,
      stageHeight: 500,
    };
  }
  return {
    activeWidth: 600,
    activeHeight: 400,
    restWidth: 200,
    restHeight: 270,
    gap: 30,
    arrowSize: 56,
    stageHeight: 460,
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
