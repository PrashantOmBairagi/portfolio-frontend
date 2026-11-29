import SectionHeader from "./SectionHeader";
import { PHILOSOPHY } from "@/lib/site-content";
import styles from "./Philosophy.module.css";

export default function Philosophy() {
  return (
    <section
      id="about"
      className={`section-shell section ${styles.section}`}
      aria-labelledby="about-heading"
    >
      <div className={styles.panel}>
        <div className={styles.pattern} aria-hidden="true" />

        <div className={styles.inner}>
          <SectionHeader
            id="about-heading"
            index="04"
            label="Philosophy"
            title={
              <>
                Hardware brain,{" "}
                <span className={styles.accent}>server-side heart.</span>
              </>
            }
          />

          <div className={styles.body}>
            <div className={styles.paragraphs}>
              {PHILOSOPHY.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={index === 0 ? styles.lead : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <aside className={styles.facts}>
              <p className={styles.factsLabel}>At a glance</p>
              <dl className={styles.factList}>
                {PHILOSOPHY.facts.map((fact) => (
                  <div key={fact.label} className={styles.fact}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          <blockquote className={styles.quote}>
            <p className={styles.sanskrit} lang="sa">
              {PHILOSOPHY.quote.sanskrit}
            </p>
            <footer className={styles.translation}>
              &ldquo;{PHILOSOPHY.quote.translation}&rdquo;
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
