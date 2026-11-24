"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  SpinnerGap,
  WarningCircle,
  X,
} from "@phosphor-icons/react";
import JsonHighlight from "./JsonHighlight";
import { formatJsonResponse } from "../lib/json-highlight";

const TABS = [
  { id: "api", label: "Live API" },
  { id: "schema", label: "ER Schema" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/PrashantOmBairagi",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/prashant-bairagi-kmlpr/",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/prashantbairagi2018/",
  },
] as const;

const BIO =
  "Java & Spring Boot developer. I containerize services, put them behind Nginx, and make sure they stay up. Studying at JEC Jabalpur while running production services on AWS.";

const API_ENDPOINT =
  "https://aws.api.prashantbairagi.tech/core/api/v1/public/info";
const API_PATH = "/core/api/v1/public/info";

function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul
      role="list"
      className={`flex flex-wrap items-center divide-x divide-line ${className}`}
    >
      {SOCIAL_LINKS.map((social, index) => (
        <li key={social.href}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center font-mono text-[11px] text-muted transition-colors duration-150 hover:text-fg ${
              index === 0
                ? "pr-4"
                : index === SOCIAL_LINKS.length - 1
                  ? "pl-4"
                  : "px-4"
            }`}
          >
            {social.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Hero() {
  const [activeTab, setActiveTab] = useState<TabId>("api");
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [apiState, setApiState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [apiResponse, setApiResponse] = useState<string>("");
  const [apiError, setApiError] = useState<string>("");
  const [apiStatus, setApiStatus] = useState<number | null>(null);
  const [apiLatency, setApiLatency] = useState<number | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const apiButtonRef = useRef<HTMLButtonElement>(null);

  const hitApi = async () => {
    setApiState("loading");
    setApiError("");
    setApiStatus(null);
    setApiLatency(null);

    const start = performance.now();

    try {
      const res = await fetch("/api/public-info", {
        method: "GET",
        headers: { Accept: "application/json" },
      });

      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);

      const data: unknown = await res.json();
      const latency = Math.round(performance.now() - start);

      setApiLatency(latency);
      setApiStatus(res.status);
      setApiResponse(formatJsonResponse(data));
      setApiState("success");
    } catch (err) {
      const latency = Math.round(performance.now() - start);

      setApiLatency(latency);
      setApiError(err instanceof Error ? err.message : "Request failed");
      setApiState("error");
    }
  };

  const openConsole = (tab: TabId) => {
    setActiveTab(tab);
    setConsoleOpen(true);
  };

  const closeConsole = () => {
    setConsoleOpen(false);
    apiButtonRef.current?.focus();
  };

  const toggleConsole = (tab: TabId) => {
    if (consoleOpen && activeTab === tab) {
      setConsoleOpen(false);
      return;
    }

    openConsole(tab);
  };

  const handleSend = () => {
    openConsole("api");
    void hitApi();
  };

  useEffect(() => {
    if (!consoleOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setConsoleOpen(false);
        apiButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [consoleOpen]);

  const handleTabKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TABS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveTab(TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const apiTabOpen = consoleOpen && activeTab === "api";
  const schemaTabOpen = consoleOpen && activeTab === "schema";

  return (
    <section
      aria-labelledby="hero-heading"
      className="surface-canvas relative isolate flex min-h-[100dvh] flex-col overflow-hidden"
    >
      <div
        className="hero-aura pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="shell relative flex w-full flex-1 flex-col pt-20 sm:pt-28">
        <div className="flex shrink-0 flex-col items-center text-center">
          <div className="flex items-center justify-center gap-4">
            <span
              className="hidden h-px w-12 bg-line-strong sm:block"
              aria-hidden="true"
            />
            <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span className="inline-flex items-center gap-2">
                <span className="tick" aria-hidden="true" />
                Java / Spring Boot / AWS
              </span>
              <span
                className="hidden h-3 w-px bg-line-strong sm:block"
                aria-hidden="true"
              />
              <span>Jabalpur, IN &middot; IST</span>
            </p>
            <span
              className="hidden h-px w-12 bg-line-strong sm:block"
              aria-hidden="true"
            />
          </div>

          <motion.h1
            id="hero-heading"
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="display mx-auto mt-5 max-w-[72rem] text-[2.5rem] leading-[1.03] tracking-[-0.03em] text-fg sm:text-[3rem] lg:text-[3.4rem]"
          >
            I build backends that don&apos;t go down on a{" "}
            <em className="italic">Friday night</em>
            <span className="text-flag">.</span>
          </motion.h1>
        </div>

        <div className="relative mt-6 flex h-[48vh] min-h-[22rem] items-end justify-center sm:mt-7 sm:h-[56vh] lg:mt-8 lg:h-auto lg:flex-1">
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.92 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 0.7,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="hero-figure absolute bottom-0 left-1/2 aspect-square h-full w-auto -translate-x-1/2 rounded-full bg-flag"
          />

          <motion.div
            initial={{ y: 22, scale: 0.985 }}
            animate={{ y: 0, scale: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="hero-figure absolute bottom-0 left-1/2 z-10 h-full -translate-x-1/2"
          >
            <Image
              src="/assets/prashant-cutout.webp"
              alt="Prashant Bairagi, backend engineer, standing with his arms crossed"
              width={1082}
              height={1453}
              priority
              unoptimized
              className="h-full w-auto max-w-none object-contain object-bottom"
            />
          </motion.div>

          {/* Left annotation — desktop only */}
          <div className="absolute bottom-6 left-0 z-20 hidden w-56 lg:block xl:w-60">
            <div className="border-t border-line pt-4">
              <p className="text-[13px] leading-relaxed text-muted xl:text-[13.5px]">
                {BIO}
              </p>
              <SocialLinks className="mt-2" />
            </div>
          </div>

          {/* Right annotation — desktop only */}
          <div className="absolute bottom-6 right-0 z-20 hidden w-56 flex-col items-end lg:flex xl:w-60">
            <div className="w-full border-t border-line pt-4">
              <div className="flex flex-col items-end gap-1">
                <a
                  href="#projects"
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-[2px] border border-flag bg-flag px-5 py-3 font-sans text-[14px] font-semibold text-flag-ink transition-colors duration-150 hover:bg-flag/90"
                >
                  <span>See the work</span>
                  <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                </a>

                <a
                  href="/assets/resume.pdf"
                  download="Prashant_Bairagi_Resume.pdf"
                  className="inline-flex min-h-11 items-center font-sans text-[14px] font-medium text-fg underline decoration-line-strong decoration-1 underline-offset-4 transition-colors duration-150 hover:decoration-flag"
                >
                  Download r&eacute;sum&eacute;
                </a>
              </div>

              <p className="mt-2 text-right font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                Updated November 2026
              </p>
            </div>
          </div>
        </div>

        {/* Mobile / tablet caption band */}
        <div className="shrink-0 border-t border-line py-4 sm:py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-[2px] border border-flag bg-flag px-5 py-3 font-sans text-[14px] font-semibold text-flag-ink transition-colors duration-150 hover:bg-flag/90"
              >
                <span>See the work</span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>

              <a
                href="/assets/resume.pdf"
                download="Prashant_Bairagi_Resume.pdf"
                className="inline-flex min-h-11 items-center font-sans text-[14px] font-medium text-fg underline decoration-line-strong decoration-1 underline-offset-4 transition-colors duration-150 hover:decoration-flag"
              >
                Download r&eacute;sum&eacute;
              </a>
            </div>

            <p className="max-w-[56ch] text-[13.5px] leading-relaxed text-muted">
              {BIO}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
              <SocialLinks />
              <p className="py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:text-[10px]">
                Updated November 2026
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-20 border-t border-line bg-surface">
        <div className="shell flex h-14 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="tick shrink-0" aria-hidden="true" />
            <span className="label shrink-0 text-fg">Public API</span>
            <span
              className="hidden h-3 w-px shrink-0 bg-line md:block"
              aria-hidden="true"
            />
            <span className="hidden truncate font-mono text-[10px] tracking-[0.02em] text-muted md:block">
              GET {API_PATH}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
            <button
              ref={apiButtonRef}
              type="button"
              onClick={() => toggleConsole("api")}
              aria-expanded={apiTabOpen}
              aria-controls="hero-console"
              className={`inline-flex min-h-11 items-center px-2 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors duration-150 sm:text-[10px] ${
                apiTabOpen
                  ? "text-fg underline-flag"
                  : "text-muted hover:text-fg"
              }`}
            >
              Live API
            </button>

            <button
              type="button"
              onClick={() => toggleConsole("schema")}
              aria-expanded={schemaTabOpen}
              aria-controls="hero-console"
              className={`inline-flex min-h-11 items-center px-2 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors duration-150 sm:text-[10px] ${
                schemaTabOpen
                  ? "text-fg underline-flag"
                  : "text-muted hover:text-fg"
              }`}
            >
              Schema
            </button>

            <button
              type="button"
              onClick={handleSend}
              disabled={apiState === "loading"}
              aria-busy={apiState === "loading"}
              className="ml-1 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[2px] border border-flag px-3 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-flag transition-colors duration-150 hover:bg-flag hover:text-flag-ink disabled:cursor-not-allowed disabled:opacity-60 sm:px-4 sm:text-[10px]"
            >
              {apiState === "loading" && (
                <SpinnerGap
                  size={12}
                  className="animate-spin"
                  aria-hidden="true"
                />
              )}
              <span>{apiState === "loading" ? "Sending" : "Send"}</span>
            </button>
          </div>
        </div>

        <div
          id="hero-console"
          hidden={!consoleOpen}
          role="region"
          aria-label="Public API console"
          className="console-panel absolute inset-x-0 bottom-full border-t border-line bg-panel shadow-[0_-20px_60px_rgba(0,0,0,0.45)]"
        >
          <div className="shell">
            <div className="flex h-12 items-center justify-between gap-4 border-b border-line">
              <div
                role="tablist"
                aria-label="Console view"
                className="flex items-center gap-5 sm:gap-6"
              >
                {TABS.map((tab, index) => {
                  const isActive = activeTab === tab.id;

                  return (
                    <button
                      key={tab.id}
                      ref={(node) => {
                        tabRefs.current[index] = node;
                      }}
                      id={`hero-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`hero-panel-${tab.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      className={`relative inline-flex min-h-12 items-center font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-150 ${
                        isActive ? "text-fg" : "text-muted hover:text-fg"
                      }`}
                    >
                      {tab.label}
                      {isActive && (
                        <span
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-flag"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:block">
                  {apiState === "success"
                    ? `${apiStatus ?? 200} OK / ${apiLatency ?? 0} ms`
                    : activeTab === "api"
                      ? "v1 / JSON"
                      : "3NF / Relational"}
                </span>

                <button
                  type="button"
                  onClick={closeConsole}
                  aria-label="Close console"
                  className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-muted transition-colors duration-150 hover:text-fg"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="h-[16rem] sm:h-[18rem]">
              <div
                id="hero-panel-api"
                role="tabpanel"
                aria-labelledby="hero-tab-api"
                aria-busy={apiState === "loading"}
                hidden={activeTab !== "api"}
                className="h-full"
              >
                <p role="status" aria-live="polite" className="sr-only">
                  {apiState === "idle" && "No request in flight"}
                  {apiState === "loading" && "Request in flight"}
                  {apiState === "success" &&
                    `Response ${apiStatus ?? 200} OK in ${apiLatency ?? 0} milliseconds`}
                  {apiState === "error" && `Request failed: ${apiError}`}
                </p>

                {apiState === "idle" && (
                  <div className="flex h-full flex-col justify-between p-4 sm:p-5">
                    <div className="min-h-0 overflow-y-auto">
                      <p className="label">Request</p>
                      <pre className="mt-3 whitespace-pre-wrap break-all font-mono text-[11px] leading-[1.8] text-fg">
                        <span className="text-flag">GET</span> {API_ENDPOINT}
                        {"\n"}
                        <span className="text-muted">
                          Accept: application/json
                        </span>
                      </pre>
                      <p className="mt-3 max-w-[54ch] font-sans text-[13px] leading-relaxed text-muted">
                        Reads the live service metadata from the Spring Boot
                        backend on AWS, proxied through this site.
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                        Kharcha Pani / public info
                      </span>
                      <button
                        type="button"
                        onClick={hitApi}
                        className="inline-flex min-h-11 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-flag"
                      >
                        Send request
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {apiState === "loading" && (
                  <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
                    <SpinnerGap
                      size={18}
                      className="animate-spin text-flag"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Request in flight
                    </p>
                  </div>
                )}

                {apiState === "error" && (
                  <div className="flex h-full flex-col justify-center p-4 sm:p-5">
                    <div className="flex items-center gap-2">
                      <WarningCircle
                        size={16}
                        className="text-danger"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-danger">
                        Request failed
                      </p>
                    </div>

                    <p className="mt-3 max-w-[54ch] font-sans text-[13px] leading-relaxed text-muted">
                      {apiError}
                    </p>

                    {apiLatency !== null && (
                      <p className="mt-2 font-mono text-[10px] tabular text-muted">
                        {apiLatency} ms
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={hitApi}
                      className="mt-5 inline-flex min-h-11 w-fit items-center font-mono text-[10px] uppercase tracking-[0.14em] text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-flag"
                    >
                      Retry
                    </button>
                  </div>
                )}

                {apiState === "success" && (
                  <div className="flex h-full min-h-0 flex-col">
                    <div className="flex min-h-11 items-center gap-2 border-b border-line px-4 font-mono text-[10px] uppercase tracking-[0.12em]">
                      <span className="tick" aria-hidden="true" />
                      <span className="text-fg">{apiStatus ?? 200} OK</span>
                      <span className="text-muted" aria-hidden="true">
                        &middot;
                      </span>
                      <span className="tabular text-muted">
                        {apiLatency !== null ? `${apiLatency} ms` : "0 ms"}
                      </span>
                      <span className="ml-auto hidden text-muted sm:inline">
                        Kharcha Pani
                      </span>
                    </div>

                    <pre className="min-h-0 flex-1 overflow-y-auto whitespace-pre-wrap break-words p-4 font-mono text-[11px] leading-[1.7] text-fg sm:text-[12px]">
                      <JsonHighlight json={apiResponse} />
                    </pre>
                  </div>
                )}
              </div>

              <div
                id="hero-panel-schema"
                role="tabpanel"
                aria-labelledby="hero-tab-schema"
                hidden={activeTab !== "schema"}
                className="h-full"
              >
                <div className="h-full p-3 sm:p-4">
                  <div className="mx-auto flex h-full w-fit max-w-full items-center justify-center overflow-hidden rounded-[4px] border border-line bg-surface p-2">
                    <img
                      src="/assets/schema-er-diagram.png"
                      alt="Entity-relationship diagram of the Kharcha Pani relational schema"
                      width={1350}
                      height={942}
                      loading="lazy"
                      decoding="async"
                      className="h-auto max-h-full w-auto max-w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
