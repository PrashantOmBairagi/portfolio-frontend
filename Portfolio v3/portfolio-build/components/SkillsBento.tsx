"use client";

import { motion } from "motion/react";
import {
  BracketsCurly,
  Cloud,
  Cpu,
  Database,
  type Icon,
} from "@phosphor-icons/react";

interface SkillCategory {
  title: string;
  subtitle: string;
  description: string;
  icon: Icon;
  skills: string[];
}

const CAPABILITIES: SkillCategory[] = [
  {
    title: "Java & Spring",
    subtitle: "Backend & Microservices",
    description:
      "Stateless REST APIs with Spring Boot 3: JWT security filters, transactional boundaries, and DTO validation. This is where I spend most of my time.",
    icon: BracketsCurly,
    skills: [
      "Java 17",
      "Spring Boot 3",
      "Spring Security",
      "Stateless JWT",
      "Spring Data JPA",
      "Hibernate ORM",
      "RESTful API Design",
      "DTO Validation",
      "Global Exception Handling",
      "Maven",
    ],
  },
  {
    title: "Databases",
    subtitle: "Data Modeling & Integrity",
    description:
      "Normalized schemas in 3NF across MySQL and PostgreSQL. Foreign key cascades, indexed queries, per-user isolation, and query profiling with EXPLAIN ANALYZE.",
    icon: Database,
    skills: [
      "MySQL 8+",
      "PostgreSQL (Neon)",
      "Schema Design (3NF)",
      "JPA Entity Mapping",
      "Query Optimization",
      "Transaction Concurrency",
      "Data Isolation",
      "Database Migrations",
    ],
  },
  {
    title: "Cloud & DevOps",
    subtitle: "Deployment & Infrastructure",
    description:
      "Docker multi-stage builds deployed to AWS EC2. Nginx reverse proxy with SSL, Linux daemons, security groups, and health checks. Production tooling and deployment automation.",
    icon: Cloud,
    skills: [
      "Docker",
      "AWS EC2",
      "Nginx HTTPS Proxy",
      "Linux / Bash",
      "Security Groups",
      "Vercel",
      "Postman",
      "Swagger / OpenAPI",
    ],
  },
  {
    title: "Problem Solving & Hardware",
    subtitle: "Algorithms + Embedded Systems",
    description:
      "200+ LeetCode problems and ATmega328 firmware in C++. I understand the path from transistor-level signals to JVM garbage collection, and I keep the integration end to end.",
    icon: Cpu,
    skills: [
      "200+ LeetCode",
      "Data Structures",
      "OOP Design",
      "C++ Firmware",
      "ATmega328 MCU",
      "RF 433 MHz",
      "Relay Drivers",
      "Circuit Design",
    ],
  },
];

export default function SkillsBento() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="surface-paper py-24 sm:py-28"
    >
      <div className="shell">
        <header className="border-b border-line pb-8 sm:pb-10">
          <p className="label">Capabilities / 01–04</p>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2
              id="skills-heading"
              className="display text-[2.6rem] text-fg sm:text-5xl lg:col-span-8 lg:text-[4rem]"
            >
              The stack, <em>annotated.</em>
            </h2>
            <p className="max-w-[32ch] font-sans text-[15px] leading-relaxed text-muted lg:col-span-4 lg:justify-self-end">
              From circuit boards to cloud servers.
            </p>
          </div>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* Manifest index */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="display max-w-[34ch] text-[1.9rem] text-fg sm:text-[2.4rem]">
              I build for the second year: migrations, logs, and the bug that
              only appears in month three.
            </p>
            <p className="mt-5 max-w-[36ch] font-sans text-[14px] leading-relaxed text-muted">
              The tools are only half of it. The other half is knowing what
              breaks first.
            </p>

            <ol className="mt-10 border-t border-line">
              {CAPABILITIES.map((cat, idx) => (
                <li
                  key={cat.title}
                  className="flex items-baseline gap-4 border-b border-line py-3.5"
                >
                  <span className="tabular w-5 shrink-0 font-mono text-[10px] leading-none text-muted">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-sans text-[13px] leading-snug text-fg">
                    {cat.title}
                  </span>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* Annotated groups */}
          <div className="border-t border-line lg:col-span-7">
            {CAPABILITIES.map((cat, idx) => {
              const GroupIcon = cat.icon;

              return (
                <motion.article
                  key={cat.title}
                  initial={{ y: 16 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative py-8 ${
                    idx < CAPABILITIES.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  {idx === 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 h-[2px] w-10 bg-flag"
                    />
                  )}

                  <div className="flex items-start gap-3">
                    <span className="tabular w-5 shrink-0 pt-[3px] font-mono text-[10px] leading-none text-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <GroupIcon
                          size={17}
                          weight="regular"
                          aria-hidden="true"
                          className="shrink-0 text-muted"
                        />
                        <h3 className="font-sans text-[15px] font-semibold leading-snug tracking-[-0.01em] text-fg sm:text-[16px]">
                          {cat.title}
                        </h3>
                      </div>
                      <p className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                        {cat.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 max-w-[62ch] font-sans text-[13.5px] leading-[1.7] text-muted">
                    {cat.description}
                  </p>

                  <ul className="mt-3.5 flex max-w-[68ch] flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-[10.5px] leading-relaxed text-muted">
                    {cat.skills.map((skill, skillIdx) => (
                      <li key={skill} className="flex items-center gap-2">
                        {skillIdx > 0 && (
                          <span aria-hidden="true" className="text-line-strong">
                            ·
                          </span>
                        )}
                        <span className="font-medium">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
