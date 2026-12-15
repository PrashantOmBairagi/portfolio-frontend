import {
  BracketsCurly,
  Cloud,
  Cpu,
  Database,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";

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
      className="surface-paper border-y border-line py-20 sm:py-24"
    >
      <div className="shell">
        <header className="grid gap-6 pb-10 sm:pb-12 lg:grid-cols-12 lg:items-end">
          <h2
            id="skills-heading"
            className="display text-[2.7rem] text-fg sm:text-[3.3rem] lg:col-span-7 lg:text-[4rem]"
          >
            The stack, annotated.
          </h2>
          <p className="max-w-[42ch] font-sans text-[15px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            I build for the second year: migrations, logs, and the bug that only
            appears in month three. From circuit boards to cloud servers.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-x-14 gap-y-12 md:grid-cols-2 lg:gap-x-20">
          {CAPABILITIES.map((cat) => {
            const GroupIcon = cat.icon;

            return (
              <article
                key={cat.title}
                className="border-t-2 border-line-strong pt-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.5rem] font-bold leading-snug tracking-[-0.025em] text-fg">
                      {cat.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] font-medium leading-relaxed text-muted">
                      {cat.subtitle}
                    </p>
                  </div>
                  <GroupIcon
                    size={22}
                    weight="regular"
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-fg"
                  />
                </div>

                <p className="mt-4 max-w-[54ch] font-sans text-[15px] leading-[1.7] text-muted">
                  {cat.description}
                </p>

                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-line pt-4 font-mono text-[11.5px] text-fg">
                  {cat.skills.map((skill) => (
                    <li key={skill} className="min-w-0 break-words leading-snug">
                      {skill}
                    </li>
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
