import Image from "next/image";
import {
  ArrowUpRight,
  DownloadSimple,
} from "@phosphor-icons/react/dist/ssr";
import SectionHeader from "./SectionHeader";
import { CONTACT, CREDENTIALS } from "@/lib/site-content";
import styles from "./Credentials.module.css";

export default function Credentials() {
  return (
    <section
      id="certifications"
      className={`section-shell section ${styles.section}`}
      aria-labelledby="certifications-heading"
    >
      <div className={styles.layout}>
        <aside className={styles.intro}>
          <SectionHeader
            id="certifications-heading"
            index="05"
            label="Credentials"
            title={
              <>
                Courses I actually{" "}
                <span className={styles.accent}>completed.</span>
              </>
            }
            intro="Six credentials outside the syllabus — from database internals to satellite telemetry."
          />

          <a
            className={styles.resumeLink}
            href={CONTACT.resume.href}
            download={CONTACT.resume.fileName}
          >
            <DownloadSimple size={15} aria-hidden="true" />
            Download resume
          </a>

          <div className={styles.introFoot}>
            <p className={styles.introNote}>
              Each row opens the original certificate in a new tab.
            </p>
            <span className={styles.dots} aria-hidden="true" />
          </div>
        </aside>

        <ol className={styles.list}>
          {CREDENTIALS.map((credential, index) => (
            <li key={credential.title} className={styles.item}>
              <a
                className={styles.row}
                href={credential.image.src}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className={styles.thumb}>
                  <Image
                    src={credential.image.src}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 72px, 96px"
                    className={styles.thumbImage}
                  />
                </span>

                <span className={styles.body}>
                  <span className={styles.meta}>
                    <span>{credential.issuer}</span>
                    <span className={styles.metaDot} aria-hidden="true">
                      ·
                    </span>
                    <span>{credential.standing}</span>
                  </span>
                  <span className={styles.title}>{credential.title}</span>
                  <span className={styles.description}>
                    {credential.description}
                  </span>
                  <span className={styles.tags}>
                    {credential.tags.join(" / ")}
                  </span>
                </span>

                <span className={styles.arrow} aria-hidden="true">
                  <ArrowUpRight size={16} weight="bold" />
                </span>

                <span className="sr-only">
                  {" "}
                  View certificate image (opens in a new tab).
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
