import type { ReactNode } from "react";
import styles from "./SectionHeader.module.css";

type SectionHeaderProps = {
  id?: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: string;
};

export default function SectionHeader({
  id,
  index,
  label,
  title,
  intro,
}: SectionHeaderProps) {
  return (
    <header className={styles.header}>
      <p className={styles.meta}>
        <span className={styles.index}>{index}</span>
        <span className={styles.rule} aria-hidden="true" />
        <span className={styles.label}>{label}</span>
      </p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {intro ? <p className={styles.intro}>{intro}</p> : null}
    </header>
  );
}
