"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import {
  ArrowUp,
  Check,
  Code,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  PaperPlaneTilt,
  SpinnerGap,
  WarningCircle,
} from "@phosphor-icons/react";

const MoonlitPetals = dynamic(() => import("./MoonlitPetals"), {
  ssr: false,
  loading: () => null,
});

const EMAIL = "hello.prashantbairagi@gmail.com";

const SOCIAL_LINKS = [
  { label: "GitHub",    href: "https://github.com/PrashantOmBairagi",               Icon: GithubLogo    },
  { label: "LinkedIn",  href: "https://www.linkedin.com/in/prashant-bairagi-kmlpr/", Icon: LinkedinLogo  },
  { label: "LeetCode",  href: "https://leetcode.com/u/prashantbairagi2018/",         Icon: Code          },
  { label: "Instagram", href: "https://instagram.com/prashantbairagi_",              Icon: InstagramLogo },
] as const;

function fieldClasses(hasError: boolean) {
  return ["field", hasError ? "border-danger" : ""].join(" ");
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", message: "", website: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [sceneEnabled, setSceneEnabled] = useState(false);
  const sceneHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (isMobile === false) {
      setSceneEnabled(true);
      return;
    }
    if (isMobile !== true || sceneEnabled) return;
    if (typeof IntersectionObserver === "undefined") {
      setSceneEnabled(true);
      return;
    }
    // Trigger at #about section (Philosophy), ~2-3 sections before Contact
    const about = document.getElementById("about");
    if (!about) {
      setSceneEnabled(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSceneEnabled(true);
          io.disconnect();
        }
      },
      { rootMargin: "800px 0px", threshold: 0 }
    );
    io.observe(about);
    return () => io.disconnect();
  }, [isMobile, sceneEnabled]);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    const name    = formData.name.trim();
    const phone   = formData.phone.trim();
    const email   = formData.email.trim();
    const message = formData.message.trim();
    const isPhoneValid = (v: string) => /^\+?[0-9][0-9\s\-()]{6,19}$/.test(v);
    const isEmailValid = (v: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
    if (name.length < 2)                        errors.name    = "Name must be at least 2 characters";
    if (phone && !isPhoneValid(phone))           errors.phone   = "Enter a valid phone number, or leave it blank";
    if (!isEmailValid(email))                    errors.email   = "Please enter a valid email address";
    if (message.length < 5)                      errors.message = "Message must be at least 5 characters";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || status === "loading") return;
    setStatus("loading");
    const payload = {
      name:    formData.name.trim(),
      phone:   formData.phone.trim() || undefined,
      email:   formData.email.trim(),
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
        setFieldErrors(await response.json());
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

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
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
      className="relative isolate overflow-hidden border-t border-line bg-[#08090b] text-[#f4f6f9]"
      style={
        {
          "--surface":    "#08090b",
          "--panel":      "rgba(17, 20, 26, 0.86)",
          "--raised":     "#1b2029",
          "--fg":         "#f4f6f9",
          "--muted":      "#a8b0be",
          "--line":       "rgba(255, 255, 255, 0.14)",
          "--line-strong":"rgba(255, 255, 255, 0.28)",
          "--flag":       "#ffc900",
          "--flag-text":  "#ffc900",
          "--flag-ink":   "#08090b",
          "--danger":     "#f87171",
          colorScheme:    "dark",
        } as CSSProperties
      }
    >
      {/* ── MoonlitPetals background ── */}
      <div ref={sceneHostRef} className="absolute inset-0 z-0" aria-hidden="true">
        {sceneEnabled && (
          <MoonlitPetals
            background="#08090b"
            blossomColor="#ffc900"
            petals={85}
            wind={28}
            speed={85}
            glow={50}
            hover={60}
            scale={isMobile === true ? 38 : 100}
            dprCap={isMobile === true ? 1.4 : 2}
            pauseOffscreen={isMobile === true}
            advanced={isMobile === true ? { flowers: 2200, crownReach: 80 } : undefined}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: isMobile === true ? "0%" : "-20%",
              width: "100%",
              height: "100%",
              minWidth: 0,
              minHeight: 0,
            }}
          />
        )}
        {/* Fade trunk bottom-left, right edge, top edge */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: [
              "radial-gradient(ellipse 55% 42% at 0% 100%, #08090b 0%, rgba(8,9,11,0.85) 48%, transparent 100%)",
              "linear-gradient(180deg, rgba(8,9,11,0.16) 0%, transparent 16%, transparent 62%, rgba(8,9,11,0.82) 86%, #08090b 100%)",
              "linear-gradient(90deg, transparent 0%, transparent 34%, rgba(8,9,11,0.78) 48%, #08090b 60%)",
            ].join(", "),
          }}
        />
      </div>

      {/* ── Main contact content ── */}
      <div className="shell relative z-10 py-14 lg:py-16">
        <div className="lg:ml-auto lg:w-[56%]">

          {/* Heading */}
          <h2 id="contact-title" className="display text-4xl text-fg sm:text-5xl">
            Let&apos;s talk.
          </h2>
          <p className="mt-2 max-w-[50ch] text-[14px] leading-relaxed text-muted">
            Backend roles, internships, or a service that needs fixing. Email is
            the fastest way to reach me; I reply to every message.
          </p>

          {/* Email bar */}
          <div className="mt-6 flex flex-col gap-3 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex min-h-10 items-center break-all font-serif text-[18px] leading-snug tracking-[-0.01em] text-fg hover:underline hover:decoration-flag hover:decoration-2 hover:underline-offset-4 focus-visible:underline focus-visible:decoration-flag focus-visible:decoration-2 focus-visible:underline-offset-4 sm:text-[20px]"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-input border border-line px-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:border-line-strong hover:text-fg"
              >
                {copiedEmail ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                <span>{copiedEmail ? "Copied" : "Copy"}</span>
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copiedEmail ? "Email address copied to clipboard" : ""}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted">
              <span className="tick shrink-0" aria-hidden="true" />
              <span>Open to backend roles / Jabalpur, IST</span>
            </div>
          </div>

          {/* Icon rail (left) + Message form (right) */}
          <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-start">

            {/* Vertical social icon column */}
            <ul
              className="flex flex-row flex-wrap gap-3 sm:flex-col sm:gap-3 sm:pt-7"
              role="list"
              aria-label="Contact links"
            >
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    title={label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-input border border-line text-flag transition-colors duration-150 hover:border-flag hover:bg-flag/10"
                  >
                    <Icon size={20} weight="fill" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://www.kharchapani.live"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kharcha Pani (opens in a new tab)"
                  title="Kharcha Pani"
                  className="inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-input border border-line transition-colors duration-150 hover:border-flag"
                >
                  <img
                    src="/assets/kharcha_pani_logo.jpg"
                    alt="Kharcha Pani"
                    width={44}
                    height={44}
                    className="h-full w-full object-cover"
                  />
                </a>
              </li>
            </ul>

            {/* Contact form — compressed right */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p id="contact-form-title" className="label text-fg">Send a message</p>
                <p className="label tabular">POST /api/contact</p>
              </div>

              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 border border-line bg-panel px-6 py-8 sm:px-8"
                >
                  <span className="tick block h-2.5 w-2.5" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-2xl text-fg sm:text-3xl">Message sent</h3>
                  <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-muted">
                    Got it. I&apos;ll get back to you at the email address you left.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 inline-flex min-h-11 items-center justify-center rounded-input border border-line px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-fg transition-colors duration-150 hover:border-line-strong"
                  >
                    Send another
                  </button>
                </div>
              ) : status === "error" ? (
                <div role="alert" className="mt-5 border border-line bg-panel px-6 py-8 sm:px-8">
                  <WarningCircle size={20} weight="bold" className="text-danger" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-2xl text-fg sm:text-3xl">Couldn&apos;t send</h3>
                  <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-muted">
                    Something went wrong reaching the server. Use the email fallback; it goes to the same inbox.
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href={mailtoUrl}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-pill bg-flag px-4 font-sans text-[13px] font-semibold text-flag-ink transition-colors duration-150 hover:bg-flag/90 sm:w-auto"
                    >
                      <EnvelopeSimple size={15} weight="bold" aria-hidden="true" />
                      <span>Open email client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="inline-flex min-h-11 w-full items-center justify-center rounded-input border border-line px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-fg transition-colors duration-150 hover:border-line-strong sm:w-auto"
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
                  className="mt-5 space-y-5"
                >
                  <div className="sr-only" role="status" aria-live="polite">
                    {status === "loading" ? "Sending your message" : ""}
                  </div>

                  {/* Honeypot */}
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
                    <label htmlFor="contact-name" className="label mb-2 block">Name</label>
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
                      <p id="contact-name-error" role="alert" className="mt-2 flex items-start gap-1.5 font-mono text-[11px] leading-relaxed text-danger">
                        <WarningCircle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="label mb-2 block">Email</label>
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
                        <p id="contact-email-error" role="alert" className="mt-2 flex items-start gap-1.5 font-mono text-[11px] leading-relaxed text-danger">
                          <WarningCircle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{fieldErrors.email}</span>
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="label mb-2 block">Phone (optional)</label>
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
                        <p id="contact-phone-error" role="alert" className="mt-2 flex items-start gap-1.5 font-mono text-[11px] leading-relaxed text-danger">
                          <WarningCircle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{fieldErrors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="label mb-2 block">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={3}
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="Role, project, or something that needs fixing"
                      aria-invalid={!!fieldErrors.message}
                      aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                      className={`${fieldClasses(!!fieldErrors.message)} resize-none`}
                    />
                    {fieldErrors.message && (
                      <p id="contact-message-error" role="alert" className="mt-2 flex items-start gap-1.5 font-mono text-[11px] leading-relaxed text-danger">
                        <WarningCircle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-pill bg-flag px-5 py-3 font-sans text-[14px] font-semibold text-flag-ink transition-colors duration-150 hover:bg-flag/90 disabled:cursor-not-allowed disabled:opacity-60"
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
            </div>
          </div>
        </div>
      </div>

      {/* ── Footer strip — merged into contact, one line, no border ── */}
      <div className="shell relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6">
        <p
          className="display min-w-0 max-w-full text-[clamp(2.2rem,4vw,3.6rem)]"
          style={{
            filter:
              "drop-shadow(0.03em 0.03em 0 rgba(255,255,255,0.28)) drop-shadow(0.06em 0.06em 0 rgba(255,255,255,0.2)) drop-shadow(0.09em 0.09em 0 rgba(255,255,255,0.12)) drop-shadow(0 0.22em 0.3em rgba(0,0,0,0.65))",
          }}
        >
          {["Built,", "shipped,", "and", "maintained.", "Kharcha", "Pani", "in", "Alpha", "Production."].map(
            (word, index, words) => (
              <span
                key={`${word}-${index}`}
                className="bg-gradient-to-b from-white/20 via-white/55 to-white/80 bg-clip-text text-transparent"
              >
                {word}
                {index < words.length - 1 ? " " : ""}
              </span>
            )
          )}
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex min-h-9 shrink-0 items-center gap-2 rounded-input border border-white/12 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 transition-colors duration-150 hover:border-flag hover:text-white/80"
        >
          <span>Back to top</span>
          <ArrowUp size={12} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
