import Image from "next/image";
import { TECH_STACK } from "@/lib/site-content";
import styles from "./Hero.module.css";

export default function TechStack() {
  return (
    <ul className={styles.stack} aria-label="Core technology stack">
      {TECH_STACK.map((tech) => (
        <li key={tech.name} className={styles.stackItem}>
          <span className={styles.iconWrap} aria-hidden="true">
            <Image
              src={tech.icon}
              alt=""
              width={27}
              height={27}
              loading="lazy"
              unoptimized
              className={styles.icon}
            />
          </span>
          <span className={styles.stackLabel}>{tech.name}</span>
        </li>
      ))}
    </ul>
  );
}
