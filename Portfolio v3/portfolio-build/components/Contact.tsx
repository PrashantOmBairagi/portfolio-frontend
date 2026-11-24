"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  DownloadSimple,
  EnvelopeSimple,
  PaperPlaneTilt,
  SpinnerGap,
  WarningCircle,
} from "@phosphor-icons/react";

const EMAIL = "hello.prashantbairagi@gmail.com";

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/PrashantOmBairagi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/prashant-bairagi-kmlpr/" },
  { label: "LeetCode", href: "https://leetcode.com/u/prashantbairagi2018/" },
] as const;

function fieldClasses(hasError: boolean) {
  return [
    "w-full min-h-11 rounded-none border-b bg-transparent px-0 py-3",
    "text-base text-fg placeholder:text-muted/60 md:text-[15px]",
    "transition-colors duration-150 focus:border-flag",
    hasError ? "border-danger" : "border-line",
  ].join(" ");
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    const isPhoneValid = (val: string) => /^\+?[0-9][0-9\s\-()]{6,19}$/.test(val);
    const isEmailValid = (val: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val);

    if (name.length < 2) {
      errors.name = "Name must be at least 2 characters";
    }
    if (phone && isPhoneValid(phone) === false) {
      errors.phone = "Enter a valid phone number, or leave it blank";
    }
    if (isEmailValid(email) === false) {
      errors.email = "Please enter a valid email address";
    }
    if (message.length < 5) {
      errors.message = "Message must be at least 5 characters";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || status === "loading") return;

    setStatus("loading");

    const payload = {
      name: formData.name.trim(),
      phone: formData.phone.trim() || undefined,
      email: formData.email.trim(),
      message: formData.message.trim(),
      website: formData.website || undefined,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", phone: "", email: "", message: "", website: "" });
      } else if (response.status === 400) {
        const serverErrors = await response.json();
        setFieldErrors(serverErrors);
        setStatus("idle");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = () => {
    void navigator.clipboard.writeText(EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Message from ${formData.name || "you"}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || "N/A"}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="surface-canvas relative border-t border-line py-32"
    >
      <div className="shell">
        <div className="flex items-center gap-4">
          <p className="label whitespace-nowrap">Contact / Open</p>
          <span className="h-0 flex-1 border-t border-line" aria-hidden="true" />
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="contact-title"
            className="display text-5xl text-fg sm:text-6xl lg:col-span-7 lg:text-7xl"
          >
            Let&apos;s talk.
          </h2>
          <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted sm:text-base lg:col-span-5 lg:pb-1.5">
            Backend roles, internships, or a service that needs fixing. Email is
            the fastest way to reach me; I reply to every message.
          </p>
        </div>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-12 xl:gap-20">
          {/* Left — correspondence details */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="label">Email</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex min-h-11 max-w-full items-center break-words font-serif text-[19px] leading-snug tracking-[-0.01em] text-fg hover:underline hover:decoration-flag hover:decoration-2 hover:underline-offset-4 focus-visible:underline focus-visible:decoration-flag focus-visible:decoration-2 focus-visible:underline-offset-4 sm:text-[21px]"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-[2px] border border-line px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:border-line-strong hover:text-fg"
              >
                {copiedEmail ? (
                  <Check size={13} aria-hidden="true" />
                ) : (
                  <Copy size={13} aria-hidden="true" />
                )}
                <span>{copiedEmail ? "Copied" : "Copy email"}</span>
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copiedEmail ? "Email address copied to clipboard" : ""}
              </span>
            </div>

            <dl className="mt-10 divide-y divide-line border-y border-line">
              <div className="grid gap-1.5 py-4 sm:grid-cols-[7rem_1fr] sm:items-baseline sm:gap-4">
                <dt className="label">Location</dt>
                <dd className="text-sm leading-relaxed text-fg">
                  Jabalpur, Madhya Pradesh, India
                </dd>
              </div>
              <div className="grid gap-1.5 py-4 sm:grid-cols-[7rem_1fr] sm:items-baseline sm:gap-4">
                <dt className="label">Timezone</dt>
                <dd className="tabular font-mono text-[13px] leading-relaxed text-fg">
                  IST (UTC+5:30)
                </dd>
              </div>
              <div className="grid gap-1.5 py-4 sm:grid-cols-[7rem_1fr] sm:items-baseline sm:gap-4">
                <dt className="label">Availability</dt>
                <dd className="flex items-start gap-2.5 text-sm leading-relaxed text-fg">
                  <span className="tick mt-2 shrink-0" aria-hidden="true" />
                  <span>Open to backend roles &amp; internships</span>
                </dd>
              </div>
            </dl>

            <ul className="mt-8" role="list">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label} className="border-b border-line">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-150 hover:text-fg"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="/assets/resume.pdf"
              download="Prashant_Bairagi_Resume.pdf"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-line px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-fg transition-colors duration-150 hover:border-line-strong"
            >
              <DownloadSimple size={14} aria-hidden="true" />
              <span>Download resume</span>
              <span className="text-muted">PDF</span>
            </a>
          </motion.div>

          {/* Right — typed correspondence sheet */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-line-strong pt-4">
              <p id="contact-form-title" className="label text-fg">
                Send a message
              </p>
              <p className="label tabular">POST /api/contact</p>
            </div>

            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 border border-line bg-panel px-6 py-8 sm:px-8"
              >
                <span className="tick block h-2.5 w-2.5" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-2xl text-fg sm:text-3xl">
                  Message sent
                </h3>
                <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-muted">
                  Got it. I&apos;ll get back to you at the email address you left.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 inline-flex min-h-11 items-center justify-center rounded-[2px] border border-line px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-fg transition-colors duration-150 hover:border-line-strong"
                >
                  Send another
                </button>
              </div>
            ) : status === "error" ? (
              <div
                role="alert"
                className="mt-8 border border-line bg-panel px-6 py-8 sm:px-8"
              >
                <WarningCircle
                  size={20}
                  weight="bold"
                  className="text-danger"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-serif text-2xl text-fg sm:text-3xl">
                  Couldn&apos;t send
                </h3>
                <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-muted">
                  Something went wrong reaching the server. Use the email
                  fallback; it goes to the same inbox.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={mailtoUrl}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[2px] bg-flag px-4 font-sans text-[13px] font-semibold text-flag-ink transition-colors duration-150 hover:bg-flag/90 sm:w-auto"
                  >
                    <EnvelopeSimple size={15} weight="bold" aria-hidden="true" />
                    <span>Open email client</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-[2px] border border-line px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-fg transition-colors duration-150 hover:border-line-strong sm:w-auto"
                  >
                    Back to form
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-busy={status === "loading"}
                aria-labelledby="contact-form-title"
                className="mt-8 space-y-7"
              >
                <div className="sr-only" role="status" aria-live="polite">
                  {status === "loading" ? "Sending your message" : ""}
                </div>

                {/* Honeypot field for bot protection */}
                <div
                  className="pointer-events-none absolute top-0 left-0 h-0 w-0 overflow-hidden"
                  aria-hidden="true"
                  inert
                >
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    value={formData.website}
                    onChange={(e) => handleInputChange("website", e.target.value)}
                    autoComplete="off"
                    tabIndex={-1}
                  />
                </div>

                <div>
                  <label htmlFor="contact-name" className="label mb-2 block">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Your name"
                    aria-invalid={!!fieldErrors.name}
                    aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                    className={fieldClasses(!!fieldErrors.name)}
                  />
                  {fieldErrors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-2 flex items-start gap-1.5 font-mono text-[11px] leading-relaxed text-danger"
                    >
                      <WarningCircle
                        size={13}
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{fieldErrors.name}</span>
                    </p>
                  )}
                </div>

                <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-email" className="label mb-2 block">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="you@email.com"
                      aria-invalid={!!fieldErrors.email}
                      aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                      className={fieldClasses(!!fieldErrors.email)}
                    />
                    {fieldErrors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-2 flex items-start gap-1.5 font-mono text-[11px] leading-relaxed text-danger"
                      >
                        <WarningCircle
                          size={13}
                          className="mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{fieldErrors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="label mb-2 block">
                      Phone (optional)
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={!!fieldErrors.phone}
                      aria-describedby={fieldErrors.phone ? "contact-phone-error" : undefined}
                      className={fieldClasses(!!fieldErrors.phone)}
                    />
                    {fieldErrors.phone && (
                      <p
                        id="contact-phone-error"
                        role="alert"
                        className="mt-2 flex items-start gap-1.5 font-mono text-[11px] leading-relaxed text-danger"
                      >
                        <WarningCircle
                          size={13}
                          className="mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{fieldErrors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="label mb-2 block">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Role, project, or something that needs fixing"
                    aria-invalid={!!fieldErrors.message}
                    aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                    className={`${fieldClasses(!!fieldErrors.message)} resize-none`}
                  />
                  {fieldErrors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-2 flex items-start gap-1.5 font-mono text-[11px] leading-relaxed text-danger"
                    >
                      <WarningCircle
                        size={13}
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{fieldErrors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-[2px] bg-flag px-5 py-3 font-sans text-[13px] font-semibold text-flag-ink transition-colors duration-150 hover:bg-flag/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <SpinnerGap size={16} className="animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send message</span>
                      <PaperPlaneTilt size={16} weight="bold" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
