"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./BootScreen.module.css";

const FAILSAFE_MS = 6000;
const WIPE_DELAY_MS = 2080;
const WIPE_MS = 880;

export default function BootScreen() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (getComputedStyle(root).visibility === "hidden") {
      setGone(true);
      return;
    }

    const html = document.documentElement;
    const body = document.body;
    const main = document.getElementById("main");
    const lockStyle = root.querySelector<HTMLStyleElement>("style");
    const exit = root.getAnimations().find((animation) => {
      const timing = animation.effect?.getTiming();
      return timing?.delay === WIPE_DELAY_MS;
    });
    const elapsed = Number(exit?.currentTime);
    const exiting = Number.isFinite(elapsed) && elapsed >= WIPE_DELAY_MS;
    const exitDuration = exit?.effect?.getTiming().duration;
    const exitEnd =
      WIPE_DELAY_MS + (typeof exitDuration === "number" ? exitDuration : WIPE_MS);
    const previous = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
    };

    let locked = false;
    let finished = false;

    const release = () => {
      if (!locked) return;
      locked = false;

      if (lockStyle?.sheet) lockStyle.sheet.disabled = true;
      else if (lockStyle) lockStyle.textContent = "";
      html.style.overflow = previous.htmlOverflow;
      body.style.overflow = previous.bodyOverflow;
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      release();
      main?.removeAttribute("inert");
      setGone(true);
    };

    const handleEnd = (event: AnimationEvent) => {
      if (event.target === root && !event.pseudoElement) finish();
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };

    if (!exiting) {
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
      main?.setAttribute("inert", "");
      locked = true;
    }

    const failsafe = window.setTimeout(finish, FAILSAFE_MS);
    const endTimer = window.setTimeout(
      finish,
      Math.max(0, exitEnd - (Number.isFinite(elapsed) ? elapsed : 0)) + 80,
    );

    root.addEventListener("animationend", handleEnd);
    window.addEventListener("keydown", handleKey);

    return () => {
      window.clearTimeout(failsafe);
      window.clearTimeout(endTimer);
      release();
      main?.removeAttribute("inert");
      root.removeEventListener("animationend", handleEnd);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={rootRef} className={styles.boot}>
      <style>{`html,body{overflow:hidden}html{background:#000}`}</style>
      <div className={styles.loader}>
        <svg
          className={styles.ant}
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M76.3 4L76.9 4.3L76.2 4.7L76 5.5L74.4 6.9L74.2 7.7L73.2 8.7L72.6 8.8L72.4 9.5L71.7 10.2L71.2 10.3L70.2 11.6L69.5 11.8L67.8 13.6L67.6 14.3L66.3 15.4L66.1 18.4L65.7 20.2L65.5 20.4L65.9 23.1L66.3 23.5L67.7 23.1L70.2 24L71.7 24.7L72.7 25.7L73.5 27.2L73.8 30.1L76.9 29.3L79.6 27.9L80.5 28.3L83 26.1L83.2 25.3L84.6 24L85.6 23.5L85.8 22.8L88.6 19.9L89.4 19.7L89.7 19.2L91.2 18.4L92.6 18L93.4 18.3L91.6 20.5L90.8 20.7L89.7 21.9L89 22.1L86.8 24.5L86.1 24.7L84.6 26.4L82.8 27.3L81.6 28.6L80.2 28.7L79.1 29.7L77.6 29.9L75.8 30.8L73.9 31L73.2 31.3L72.4 33.1L68.4 36.7L66.2 37.8L63.3 38.6L60.2 37.9L59.3 38.6L59.2 39.1L59.8 40.1L60.8 43L62.2 46L63.9 47.8L64.3 49.3L66.2 49.9L69.9 50.4L73.2 50.3L73.5 50L73.6 50.3L75.4 50.5L77.1 51.5L78.1 53.7L78.6 54L78.8 55.2L80.3 58.1L80.8 58.5L86.1 69L85.8 69.1L84.7 68L83.8 66.2L82.5 65.1L82.3 64.4L81.6 63.7L80.5 63.5L79.9 62.9L79.2 61L79 59.2L75.9 52.6L74.3 51.9L68 51.4L63.8 50.4L63.4 49.3L62.9 49.2L61.9 48.2L61.7 47.4L60 45.6L58.9 43.4L58.7 42.3L58.2 41.9L56.9 48.2L55.5 51.6L56 55.2L56.9 55.9L57.5 57.4L58.4 58.1L58.6 58.8L61.3 61.4L61.8 62.4L62.5 62.6L63.2 63.2L63.3 64L64.6 65.1L64.8 65.8L66.2 67.2L66.9 67.4L69.8 70.2L70 71L71.7 72.7L72.4 72.9L73.9 74.6L73.4 74.7L72.8 74L71 73.5L70.6 72.9L68 72L66.2 70.3L65.5 70.1L64.8 69.5L64.6 68.8L63.7 68L63.5 67.3L62.2 66.2L60.9 63.6L58.6 61L57.6 59.2L56.3 58.1L56.1 57.4L55.5 57.3L54.9 56.6L54 54L54.1 51.8L54.4 51.6L54 49.9L55.1 47.4L55.5 45.1L55.4 43.7L53.3 45.1L52.2 45.3L51.8 46.7L52.4 49.3L52.8 49.3L52.9 49.6L52.9 50.7L52.6 50.9L52.9 52.9L52.7 53.3L51.8 61L51.9 64.4L52.2 64.8L51.8 67L50.8 67.7L50.3 69.1L48.6 70.6L48.4 71.3L47.1 72.4L47 73.2L46 73.9L45.9 74.7L43.5 76.9L43.3 77.6L41.6 79.4L41.1 80.9L40.2 82L40 83.5L39.4 83.9L38.3 86.1L37.8 89L36.4 93.2L35.6 93.5L34.2 95.2L33.4 95.4L32.8 96L32.7 94.9L33.1 94.3L32.7 93.6L33 93.4L33.2 91.6L33.7 91.2L34.6 88.6L36.3 86.8L36.5 86.1L37.4 85.3L37.9 83.9L38.9 83.1L39.8 80.9L40.3 80.5L41.6 78L42.5 77.2L42.7 76.5L45.1 74.3L45.3 73.6L47 72.1L47.1 71.3L48.1 70.6L48.6 69.1L50.3 67.3L50.3 59.2L49.4 60.3L49.2 61L48.6 61.4L48.4 62.1L46.3 64.3L45.6 64.4L44.5 65.4L40 66.2L36.4 66.1L34.9 65.7L32.7 64.6L31.7 63.6L31.5 62.9L31 62.5L30.2 61L29.4 58.1L29.9 55.5L30.6 53.7L34.5 49.4L34.3 49.3L33.8 49.9L30.9 51.6L28.6 54L28.3 53.5L28.7 52.6L32 49.4L33.8 48.4L34.5 47.5L36.8 46.4L46.3 43.5L45.2 43.3L44.5 42.7L41.5 42.2L39 40.9L34.5 39.4L33.1 39.2L32.4 38.6L31.3 39.7L31.1 40.4L29.5 41.9L29.3 42.6L26.9 44.8L26.7 45.6L24.6 47.7L22.4 48.8L18.7 49.7L17.6 50.6L12.8 52.9L10.6 53.6L8.8 53.8L7.7 54.4L6.6 54.1L11.4 51.6L18.7 49.2L19.1 48.6L20.9 47.7L21.7 46.8L22.4 46.6L23.1 45.7L23.9 45.5L24.2 44.9L26.1 44L26.8 43.1L27.6 42.9L29.3 41.2L29.5 40.4L30.8 39.3L31.2 38L32 37.6L33.8 37.6L35.6 38.5L41.5 39.8L44.8 41.1L47.4 41.5L48.5 40.2L51.5 38.9L51.8 38.3L55.9 37.4L52.9 35.5L52.9 34.9L50.8 33.1L50.6 32.3L50.1 32L49.9 31.2L49 30.5L48.5 29.6L48.9 28.8L48.5 26.9L48.8 26.4L49 23.9L49.9 20.9L50.5 17.6L51.4 15.8L51.6 14.7L53.9 12.1L54.2 12.1L54.4 12.9L53.6 15L53 15.4L52.3 16.9L52.1 18.4L51.6 19.1L50.6 22.8L50.1 23.9L49.5 27.9L49.3 28.2L49.7 29L50.6 29.8L51.1 31L52.1 31.6L52.3 32.3L55.5 35.6L56.3 35.7L57 36.7L58.1 36.7L58.5 35.8L57.8 34.9L57.4 33.3L57.8 30.5L58.4 30.1L59.3 28.3L61 26.5L61.8 26.4L62.9 25.1L63.6 24.9L64.6 23.9L64.8 18L65.4 16.5L65.5 14.7L68.7 11.4L69.6 9.5L72.4 6.7L73.2 6.5L74.3 5.2L75 5L75.4 4.5ZM63.2 26.9L62.1 27.9L61.5 27.6L60 28.7L59.8 29.4L58.6 30.9L58.6 33.1L59.7 30.1L60.6 29.4L60.8 28.7L61.5 27.9L61.8 28.5L61.1 29L60.7 30.1L60.9 31.2L61.8 31.1L63.9 29L64.4 27.2L64.1 26.8ZM69.9 31.7L67 34.5L67.1 35.6L68.4 35.2L68.8 34.6L69.8 34.2L70.6 32.7L70.4 31.6ZM51.8 40.9L49.6 42.2L47.4 42.9L48 43L48.5 44L50.6 44.5L51.4 43.7L51.6 42.6L52.1 42.3L52.6 41.4L52.4 40.8ZM45.6 48.3L44.8 48.6L40.1 53.5L40.2 54L41.5 55.4L42.5 55.9L43 55.8L45.9 52.9L46 52.4L47.3 51.5L47.5 50.7L48.2 50.2L48.1 49.6L47.2 49.3L46.9 48.5L46.1 48.2ZM49.5 55.9L48.9 56.3L49 56.6L49.6 56.2ZM48.4 58.1L44.2 62.1L44.2 62.9L45.2 62.4L47.3 60.3L47.5 59.6L48.5 58.4ZM47.3 61.4L45.6 63L45.7 63.2L47.4 61.7ZM42.6 63.3L42.3 63.9L39.7 65L41.1 65.1L43.7 64.3L44.1 63.7L43.2 63.2ZM64.6 66.9L64.4 67.5L65 68ZM35.6 92.3L34.2 93.2L33.8 94L33.9 94.5L35.6 93.1Z"
          />
        </svg>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.fill} />
        </span>
        <p className={styles.label} role="status">
          Loading Experience...
        </p>
      </div>

      <noscript>
        <style>{`html,body{overflow:auto!important}html{background:#fff!important}.${styles.boot}{display:none}`}</style>
      </noscript>
    </div>
  );
}
