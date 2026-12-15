"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Image from "next/image";
import { ArrowDown, SpinnerGap, WarningCircle, X } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import ClayRobot from "./ClayRobot";
import JsonHighlight from "./JsonHighlight";
import RequestTrace, {
  TRACE_TIMINGS,
  type TracePhase,
} from "./RequestTrace";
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
  const [tracePhase, setTracePhase] = useState<TracePhase>("idle");
  const [traceRun, setTraceRun] = useState(0);
  const [traceElapsed, setTraceElapsed] = useState<number | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const apiButtonRef = useRef<HTMLButtonElement>(null);
  const runRef = useRef(0);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const reducedMotion = useReducedMotion() ?? false;

  const clearTimers = () => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current = [];
  };

  const wait = (ms: number) =>
    new Promise<void>((resolve) => {
      const timer = setTimeout(resolve, ms);
      timersRef.current.push(timer);
    });

  const hitApi = async () => {
    const run = ++runRef.current;

    clearTimers();
    setApiState("loading");
    setApiError("");
    setApiStatus(null);
    setApiLatency(null);
    setTraceElapsed(null);
    setTraceRun(run);
    setTracePhase("outbound");

    const started = performance.now();
    const outboundMs = reducedMotion ? 0 : TRACE_TIMINGS.outbound;
    const processingMs = reducedMotion ? 0 : TRACE_TIMINGS.processing;
    const inboundMs = reducedMotion ? 0 : TRACE_TIMINGS.inbound;

    const outboundDone = wait(outboundMs).then(() => {
      if (run === runRef.current) setTracePhase("processing");
    });

    try {
      const res = await fetch("/api/public-info", {
        method: "GET",
        headers: { Accept: "application/json" },
      });

      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);

      const data: unknown = await res.json();
      const latency = Math.round(performance.now() - started);

      await outboundDone;
      await wait(processingMs);

      if (run !== runRef.current) return;

      setTracePhase("inbound");
      await wait(inboundMs);

      if (run !== runRef.current) return;

      setTracePhase("done");
      setApiLatency(latency);
      setApiStatus(res.status);
      setApiResponse(formatJsonResponse(data));
      setTraceElapsed(Math.round(performance.now() - started));
      setApiState("success");
    } catch (err) {
      const latency = Math.round(performance.now() - started);

      await outboundDone;

      if (run !== runRef.current) return;

      setTracePhase("error");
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

  useEffect(() => {
    return () => {
      runRef.current += 1;
      timersRef.current.forEach((timer) => clearTimeout(timer));
      timersRef.current = [];
    };
  }, []);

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
      <div className="shell relative flex w-full flex-1 flex-col justify-between pt-24 sm:pt-28 lg:pt-32">
        <div className="grid flex-1 grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column — plotted editorial hierarchy */}
          <div className="relative z-20 flex flex-col justify-center pb-8 lg:col-span-7 lg:self-center lg:pb-16">
            <h1
              id="hero-heading"
              className="display max-w-[16ch] text-[2.85rem] font-bold leading-[1.0] tracking-[-0.035em] text-fg sm:text-[3.75rem] lg:text-[4.5rem]"
            >
              Prashant Bairagi
            </h1>

            <p className="mt-3 font-display text-[1.45rem] font-semibold leading-[1.15] tracking-[-0.025em] text-fg sm:text-[1.75rem] lg:text-[2rem]">
              Building backend systems with Java
              <span className="text-flag">.</span>
            </p>

            <p className="mt-4 font-mono text-[11px] font-medium tracking-[0.06em] text-muted">
              Jabalpur, India (IST)
            </p>

            <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.7] text-muted sm:text-[16px]">
              {BIO}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#projects"
                className="btn btn-primary gap-2 px-6 font-sans text-[14px] font-semibold normal-case tracking-normal"
              >
                <span>See the work</span>
                <ArrowDown size={14} weight="bold" aria-hidden="true" />
              </a>

              <a
                href="/assets/resume.pdf"
                download="Prashant_Bairagi_Resume.pdf"
                className="inline-flex min-h-11 items-center font-sans text-[14px] font-medium text-fg underline decoration-line-strong decoration-1 underline-offset-4 transition-colors duration-150 hover:decoration-flag"
              >
                Download r&eacute;sum&eacute;
              </a>
            </div>
          </div>

          {/* Right column — portrait on yellow disc, snapped to the baseline */}
          <div className="relative flex h-[38vh] min-h-[18rem] items-end justify-center sm:h-[44vh] lg:col-span-5 lg:-mt-24 lg:h-[60vh] lg:min-h-[25rem]">
            <div
              aria-hidden="true"
              className="hero-figure absolute bottom-0 left-1/2 aspect-square h-[92%] w-auto -translate-x-1/2 rounded-full bg-flag"
            />
            <div className="hero-figure relative z-10 h-full">
              <Image
                src="/assets/prashant-cutout.webp"
                alt="Prashant Bairagi, backend engineer, standing with his arms crossed"
                width={1082}
                height={1453}
                priority
                unoptimized
                className="h-full w-auto max-w-none object-contain object-bottom"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed horizontal line with ClayRobot walking along it */}
      <div className="relative z-30 w-full border-t border-line bg-surface">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-full translate-y-[13%] h-[130px] sm:h-[160px]"
        >
          <div className="pointer-events-auto h-full w-full">
            <ClayRobot
              colors={{ clay: "#ffc900", visor: "#08090b", eyes: "#ffffff" }}
              background={{ transparent: true, shadow: "#08090b", shadowDepth: 20 }}
              scale={105}
              placement={{ x: -24, y: 0, angle: 0, tilt: 0 }}
              walk={true}
              walkSpeed={6}
              wave={true}
              blink={true}
              animate={true}
              delay={0.3}
              message={[
                "Hire him, I need RAM.",
                "Prashant calls me Xini.",
                "I follow your cursor.",
                "He knows Java & Spring Boot well.",
                "Click me, I hop!",
              ]}
              messageIntervalMs={11000}
              response={{ track: "page", headTurn: 7, eyeTravel: 6, followSpeed: 6, hop: 6 }}
              advanced={{ cameraDistance: 180, sunAngle: 90, sunElevation: 22 }}
              style={{ aspectRatio: "auto" }}
            />
          </div>
        </div>

        <div className="shell relative z-20 flex flex-wrap items-center justify-between gap-4 py-3">
          <SocialLinks />
          <p className="font-mono text-[10px] tracking-[0.06em] text-muted">
            Updated December 2026
          </p>
        </div>
      </div>

      {/* Bottom docked Public API bar */}
      <div className="relative z-40 border-t border-line bg-surface">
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
              className="btn btn-sm ml-1 border-flag bg-flag px-3 text-flag-ink hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
            >
              {apiState === "loading" && (
                <SpinnerGap
                  size={12}
                  className="animate-spin"
                  aria-hidden="true"
                />
              )}
              <span>{apiState === "loading" ? "Tracing" : "Send"}</span>
            </button>
          </div>
        </div>

        <div
          id="hero-console"
          hidden={!consoleOpen}
          role="region"
          aria-label="Public API console"
          className="console-panel absolute inset-x-0 bottom-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-panel shadow-[0_-12px_40px_rgba(13,15,20,0.08)]"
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
                  {activeTab === "api" ? "v1 / JSON" : "3NF / Relational"}
                </span>

                <button
                  type="button"
                  onClick={closeConsole}
                  aria-label="Close console"
                  className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors duration-150 hover:bg-raised hover:text-fg"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className={
                activeTab === "api"
                  ? "h-[26rem] sm:h-[27rem]"
                  : "h-[16rem] sm:h-[18rem]"
              }
            >
              <div
                id="hero-panel-api"
                role="tabpanel"
                aria-labelledby="hero-tab-api"
                aria-busy={apiState === "loading"}
                hidden={activeTab !== "api"}
                className="flex h-full flex-col"
              >
                <p role="status" aria-live="polite" className="sr-only">
                  {apiState === "idle" && "No request in flight"}
                  {apiState === "loading" &&
                    "Request in flight, tracing six hops"}
                  {apiState === "success" &&
                    `Response received in ${apiLatency ?? 0} milliseconds`}
                  {apiState === "error" && `Request failed: ${apiError}`}
                </p>

                <RequestTrace
                  visible={consoleOpen && activeTab === "api"}
                  phase={tracePhase}
                  runId={traceRun}
                  latencyMs={apiLatency}
                  elapsedMs={traceElapsed}
                />

                <div className="min-h-0 flex-1">
                  {apiState === "idle" && (
                    <div className="flex h-full flex-col justify-between p-4 sm:p-5">
                      <div className="min-h-0 overflow-y-auto">
                        <p className="label">Request</p>
                        <pre className="mt-2 whitespace-pre-wrap break-all font-mono text-[10px] leading-[1.8] text-fg sm:text-[11px]">
                          <span className="font-semibold text-flag-text">GET</span> {API_ENDPOINT}
                          {"\n"}
                          <span className="text-muted">
                            Accept: application/json
                          </span>
                        </pre>
                        <p className="mt-2 max-w-[60ch] font-sans text-[12px] leading-relaxed text-muted sm:text-[13px]">
                          Reads the live service metadata from the Spring Boot
                          backend on AWS, proxied through this site.
                        </p>
                      </div>

                      <div className="mt-3 border-t border-line pt-3">
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                          Kharcha Pani / public info
                        </span>
                      </div>
                    </div>
                  )}

                  {apiState === "loading" && (
                    <div className="flex h-full flex-col justify-between p-4 sm:p-5">
                      <div className="min-h-0 overflow-y-auto">
                        <p className="label">Request</p>
                        <pre className="mt-2 whitespace-pre-wrap break-all font-mono text-[10px] leading-[1.8] text-fg sm:text-[11px]">
                          <span className="font-semibold text-flag-text">GET</span> {API_ENDPOINT}
                          {"\n"}
                          <span className="text-muted">
                            Accept: application/json
                          </span>
                        </pre>
                      </div>

                      <div className="border-t border-line pt-3">
                        <div className="flex items-center gap-2">
                          <SpinnerGap
                            size={14}
                            className="animate-spin text-flag-text"
                            aria-hidden="true"
                          />
                          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-fg">
                            In flight
                          </span>
                          <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                            response held
                          </span>
                        </div>
                        <p className="mt-2 max-w-[60ch] font-sans text-[12px] leading-relaxed text-muted sm:text-[13px]">
                          The packet is slowed down so each hop is visible. The
                          latency reported at the end is the real round trip.
                        </p>
                      </div>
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

                      <p className="mt-3 max-w-[60ch] font-sans text-[13px] leading-relaxed text-muted">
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
                        className="mt-4 inline-flex min-h-11 w-fit items-center font-mono text-[10px] uppercase tracking-[0.14em] text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-flag"
                      >
                        Retry
                      </button>
                    </div>
                  )}

                  {apiState === "success" && (
                    <div className="flex h-full min-h-0 flex-col">
                      <div className="flex min-h-10 items-center gap-2 border-b border-line px-4 font-mono text-[10px] uppercase tracking-[0.12em]">
                        <span className="tick" aria-hidden="true" />
                        <span className="text-fg">{apiStatus ?? 200} OK</span>
                        <span className="text-muted" aria-hidden="true">
                          /
                        </span>
                        <span className="tabular text-muted">
                          {apiLatency !== null ? `${apiLatency} ms` : "0 ms"}
                        </span>
                        <span className="ml-auto hidden text-muted sm:inline">
                          Kharcha Pani
                        </span>
                      </div>

                      <pre className="min-h-0 flex-1 overflow-y-auto whitespace-pre-wrap break-words p-4 font-mono text-[10px] leading-[1.7] text-fg sm:text-[11px]">
                        <JsonHighlight json={apiResponse} />
                      </pre>
                    </div>
                  )}
                </div>
              </div>

              <div
                id="hero-panel-schema"
                role="tabpanel"
                aria-labelledby="hero-tab-schema"
                hidden={activeTab !== "schema"}
                className="h-full"
              >
                <div className="h-full p-3 sm:p-4">
                  <div className="mx-auto flex h-full w-fit max-w-full items-center justify-center overflow-hidden rounded-plate border border-line bg-surface p-2">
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
