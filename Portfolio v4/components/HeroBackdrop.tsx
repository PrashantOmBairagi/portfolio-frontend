"use client";

import { motion } from "motion/react";
import styles from "./Hero.module.css";

export default function HeroBackdrop() {
  return (
    <motion.div
      className={styles.backdrop}
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.15, delay: 0.12, ease: "easeOut" }}
    >
      <div className={styles.aura} />
      <div className={styles.dotClusters}>
        <span className={`${styles.dotCluster} ${styles.dotClusterA}`} />
        <span className={`${styles.dotCluster} ${styles.dotClusterB}`} />
        <span className={`${styles.dotCluster} ${styles.dotClusterC}`} />
      </div>
      <div className={styles.chevronField} />
      <div className={styles.beamGlow} />
      <div className={styles.beams} />
      <div className={styles.portraitGlow} />
    </motion.div>
  );
}
