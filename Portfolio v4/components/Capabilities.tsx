import {
  BracketsCurly,
  CloudArrowUp,
  Cpu,
  Database,
} from "@phosphor-icons/react/dist/ssr";
import SectionHeader from "./SectionHeader";
import { CAPABILITIES, CAPABILITY_TRACE } from "@/lib/site-content";
import styles from "./Capabilities.module.css";

const ICONS = {
  "01": BracketsCurly,
  "02": Database,
  "03": CloudArrowUp,
  "04": Cpu,
} as const;

export default function Capabilities() {
  return (
    <section
      id="skills"
      className={`section-shell section ${styles.section}`}
      aria-labelledby="skills-heading"
    >
      <div className={styles.layout}>
        <div className={styles.intro}>
          <SectionHeader
            id="skills-heading"
            index="03"
            label="Capabilities"
            title={
              <>
                What I actually <span className={styles.accent}>work with.</span>
              </>
            }
            intro="From circuit boards to cloud servers — the tools I reach for when something has to stay up."
          />

          <div className={styles.trace}>
            <p className={styles.traceLabel}>A request in production</p>
            <ol className={styles.traceList}>
              {CAPABILITY_TRACE.map((step) => (
                <li key={step.index} className={styles.traceStep}>
                  <span className={styles.traceNode} aria-hidden="true" />
                  <span className={styles.traceIndex} aria-hidden="true">
                    {step.index}
                  </span>
                  <span className={styles.traceBody}>
                    <span className={styles.traceName}>{step.name}</span>
                    <span className={styles.traceNote}>{step.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.proof}>
            <span className={styles.proofValue}>200+</span>
            <span className={styles.proofLabel}>
              LeetCode problems, alongside the systems work.
            </span>
          </div>
        </div>

        <div className={styles.grid}>
          {CAPABILITIES.map((capability) => {
            const Icon = ICONS[capability.index as keyof typeof ICONS];

            return (
              <article key={capability.title} className={styles.panel}>
                <div className={styles.panelTop}>
                  <span className={styles.index}>{capability.index}</span>
                  <span className={styles.icon} aria-hidden="true">
                    <Icon size={19} weight="regular" />
                  </span>
                </div>
                <p className={styles.subtitle}>{capability.subtitle}</p>
                <h3 className={styles.title}>{capability.title}</h3>
                <p className={styles.description}>{capability.description}</p>
                <ul
                  className={styles.tags}
                  aria-label={`${capability.title} tools`}
                >
                  {capability.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
