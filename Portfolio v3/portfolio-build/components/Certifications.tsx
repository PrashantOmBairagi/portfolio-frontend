"use client";

import {
  Certificate,
  CloudCheck,
  Cpu,
  Trophy,
  X,
  type Icon,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";

interface CertItem {
  id: string;
  title: string;
  issuer: string;
  status: string;
  image: string;
  width: number;
  height: number;
  icon: Icon;
  details: string;
  skills: string[];
}

const CERTS: CertItem[] = [
  {
    id: "dbms",
    title: "Database Management Systems",
    issuer: "NPTEL (IIT)",
    status: "Elite Certification (2026)",
    image: "/assets/Database Management System.jpg",
    width: 1920,
    height: 1375,
    icon: Certificate,
    details: "Advanced relational algebra, normal forms (1NF-BCNF), SQL optimization, B+ trees, ACID transaction concurrency control, and index structures.",
    skills: ["SQL", "Relational Algebra", "Normalization", "Concurrency Control"],
  },
  {
    id: "aws",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Training & Certification",
    status: "Verified Credential",
    image: "/assets/AWS Cloud Practitioner Essentials.jpg",
    width: 1200,
    height: 896,
    icon: CloudCheck,
    details: "Core AWS cloud architecture, EC2 compute models, IAM policies, VPC security groups, S3, and cloud billing concepts.",
    skills: ["AWS EC2", "IAM", "VPC Networking", "Cloud Security"],
  },
  {
    id: "mems",
    title: "Fabrication Techniques for MEMS-Based Sensors",
    issuer: "NPTEL (IIT)",
    status: "Elite Certification (2025)",
    image: "/assets/Fabrication Techniques for MEMS-Based Sensors.jpg",
    width: 1920,
    height: 1375,
    icon: Cpu,
    details: "Micro-electromechanical systems, silicon micromachining, photolithography, cleanroom fabrication, and transducer physics.",
    skills: ["MEMS", "Microfabrication", "Sensor Physics", "Cleanroom Techniques"],
  },
  {
    id: "python",
    title: "The Joy of Computing Using Python",
    issuer: "NPTEL (IIT)",
    status: "Certified (2024)",
    image: "/assets/The Joy of Computing Using Python.jpg",
    width: 1920,
    height: 1375,
    icon: Trophy,
    details: "Algorithmic thinking, recursion, data structures, dynamic programming paradigms, and computational problem solving.",
    skills: ["Python", "Algorithms", "Recursion", "Data Structures"],
  },
  {
    id: "nokia-aiml",
    title: "Advanced AIML Training",
    issuer: "Nokia",
    status: "Industrial Training",
    image: "/assets/Nokia Advanced AIML Training.jpg",
    width: 1754,
    height: 1241,
    icon: Certificate,
    details: "Machine learning pipelines, predictive modeling, statistical validation, and telecommunications data analytics.",
    skills: ["Machine Learning", "Data Analytics", "Telecom Systems"],
  },
  {
    id: "gis",
    title: "Remote Sensing & GIS for Environmental Studies",
    issuer: "ISRO / IIRS",
    status: "Technical Course",
    image: "/assets/remote-sensing-gis.png",
    width: 862,
    height: 513,
    icon: Trophy,
    details: "Satellite telemetry, multispectral data analysis, spatial coordinates mapping, and digital image processing.",
    skills: ["Satellite Telemetry", "Spatial Analysis", "Data Processing"],
  },
];

function StatusMark({ verified }: { verified: boolean }) {
  return verified ? (
    <span className="tick" aria-hidden="true" />
  ) : (
    <span
      className="inline-block h-[7px] w-[7px] shrink-0 border border-line-strong"
      aria-hidden="true"
    />
  );
}

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedCert && !dialog.open) {
      dialog.showModal();
    } else if (!selectedCert && dialog.open) {
      dialog.close();
    }
  }, [selectedCert]);

  useEffect(() => {
    if (!selectedCert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedCert]);

  const openCert = (cert: CertItem, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelectedCert(cert);
  };

  const closeCert = () => {
    dialogRef.current?.close();
  };

  const handleDialogClose = () => {
    setSelectedCert(null);
    triggerRef.current?.focus();
  };

  const handleDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) closeCert();
  };

  const SelectedIcon = selectedCert?.icon;

  return (
    <section id="certifications" className="surface-paper relative py-20 sm:py-24">
      <div className="shell">
        <header className="flex flex-col gap-5 pb-8 md:flex-row md:items-end md:justify-between md:gap-12">
          <div>
            <h2 className="font-display text-[2.3rem] leading-[0.99] tracking-[-0.03em] text-fg sm:text-[3rem] sm:tracking-[-0.035em]">
              Courses I finished.
            </h2>
          </div>
          <p className="font-mono text-[10.5px] leading-relaxed text-muted md:text-right">
            Six credentials / 2024–2026
          </p>
        </header>

        <ul className="divide-y divide-line border-y border-line">
          {CERTS.map((cert) => {
            const verified = /elite|verified/i.test(cert.status);

            return (
              <li key={cert.id} className="group">
                <div className="grid grid-cols-[112px_1fr] items-start gap-x-4 gap-y-3 py-5 sm:grid-cols-[128px_1fr] sm:gap-x-5 sm:py-6 lg:grid-cols-12 lg:items-center lg:gap-x-6 lg:gap-y-0">
                  {/* Thumbnail opens the document */}
                  <button
                    type="button"
                    onClick={(event) => openCert(cert, event.currentTarget)}
                    className="h-[76px] w-28 self-start overflow-hidden rounded-input border border-line-strong bg-surface p-1 transition-colors duration-150 group-hover:border-flag sm:h-[88px] sm:w-32 lg:col-span-2 lg:self-center"
                    aria-label={`View ${cert.title} certificate`}
                  >
                    <CertImage
                      cert={cert}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>

                  <div className="min-w-0 lg:col-span-5">
                    <h3 className="font-display text-[1.25rem] leading-[1.15] tracking-[-0.025em] text-fg sm:text-[1.4rem]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 font-mono text-[10.5px] leading-relaxed text-muted lg:hidden">
                      {cert.issuer}
                    </p>
                    <div className="mt-1.5 flex min-h-11 items-center gap-2 lg:hidden">
                      <StatusMark verified={verified} />
                      <span
                        className={`min-w-0 font-mono text-[10px] leading-snug ${
                          verified ? "text-fg" : "text-muted"
                        }`}
                      >
                        {cert.status}
                      </span>
                      <button
                        type="button"
                        onClick={(event) => openCert(cert, event.currentTarget)}
                        className="ml-auto inline-flex min-h-11 min-w-11 shrink-0 items-center justify-end font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors duration-150 hover:text-fg"
                        aria-label={`View ${cert.title} certificate`}
                      >
                        <span>View</span>
                      </button>
                    </div>
                  </div>

                  <p className="hidden font-mono text-[10.5px] leading-relaxed text-muted lg:col-span-2 lg:block">
                    {cert.issuer}
                  </p>

                  <div className="hidden items-center gap-2 lg:col-span-2 lg:flex">
                    <StatusMark verified={verified} />
                    <span
                      className={`font-mono text-[10px] leading-snug ${
                        verified ? "text-fg" : "text-muted"
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>

                  <div className="hidden lg:col-span-1 lg:col-start-auto lg:block lg:justify-self-end">
                    <button
                      type="button"
                      onClick={(event) => openCert(cert, event.currentTarget)}
                      className="inline-flex min-h-11 min-w-11 items-center justify-center font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-150 hover:text-fg group-hover:text-fg group-hover:underline group-hover:decoration-flag group-hover:decoration-1 group-hover:underline-offset-4"
                      aria-label={`View ${cert.title} certificate`}
                    >
                      <span>View</span>
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Certificate lightbox, styled as a paper document */}
      <dialog
        ref={dialogRef}
        onClose={handleDialogClose}
        onClick={handleDialogClick}
        aria-labelledby={selectedCert ? "cert-dialog-title" : undefined}
        aria-describedby={selectedCert ? "cert-dialog-details" : undefined}
        className="cert-dialog fixed inset-0 z-50 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-panel border border-line-strong bg-surface p-0 text-fg"
      >
        {selectedCert && SelectedIcon && (
          <>
            <div className="h-[2px] w-full bg-flag" aria-hidden="true" />

            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-surface px-5 py-4 sm:px-6">
              <div className="flex min-w-0 items-start gap-3">
                <span
                  className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-input border border-line bg-raised text-fg"
                  aria-hidden="true"
                >
                  <SelectedIcon size={15} />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                    {selectedCert.issuer}
                  </p>
                  <h4
                    id="cert-dialog-title"
                    className="mt-1 font-display text-[1.2rem] leading-tight tracking-[-0.025em] text-fg sm:text-[1.4rem]"
                  >
                    {selectedCert.title}
                  </h4>
                </div>
              </div>

              <button
                type="button"
                onClick={closeCert}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-input border border-line text-muted transition-colors duration-150 hover:border-line-strong hover:text-fg"
                aria-label="Close certificate preview"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 pb-6 pt-5 sm:px-6">
              <div className="border border-line-strong bg-raised p-2">
                <CertImage
                  cert={selectedCert}
                  loading="eager"
                  className="mx-auto block min-h-[200px] max-h-[52vh] w-full object-contain"
                />
              </div>

              <p
                id="cert-dialog-details"
                className="mt-5 max-w-[68ch] text-[13px] leading-relaxed text-muted"
              >
                {selectedCert.details}
              </p>

              <div className="mt-4 border-t border-line pt-3.5">
                <p className="label">Skills</p>
                <p className="mt-1.5 font-mono text-[10.5px] leading-relaxed text-fg">
                  {selectedCert.skills.join(" / ")}
                </p>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}

function CertImage({
  cert,
  className,
  loading = "lazy",
}: {
  cert: CertItem;
  className: string;
  loading?: "lazy" | "eager";
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${cert.title} certificate preview unavailable`}
        className={`${className} flex flex-col items-center justify-center gap-2 bg-raised text-muted`}
      >
        <Certificate size={22} aria-hidden="true" />
        <span className="font-mono text-[10px]">Preview unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={cert.image}
      alt={`${cert.title} certificate from ${cert.issuer}`}
      width={cert.width}
      height={cert.height}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
