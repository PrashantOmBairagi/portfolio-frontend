"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  CaretDown,
  CaretUp,
  CheckCircle,
  Cloud,
  DownloadSimple,
  GithubLogo,
  ListBullets,
  RocketLaunch,
  ShieldCheck,
  WarningCircle,
} from "@phosphor-icons/react";
import { useState } from "react";
import DotRevealShowcase from "./DotRevealShowcase";

interface Metric {
  label: string;
  value: string;
  provenance?: string;
}

interface Project {
  id: string;
  title: string;
  badge: string;
  live?: boolean;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  metrics: Metric[];
  problem: string;
  solution: string;
  keyFeatures: string[];
  architecture: string[];
  deployment: string;
  futureRoadmap: string[];
  techStack: string[];
  links: { label: string; href: string; icon: "demo" | "github" | "docs" }[];
  callout: string;
}

const PROJECTS: Project[] = [
  {
    id: "kharcha-pani",
    title: "Kharcha Pani",
    badge: "In Production",
    live: true,
    tagline: "Finance & Expense Engine",
    description:
      "A Spring Boot backend that powers a live Android finance app with 40+ active users, multi-tenant data isolation, month-wise budgets, JWT auth, and PostgreSQL. Runs in Docker on AWS EC2 behind Nginx.",
    image: "/assets/kharcha_pani_logo.jpg",
    imageAlt: "Kharcha Pani Production Logo",
    metrics: [
      { label: "Active Users", value: "40+", provenance: "Internal user registry / Verified Q3 2026" },
      { label: "REST Endpoints", value: "20+", provenance: "OpenAPI / Swagger spec / Tested" },
      { label: "Auth", value: "Stateless JWT", provenance: "HMAC-SHA256 / Bearer tokens" },
      { label: "Hosting", value: "AWS EC2", provenance: "ap-south-1 / Dockerized" },
    ],
    problem:
      "Most finance trackers are just frontend wrappers around third-party APIs. I wanted to own the whole backend: auth, database, validation, deployment.",
    solution:
      "Built a clean Controller → Service → Repository stack with Spring Security JWT filters, strict DTO validation, and global exception handling. Everything containerized with Docker.",
    keyFeatures: [
      "Stateless JWT authentication with custom filter chain",
      "Per-user query isolation at the repository layer",
      "Month-wise budget carry-over with automatic period generation",
      "Global exception handler for uniform error responses",
      "Live API consumption by a native Android client",
    ],
    architecture: [
      "Android Client (HTTPS / REST API)",
      "Nginx Reverse Proxy (TLS 1.3 Termination, Port 443)",
      "Spring Security Filter (Bearer JWT / Stateless)",
      "Controller Layer (Spring MVC / DTO Validation)",
      "Service Layer (@Transactional / Business Logic)",
      "Hibernate JPA (ORM / HikariCP Pool)",
      "MySQL Database (TCP / JDBC Port 3306)",
    ],
    deployment:
      "Multi-stage Docker build on AWS EC2. Nginx handles SSL termination. MySQL runs on a separate instance. Security groups manage network access.",
    futureRoadmap: [
      "Redis caching for analytics queries",
      "Docker Compose for local multi-container testing",
      "Automated spending forecast engine",
    ],
    techStack: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "MySQL",
      "Docker",
      "AWS EC2",
      "Nginx",
      "Swagger UI",
    ],
    links: [
      { label: "kharchapani.live", href: "https://www.kharchapani.live", icon: "demo" },
      { label: "Swagger UI", href: "https://43.204.7.243/swagger-ui/index.html", icon: "docs" },
      { label: "GitHub", href: "https://github.com/PrashantOmBairagi/kharcha-pani", icon: "github" },
    ],
    callout: "Hardened against SQL and parameter injection with Spring Data Pageable field allowlists.",
  },
  {
    id: "portfolio-contact-api",
    title: "Portfolio Contact API",
    badge: "Live Utility",
    live: true,
    tagline: "Backend for this portfolio's contact form",
    description:
      "You know those contact forms that just use Formspree or EmailJS? I built my own backend instead. Spring Boot service that validates inputs, stores them in PostgreSQL, and sends email notifications. Multi-stage Docker builds isolate compilation tooling from runtime artifacts, cutting container image size from ~600MB to 142MB.",
    image: "/assets/contact-api.png",
    imageAlt: "Portfolio Contact API Architecture",
    metrics: [
      { label: "Email", value: "Spring SMTP", provenance: "TLS port 587 / Async dispatch" },
      { label: "Database", value: "Neon PostgreSQL", provenance: "Serverless pool / SSL verify-full" },
      { label: "Health Check", value: "/actuator", provenance: "Spring Boot Actuator / Live probe" },
      { label: "Hosting", value: "Render / AWS", provenance: "Docker container / Auto-restart" },
    ],
    problem:
      "Third-party form services give you zero control over your data pipeline, no audit logs, and no custom security. I wanted full ownership.",
    solution:
      "Custom Spring Boot REST service: form submission → DTO validation → email dispatch → database persistence. Clean and auditable.",
    keyFeatures: [
      "Strict input validation and email formatting",
      "CORS security filters",
      "Global exception handling",
      "Automated health check endpoint",
    ],
    architecture: [
      "Next.js Web Client (HTTPS / TLS 1.3 on Vercel)",
      "REST API Endpoint (POST /api/v1/contact via HTTPS)",
      "Controller & Service (Jakarta Validation / DTO)",
      "Spring Mail Dispatcher (SMTP over TLS / Port 587)",
      "Neon PostgreSQL (TCP / JDBC with SSL)",
    ],
    deployment: "Containerized web service with automated SSL, connected to a cloud PostgreSQL instance.",
    futureRoadmap: [
      "Rate limiting with Bucket4j",
      "Admin dashboard for submission telemetry",
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Mail",
      "PostgreSQL",
      "Spring Data JPA",
      "Hibernate",
      "Render",
      "AWS EC2",
    ],
    links: [
      { label: "Health Endpoint", href: "https://43.204.7.243/contact-api/health-check", icon: "demo" },
      { label: "GitHub", href: "https://github.com/PrashantOmBairagi/portfolio-backend-api", icon: "github" },
    ],
    callout: "No third-party form intermediaries. Full log auditability.",
  },
  {
    id: "central-locking",
    title: "Smart Central Locking",
    badge: "1+ Year Daily Use",
    live: false,
    tagline: "Custom embedded access control",
    description:
      "An ATmega328-based RF transceiver system I built from scratch. It unlocks my car door wirelessly using 433 MHz signals. It's been running daily for over a year without a single failure.",
    image: "/assets/Central lock schematic.png",
    imageAlt: "Smart Central Locking Schematic",
    metrics: [
      { label: "Uptime", value: "365+ Days", provenance: "In-vehicle daily operation / Verified 2025–2026" },
      { label: "Frequency", value: "433 MHz", provenance: "ASK modulation / Superheterodyne" },
      { label: "Controller", value: "ATmega328", provenance: "16 MHz crystal / 5V regulated" },
      { label: "Actuation", value: "Relay Drivers", provenance: "Optocoupler isolated / 10A contacts" },
    ],
    problem:
      "Older vehicles don't have wireless entry. Retail kits are expensive, bulky, and not optimized for low power. I wanted to build my own from components.",
    solution:
      "Designed a custom transceiver board around ATmega328 logic. RF modules handle signal transmission, optoisolated relays drive the door actuators.",
    keyFeatures: [
      "433 MHz RF transmitter/receiver with noise filtering",
      "Custom signal preamble matching for noise rejection",
      "High-current optoisolated relay driver interface",
      "Daily reliability in a daily-driven vehicle for over a year",
    ],
    architecture: [
      "Handheld Transmitter (433.92 MHz RF / ASK Modulation)",
      "RF Receiver & Filter (Superheterodyne / Analog Squelch)",
      "ATmega328 MCU (GPIO Interrupts / Frame Validation)",
      "Optoisolated Drivers (PC817 Optocouplers / 12V Relays)",
      "Door Lock Actuators (High-Current 12V DC Solenoid Pulses)",
    ],
    deployment:
      "Installed in a junction box inside the vehicle cabin. Wired into the vehicle's electrical distribution and central locking actuators.",
    futureRoadmap: [
      "Rolling code encryption",
      "Low-power sleep modes for battery conservation",
    ],
    techStack: [
      "ATmega328",
      "Arduino",
      "RF 433 MHz",
      "Circuit Design",
      "Relay Logic",
      "Embedded C++",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/PrashantOmBairagi/Smart-Central-Locking-System", icon: "github" },
    ],
    callout: "Hardware-to-software root engineering. Long-term mechanical reliability.",
  },
];

