import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`section-shell ${styles.inner}`}>
        <p className={styles.brand}>
          <span>PB</span>
          <span className={styles.brandDot}>.</span>
        </p>

        <p className={styles.copy}>
          © 2026 Prashant Bairagi
          <span className={styles.separator} aria-hidden="true">
            ·
          </span>
          Java backend engineer
        </p>

        <a className={styles.top} href="#home">
          Back to top
          <ArrowUp size={13} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
