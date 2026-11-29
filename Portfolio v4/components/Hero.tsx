"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { ArrowRight, DownloadSimple } from "@phosphor-icons/react";
import HeroBackdrop from "./HeroBackdrop";
import SiteNav from "./SiteNav";
import TechStack from "./TechStack";
import { HERO } from "@/lib/site-content";
import styles from "./Hero.module.css";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const copyContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.085, delayChildren: 0.28 },
  },
};

const copyItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className={styles.page}
      aria-labelledby="hero-heading"
    >
      <div className={styles.layout}>
        <motion.div
          className={styles.frame}
          initial={{ opacity: 0, scale: 0.994 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <SiteNav />
          <HeroBackdrop />

          <div className={styles.content}>
            <motion.div
              className={styles.copy}
              variants={copyContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.h1
                id="hero-heading"
                className={styles.headline}
                variants={copyItem}
              >
                <span className={styles.line}>{HERO.headline.lead}</span>{" "}
                <span className={styles.line}>{HERO.headline.middle}</span>{" "}
                <span className={styles.line}>
                  {HERO.headline.tail}{" "}
                  <span className={styles.highlight}>
                    {HERO.headline.highlight}.
                  </span>
                </span>
              </motion.h1>

              <motion.p className={styles.lede} variants={copyItem}>
                {HERO.description}
              </motion.p>

              <motion.div className={styles.actions} variants={copyItem}>
                <a className={styles.primary} href={HERO.primaryCta.href}>
                  <span className={styles.desktopLabel}>
                    {HERO.primaryCta.label}
                  </span>
                  <span className={styles.mobileLabel}>
                    {HERO.primaryCta.shortLabel}
                  </span>
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </a>

                <a
                  className={styles.secondary}
                  href={HERO.secondaryCta.href}
                  download={HERO.secondaryCta.fileName}
                  aria-label="Download Prashant's resume (PDF)"
                >
                  <DownloadSimple size={15} aria-hidden="true" />
                  <span className={styles.desktopLabel}>
                    {HERO.secondaryCta.label}
                  </span>
                  <span className={styles.mobileLabel}>Resume</span>
                </a>
              </motion.div>

              <motion.div className={styles.stackWrap} variants={copyItem}>
                <TechStack />
              </motion.div>
            </motion.div>

            <motion.div
              className={styles.portraitZone}
              initial={{ opacity: 0, y: 26, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.24, ease: EASE }}
            >
              <Image
                src="/assets/prashant-cutout.png"
                alt="Prashant Bairagi, Java backend engineer, standing with his arms crossed"
                width={1082}
                height={1453}
                priority
                quality={90}
                sizes="(max-width: 1099px) 100vw, 57vw"
                className={styles.portrait}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
