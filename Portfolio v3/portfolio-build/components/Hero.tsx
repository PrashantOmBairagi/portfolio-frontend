"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  SpinnerGap,
  WarningCircle,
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

const API_ENDPOINT = "https://aws.api.prashantbairagi.tech/core/api/v1/public/info";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<TabId>("api");
  const [apiState, setApiState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [apiResponse, setApiResponse] = useState<string>("");
  const [apiError, setApiError] = useState<string>("");
  const [apiStatus, setApiStatus] = useState<number | null>(null);
  const [apiLatency, setApiLatency] = useState<number | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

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

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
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

  return (
    <section className="surface-canvas relative flex min-h-[100dvh] items-center overflow-x-clip pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-28">
      <div className="shell grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-7"
        >
          <p className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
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

          <h1 className="display max-w-[14ch] text-[clamp(3rem,7.4vw,5.5rem)] font-normal leading-[1.0] tracking-[-0.02em] text-fg">
            I build backends that don&apos;t go down on a{" "}
            <em className="italic">Friday night.</em>
          </h1>

          <p className="mt-6 max-w-[50ch] text-[15px] leading-relaxed text-muted sm:text-base lg:text-[17px]">
            Java &amp; Spring Boot developer. I containerize services, put them
            behind Nginx, and make sure they stay up. Studying at JEC Jabalpur
            while running production services on AWS.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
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

          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 border-t border-line">
            <ul
              role="list"
              className="flex flex-wrap items-center divide-x divide-line"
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

            <p className="py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Updated November 2026
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.35,
            delay: 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="min-w-0 lg:col-span-5"
        >
          <div className="overflow-hidden rounded-[6px] border border-line bg-panel shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <div className="flex min-h-14 items-center gap-2 border-b border-line px-3 sm:px-4">
              <span className="label shrink-0 text-fg">Public API</span>
              <span
                className="hidden h-3 w-px shrink-0 bg-line sm:block"
                aria-hidden="true"
              />

              <span className="min-w-0 flex-1 truncate font-mono text-[10px] tracking-[0.02em] text-muted sm:text-[11px]">
                GET {API_ENDPOINT}
              </span>

              {activeTab === "api" ? (
                <button
                  type="button"
                  onClick={hitApi}
                  disabled={apiState === "loading"}
                  aria-busy={apiState === "loading"}
                  className="inline-flex min-h-11 min-w-16 shrink-0 items-center justify-center gap-1.5 rounded-[2px] border border-flag bg-flag px-3 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-flag-ink transition-colors duration-150 hover:bg-flag/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {apiState === "loading" && (
                    <SpinnerGap
                      size={13}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  <span>{apiState === "loading" ? "Sending" : "Send"}</span>
                </button>
              ) : (
                <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  Read-only
                </span>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-line px-3 sm:px-4">
              <div
                role="tablist"
                aria-label="Console view"
                className="flex items-center gap-6"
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
                      className={`relative inline-flex min-h-11 items-center font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-150 ${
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

              <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:block">
                {activeTab === "api" ? "v1 / JSON" : "3NF / Relational"}
              </span>
            </div>

            <div className="h-[380px] sm:h-[400px]">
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
                    <div>
                      <p className="label text-muted">No request in flight</p>
                      <p className="mt-4 max-w-[38ch] font-sans text-[13px] leading-relaxed text-muted">
                        Run the GET to read public service metadata from the
                        live Spring Boot backend.
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-line pt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                      <span>Kharcha Pani</span>
                      <span>JSON</span>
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

                    <p className="mt-3 max-w-[38ch] font-sans text-[13px] leading-relaxed text-muted">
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
                  <div className="flex h-full items-center justify-center overflow-hidden rounded-[4px] border border-line bg-surface p-2">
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
        </motion.div>
      </div>
    </section>
  );
}
