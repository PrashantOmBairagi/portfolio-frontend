"use client";

import { motion } from "motion/react";

interface TechItem {
  name: string;
  category: string;
  iconPath: string;
}

const TECH_ITEMS: TechItem[] = [
  {
    name: "Java",
    category: "Core Language",
    iconPath: "/assets/tech/java.svg",
  },
  {
    name: "Spring Boot",
    category: "Framework",
    iconPath: "/assets/tech/spring.svg",
  },
  {
    name: "Spring Security",
    category: "Stateless JWT",
    iconPath: "/assets/tech/springsecurity.svg",
  },
  {
    name: "MySQL",
    category: "Relational DB",
    iconPath: "/assets/tech/mysql.svg",
  },
  {
    name: "PostgreSQL",
    category: "Cloud DB (Neon)",
    iconPath: "/assets/tech/postgresql.svg",
  },
  {
    name: "Docker",
    category: "Containers",
    iconPath: "/assets/tech/docker.svg",
  },
  {
    name: "AWS EC2",
    category: "Cloud Compute",
    iconPath: "/assets/tech/amazonwebservices.svg",
  },
  {
    name: "JWT Auth",
    category: "Security Token",
    iconPath: "/assets/tech/jwt.svg",
  },
];

export default function TechStrip() {
  return (
    <section
      aria-labelledby="stack-heading"
      className="surface-paper py-7 sm:py-8"
    >
      <div className="shell">
        <div className="flex flex-col gap-1 pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <h2 id="stack-heading" className="label">
            Stack / Production
          </h2>
          <p className="label">08 tools · All proven in deployment</p>
        </div>

        <motion.ul
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-4 lg:grid-cols-8"
        >
          {TECH_ITEMS.map((item, idx) => (
            <li
              key={item.name}
              className="group bg-surface px-3 py-3 lg:px-2.5 xl:px-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="tabular font-mono text-[10px] leading-none text-muted">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <img
                  src={item.iconPath}
                  alt={item.name}
                  width={24}
                  height={24}
                  loading="lazy"
                  className="h-6 w-6 shrink-0 object-contain brightness-0 opacity-60"
                />
              </div>

              <p className="mt-3">
                <span className="font-sans text-[13px] font-semibold leading-tight text-fg underline decoration-transparent decoration-2 underline-offset-2 transition-colors duration-150 group-hover:decoration-flag">
                  {item.name}
                </span>
              </p>
              <p className="mt-1 font-mono text-[10px] leading-snug text-muted">
                {item.category}
              </p>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