const APK_URL = "https://www.kharchapani.live";

function splitHop(hop: string): { label: string; protocol: string } {
  const open = hop.lastIndexOf(" (");
  if (open === -1) return { label: hop, protocol: "" };
  return { label: hop.slice(0, open), protocol: hop.slice(open + 1) };
}

function DetailsHeading({
  icon: Icon,
  children,
}: {
  icon: typeof WarningCircle;
  children: React.ReactNode;
}) {
  return (
    <h4 className="label flex items-center gap-2 text-fg">
      <Icon size={13} className="shrink-0 text-muted" aria-hidden="true" />
      {children}
    </h4>
  );
}

function ProjectPlate({ project }: { project: Project }) {
  const isWide = project.id === "central-locking";
  const plateClass = `block shrink-0 overflow-hidden rounded-plate border border-line bg-panel ${
    isWide ? "h-40 w-56 sm:h-44 sm:w-64" : "h-40 w-40 sm:h-48 sm:w-48"
  }`;

  const img = (
    <img
      src={project.image}
      alt={project.imageAlt}
      width={isWide ? 1637 : 1024}
      height={isWide ? 1252 : 1024}
      loading="lazy"
      className="h-full w-full object-cover object-center transition-transform duration-200 group-hover/plate:scale-[1.03]"
    />
  );

  if (project.id === "kharcha-pani") {
    return (
      <a
        href="https://www.kharchapani.live"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Kharcha Pani live site"
        className={`group/plate ${plateClass} transition-colors duration-150 hover:border-flag`}
      >
        {img}
      </a>
    );
  }

  return <div className={plateClass}>{img}</div>;
}

