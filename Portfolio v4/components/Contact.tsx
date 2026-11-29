import {
  ArrowUpRight,
  Clock,
  DownloadSimple,
  EnvelopeSimple,
  MapPin,
  Phone,
} from "@phosphor-icons/react/dist/ssr";
import CopyEmail from "./CopyEmail";
import { CONTACT, SOCIALS } from "@/lib/site-content";
import styles from "./Contact.module.css";

const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
  "Hello Prashant",
)}`;

export default function Contact() {
  return (
    <section
      id="contact"
      className={`section-shell section ${styles.section}`}
      aria-labelledby="contact-heading"
    >
      <div className={styles.panel}>
        <div className={styles.atmosphere} aria-hidden="true">
          <div className={styles.beam} />
          <div className={styles.glow} />
          <div className={styles.dots} />
        </div>

        <div className={styles.inner}>
          <div className={styles.topline}>
            <p className={styles.meta}>
              <span className={styles.index}>06</span>
              <span className={styles.rule} aria-hidden="true" />
              <span>Contact</span>
            </p>
            <p className={styles.status}>
              <span className={styles.statusDot} aria-hidden="true" />
              {CONTACT.availability}
            </p>
          </div>

          <div className={styles.grid}>
            <div className={styles.main}>
              <h2 id="contact-heading" className={styles.title}>
                Let&apos;s talk<span className={styles.titleDot}>.</span>
              </h2>
              <p className={styles.heading}>{CONTACT.heading}</p>

              <a className={styles.email} href={mailtoHref}>
                {CONTACT.email}
                <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
              </a>

              <div className={styles.details}>
                <a href={`tel:${CONTACT.phoneHref}`}>
                  <Phone size={13} aria-hidden="true" />
                  {CONTACT.phone}
                </a>
                <span>
                  <MapPin size={13} aria-hidden="true" />
                  {CONTACT.location}
                </span>
                <span>
                  <Clock size={13} aria-hidden="true" />
                  {CONTACT.timezone}
                </span>
              </div>

              <div className={styles.actions}>
                <a className={styles.primary} href={mailtoHref}>
                  <EnvelopeSimple size={15} aria-hidden="true" />
                  Email me
                </a>
                <a
                  className={styles.secondary}
                  href={CONTACT.resume.href}
                  download={CONTACT.resume.fileName}
                >
                  <DownloadSimple size={15} aria-hidden="true" />
                  Download resume
                </a>
              </div>
            </div>

            <aside className={styles.aside}>
              <p className={styles.note}>{CONTACT.note}</p>

              <div className={styles.socialsWrap}>
                <p className={styles.asideLabel}>Elsewhere</p>
                <ul className={styles.socials}>
                  {SOCIALS.map((social) => (
                    <li key={social.href}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {social.label}
                        <ArrowUpRight
                          size={13}
                          weight="bold"
                          aria-hidden="true"
                        />
                        <span className="sr-only">
                          {" "}
                          (opens in a new tab)
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <CopyEmail
                email={CONTACT.email}
                className={styles.copyButton}
              />
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
