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