function ProjectArchitecture({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <div className={`border-t-2 border-fg pt-5 ${compact ? "flex h-full flex-col" : ""}`}>
      <div className="flex items-center justify-between gap-4 pb-3">
        <h4 className="label text-fg">Architecture Flow</h4>
        <ShieldCheck size={14} className="text-muted" aria-hidden="true" />
      </div>

      <ol className={compact ? "mt-2" : "mt-3"}>
        {project.architecture.map((hop, i) => {
          const { label, protocol } = splitHop(hop);
          const isLast = i === project.architecture.length - 1;

          return (
            <li key={`${project.id}-${i}`} className="grid grid-cols-[20px_1fr] gap-x-3">
              <div className="relative flex justify-center">
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-4 bottom-0 w-px -translate-x-1/2 bg-line"
                  />
                )}
                <span className="relative z-10 bg-surface pt-0.5 font-mono text-[9px] font-semibold leading-[14px] text-muted tabular">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className={isLast ? "" : compact ? "pb-3" : "pb-4"}>
                <p className="text-[12.5px] font-medium leading-snug text-fg">{label}</p>
                {protocol && (
                  <p className="mt-0.5 font-mono text-[10px] leading-snug text-muted">
                    {protocol}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <p className={`border-t border-line pt-4 text-[12px] leading-relaxed text-muted ${compact ? "mt-auto pt-4" : "mt-4"}`}>
        {project.callout}
      </p>
    </div>
  );
}

function ProjectActions({
  project,
  isExpanded,
  detailsId,
  onToggle,
}: {
  project: Project;
  isExpanded: boolean;
  detailsId: string;
  onToggle: () => void;
}) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-2.5">
      {project.id === "kharcha-pani" && (
        <a
          href={APK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-sm"
        >
          <DownloadSimple size={14} weight="bold" aria-hidden="true" />
          <span>Download APK</span>
        </a>
      )}

      {project.links.map((link) => {
        const isKharchaLive =
          project.id === "kharcha-pani" && link.label === "kharchapani.live";

        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              isKharchaLive
                ? "btn btn-sm border-[#ff6b35] bg-[#ff6b35] text-white hover:border-[#e55a27] hover:bg-[#e55a27]"
                : "btn btn-secondary btn-sm"
            }
          >
            {link.icon === "github" && <GithubLogo size={14} aria-hidden="true" />}
            {link.icon === "docs" && <BookOpen size={14} aria-hidden="true" />}
            {link.icon === "demo" && <ArrowUpRight size={14} aria-hidden="true" />}
            <span>{link.label}</span>
          </a>
        );
      })}

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={isExpanded ? detailsId : undefined}
        aria-label={`${isExpanded ? "Hide" : "Show"} details for ${project.title}`}
        className={`btn btn-secondary btn-sm ${isExpanded ? "border-line-strong text-fg" : ""}`}
      >
        <span>{isExpanded ? "Less" : "Details"}</span>
        {isExpanded ? (
          <CaretUp size={13} aria-hidden="true" />
        ) : (
          <CaretDown size={13} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

function ProjectExpandedDetails({
  project,
  detailsId,
  columns = 3,
}: {
  project: Project;
  detailsId: string;
  columns?: 2 | 3;
}) {
  return (
    <motion.div
      id={detailsId}
      initial={{ y: 12 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`mt-10 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 ${
        columns === 3 ? "lg:grid-cols-3" : ""
      }`}
    >
      <section className="border-t border-line pt-4">
        <DetailsHeading icon={WarningCircle}>Why It Exists</DetailsHeading>
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">{project.problem}</p>
      </section>

      <section className="border-t border-line pt-4">
        <DetailsHeading icon={CheckCircle}>How I Built It</DetailsHeading>
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">{project.solution}</p>
      </section>

      <section className="border-t border-line pt-4">
        <DetailsHeading icon={ListBullets}>Key Capabilities</DetailsHeading>
        <ul className="mt-2.5 space-y-2">
          {project.keyFeatures.map((feature) => (
            <li
              key={feature}
              className="flex gap-2.5 text-[12.5px] leading-relaxed text-muted"
            >
              <span
                aria-hidden="true"
                className="mt-[0.55em] h-[3px] w-[3px] shrink-0 bg-muted"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line pt-4">
        <DetailsHeading icon={Cloud}>Infrastructure</DetailsHeading>
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">{project.deployment}</p>
      </section>

      <section className="border-t border-line pt-4">
        <DetailsHeading icon={RocketLaunch}>What&apos;s Next</DetailsHeading>
        <ul className="mt-2.5 space-y-2">
          {project.futureRoadmap.map((item) => (
            <li
              key={item}
              className="flex gap-2.5 text-[12.5px] leading-relaxed text-muted"
            >
              <span
                aria-hidden="true"
                className="mt-[0.55em] h-[3px] w-[3px] shrink-0 bg-muted"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </motion.div>
  );
}

export default function ProjectStack() {
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const featuredProject = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);
  const featuredExpanded = !!expandedProjects[featuredProject.id];
  const featuredDetailsId = `project-${featuredProject.id}-details`;
  const featuredTitleId = `project-${featuredProject.id}-title`;

  return (
    <section id="projects" className="surface-canvas relative py-28 sm:py-36">
      <div className="shell">
        <header className="flex flex-col gap-6 pb-8 md:flex-row md:items-end md:justify-between md:gap-12">
          <div>
            <h2 className="max-w-[18ch] font-display text-[2.4rem] leading-[0.98] tracking-[-0.03em] text-fg sm:text-[3.1rem] sm:tracking-[-0.035em] lg:text-[3.8rem]">
              Actual work, running in production.
            </h2>
          </div>
          <p className="max-w-[38ch] font-sans text-[15px] leading-[1.65] text-muted md:text-right">
            Built for production, not as tutorials or demo apps.{" "}
            <span className="text-fg">Maintained systems with active users.</span>
          </p>
        </header>
      </div>

      <DotRevealShowcase />

      <div className="shell">
        {/* Featured flagship project — Kharcha Pani (full-width spread) */}
        <article
          className="border-t border-line py-12 lg:py-16"
          aria-labelledby={featuredTitleId}
        >
          <div className="grid grid-cols-1 gap-x-10 gap-y-9 lg:grid-cols-12 lg:gap-x-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-4">
                <span className={`tag ${featuredProject.live ? "text-fg" : ""}`}>
                  {featuredProject.live ? (
                    <span className="tick" aria-hidden="true" />
                  ) : (
                    <span
                      className="inline-block h-[7px] w-[7px] border border-line-strong"
                      aria-hidden="true"
                    />
                  )}
                  <span>{featuredProject.badge}</span>
                </span>
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
              </div>

              <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
                <ProjectPlate project={featuredProject} />
                <div className="min-w-0">
                  <h3
                    id={featuredTitleId}
                    className="font-display text-[2.15rem] leading-[1.0] tracking-[-0.03em] text-fg sm:text-[2.6rem]"
                  >
                    {featuredProject.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                    {featuredProject.tagline}
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-[70ch] text-[15px] leading-[1.7] text-muted">
                {featuredProject.description}
              </p>

              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-5 lg:grid-cols-4">
                {featuredProject.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="label">{metric.label}</dt>
                    <dd className="tabular mt-1.5 font-mono text-[18px] font-medium leading-tight text-fg sm:text-[19px]">
                      {metric.value}
                    </dd>
                    {metric.provenance && (
                      <dd className="mt-1.5 font-mono text-[10px] leading-snug text-muted">
                        {metric.provenance}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="label text-fg">Stack</span>
                <p className="font-mono text-[10.5px] leading-relaxed text-muted">
                  {featuredProject.techStack.join(" / ")}
                </p>
              </div>

              <ProjectActions
                project={featuredProject}
                isExpanded={featuredExpanded}
                detailsId={featuredDetailsId}
                onToggle={() => toggleExpand(featuredProject.id)}
              />
            </div>

            <aside
              className="lg:col-span-4 lg:self-start"
              aria-label={`${featuredProject.title} architecture`}
            >
              <ProjectArchitecture project={featuredProject} />
            </aside>
          </div>

          {featuredExpanded && (
            <ProjectExpandedDetails
              project={featuredProject}
              detailsId={featuredDetailsId}
              columns={3}
            />
          )}
        </article>

        {/* Secondary projects — two parallel columns below Kharcha Pani */}
        <div className="grid grid-cols-1 gap-12 border-t border-line pt-12 lg:grid-cols-2 lg:gap-14 lg:pt-16">
          {secondaryProjects.map((project) => {
            const isExpanded = !!expandedProjects[project.id];
            const detailsId = `project-${project.id}-details`;
            const titleId = `project-${project.id}-title`;

            return (
              <article
                key={project.id}
                className="flex h-full flex-col"
                aria-labelledby={titleId}
              >
                <div className="flex flex-1 flex-col">
                  <div className="flex items-center gap-4">
                    <span className={`tag ${project.live ? "text-fg" : ""}`}>
                      {project.live ? (
                        <span className="tick" aria-hidden="true" />
                      ) : (
                        <span
                          className="inline-block h-[7px] w-[7px] border border-line-strong"
                          aria-hidden="true"
                        />
                      )}
                      <span>{project.badge}</span>
                    </span>
                    <span className="h-px flex-1 bg-line" aria-hidden="true" />
                  </div>

                  <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
                    <ProjectPlate project={project} />
                    <div className="min-w-0">
                      <h3
                        id={titleId}
                        className="font-display text-[2rem] leading-[1.02] tracking-[-0.03em] text-fg sm:text-[2.3rem]"
                      >
                        {project.title}
                      </h3>
                      <p className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-[15px] leading-[1.7] text-muted">
                    {project.description}
                  </p>

                  <div className="mt-auto pt-7">
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-5">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <dt className="label">{metric.label}</dt>
                          <dd className="tabular mt-1.5 font-mono text-[17px] font-medium leading-tight text-fg sm:text-[18px]">
                            {metric.value}
                          </dd>
                          {metric.provenance && (
                            <dd className="mt-1.5 font-mono text-[10px] leading-snug text-muted">
                              {metric.provenance}
                            </dd>
                          )}
                        </div>
                      ))}
                    </dl>

                    <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="label text-fg">Stack</span>
                      <p className="font-mono text-[10.5px] leading-relaxed text-muted">
                        {project.techStack.join(" / ")}
                      </p>
                    </div>

                    <ProjectActions
                      project={project}
                      isExpanded={isExpanded}
                      detailsId={detailsId}
                      onToggle={() => toggleExpand(project.id)}
                    />
                  </div>
                </div>

                <div className="mt-9">
                  <ProjectArchitecture project={project} compact />
                </div>

                {isExpanded && (
                  <ProjectExpandedDetails
                    project={project}
                    detailsId={detailsId}
                    columns={2}
                  />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
