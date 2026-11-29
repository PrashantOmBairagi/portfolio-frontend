import Image from "next/image";
import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import SectionHeader from "./SectionHeader";
import { FEATURED_PROJECT, PROJECTS } from "@/lib/site-content";
import styles from "./Projects.module.css";

function NewTabNote() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}

export default function Projects() {
  return (
    <section
      id="projects"
      className={`section-shell section ${styles.section}`}
      aria-labelledby="projects-heading"
    >
      <SectionHeader
        id="projects-heading"
        index="02"
        label="Selected work"
        title={
          <>
            Real systems, running in{" "}
            <span className={styles.accent}>production.</span>
          </>
        }
        intro="Not tutorials. Not todo apps. Three systems I built, shipped, and still maintain."
      />

      <article className={styles.featured}>
        <div className={styles.featuredVisual}>
          <div className={styles.visualGlow} aria-hidden="true" />
          <span className={styles.visualIndex} aria-hidden="true">
            {FEATURED_PROJECT.index}
          </span>
          <div className={styles.appTile}>
            <Image
              src={FEATURED_PROJECT.image.src}
              alt={FEATURED_PROJECT.image.alt}
              width={1024}
              height={1024}
              sizes="(max-width: 899px) 144px, 168px"
              className={styles.appImage}
            />
          </div>
          <span className={styles.liveStatus}>
            <span className={styles.liveDot} aria-hidden="true" />
            {FEATURED_PROJECT.status}
          </span>
          <span className={styles.visualNote}>Android · Spring Boot · AWS</span>
        </div>

        <div className={styles.featuredBody}>
          <p className={styles.projectMeta}>
            <span>Featured project</span>
            <span className={styles.metaDivider} aria-hidden="true">
              /
            </span>
            <span className={styles.metaMuted}>
              {FEATURED_PROJECT.subtitle}
            </span>
          </p>

          <h3 className={styles.featuredTitle}>
            {FEATURED_PROJECT.title}
          </h3>

          <p className={styles.featuredDescription}>
            {FEATURED_PROJECT.description}
          </p>

          <dl className={styles.metrics}>
            {FEATURED_PROJECT.metrics.map((metric) => (
              <div key={metric.label} className={styles.metric}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>

          <ul className={styles.tags} aria-label="Kharcha Pani technology">
            {FEATURED_PROJECT.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className={styles.links}>
            <a
              className={styles.primaryLink}
              href={FEATURED_PROJECT.primaryLink.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {FEATURED_PROJECT.primaryLink.label}
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              <NewTabNote />
            </a>
            <a
              className={styles.secondaryLink}
              href={FEATURED_PROJECT.sourceLink.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubLogo size={16} aria-hidden="true" />
              {FEATURED_PROJECT.sourceLink.label}
              <NewTabNote />
            </a>
          </div>
        </div>
      </article>

      <div className={styles.grid}>
        {PROJECTS.map((project) => (
          <article key={project.title} className={styles.card}>
            <div
              className={`${styles.cardMedia} ${
                project.index === "03" ? styles.cardMediaLight : ""
              }`}
            >
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(max-width: 899px) 100vw, 50vw"
                className={`${styles.cardImage} ${
                  project.index === "03" ? styles.schematicImage : ""
                }`}
              />
              <span className={styles.cardStatus}>{project.status}</span>
              <span className={styles.cardIndex} aria-hidden="true">
                {project.index}
              </span>
            </div>

            <div className={styles.cardBody}>
              <p className={styles.cardSubtitle}>{project.subtitle}</p>
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardDescription}>{project.description}</p>

              <dl className={styles.cardMetrics}>
                {project.metrics.map((metric) => (
                  <div key={metric.label} className={styles.cardMetric}>
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                ))}
              </dl>

              <ul
                className={`${styles.tags} ${styles.cardTags}`}
                aria-label={`${project.title} technology`}
              >
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className={styles.cardLinks}>
                <a
                  className={styles.cardPrimaryLink}
                  href={project.primaryLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.primaryLink.label}
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  <NewTabNote />
                </a>
                {project.sourceLink ? (
                  <a
                    className={styles.cardSourceLink}
                    href={project.sourceLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.sourceLink.label}
                    <NewTabNote />
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
