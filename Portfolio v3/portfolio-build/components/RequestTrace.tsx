"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { SpinnerGap } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";

export type TracePhase =
  | "idle"
  | "outbound"
  | "processing"
  | "inbound"
  | "done"
  | "error";

/**
 * The trace is deliberately slowed down so the hops are legible. The latency
 * shown in the console is still the real round trip measured by the browser.
 */
export const TRACE_TIMINGS = {
  outbound: 1300,
  processing: 420,
  inbound: 900,
} as const;

const NODE_X = [8.333, 25, 41.667, 58.333, 75, 91.667] as const;
const NODE_Y = 42;

// Five equal arches, one per hop. Control points are outside the node row so
// the line stays clear of the labels and the return path.
const FORWARD_PATH =
  "M8.333 42 C 13.9 12 19.4 12 25 42 C 30.6 12 36.1 12 41.667 42 C 47.2 12 52.8 12 58.333 42 C 63.9 12 69.4 12 75 42 C 80.6 12 86.1 12 91.667 42";

// A wide U that leaves each end node outward before dropping below the
// labels. The inner control points keep the bottom join horizontal.
const RETURN_PATH =
  "M91.667 52 C 99 52 100 66 100 78 C 100 99 80 100 50 100 C 20 100 0 99 0 78 C 0 66 1 52 8.333 52";

type NodeDefinition = {
  id: string;
  label: string;
  shortLabel: string;
  detail: string;
  active: string;
  boundary?: boolean;
  icon: ReactNode;
};

const NODES: NodeDefinition[] = [
  {
    id: "device",
    label: "Device",
    shortLabel: "Device",
    detail: "this browser",
    active: "request leaves the browser",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="1.5" />
        <path d="M2 20h20" />
      </svg>
    ),
  },
  {
    id: "modem",
    label: "Modem",
    shortLabel: "Modem",
    detail: "NAT",
    active: "NAT → public internet",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="11" width="18" height="7" rx="1.5" />
        <path d="M7 11V8m10 3V8" />
        <circle cx="8" cy="14.5" r="0.8" fill="currentColor" stroke="none" />
        <path d="M15 14.5h2" />
      </svg>
    ),
  },
  {
    id: "dns",
    label: "DNS",
    shortLabel: "DNS",
    detail: "route 53",
    active: "resolve aws.api host",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
      </svg>
    ),
  },
  {
    id: "vpc",
    label: "AWS VPC",
    shortLabel: "VPC",
    detail: "ap-south-1",
    active: "route to EC2 · Mumbai",
    boundary: true,
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.5 4.5 4.5 0 0 0 7 18Z" />
      </svg>
    ),
  },
  {
    id: "nginx",
    label: "Nginx",
    shortLabel: "Nginx",
    detail: "tls 1.3",
    active: "TLS 1.3 → proxy_pass",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 8h13m0 0-3-3m3 3-3 3" />
        <path d="M21 16H8m0 0 3-3m-3 3 3 3" />
        <path d="M12 4v16" />
      </svg>
    ),
  },
  {
    id: "backend",
    label: "Backend",
    shortLabel: "API",
    detail: "spring boot",
    active: "Spring Boot → JSON",
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="6" rx="1.5" />
        <rect x="4" y="14" width="16" height="6" rx="1.5" />
        <circle cx="8" cy="7" r="0.7" fill="currentColor" stroke="none" />
        <circle cx="8" cy="17" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

type RequestTraceProps = {
  visible: boolean;
  phase: TracePhase;
  runId: number;
  latencyMs: number | null;
  elapsedMs: number | null;
};

export default function RequestTrace({
  visible,
  phase,
  runId,
  latencyMs,
  elapsedMs,
}: RequestTraceProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(-1);
  const [completeCount, setCompleteCount] = useState(0);

  const forwardRef = useRef<SVGPathElement>(null);
  const returnRef = useRef<SVGPathElement>(null);
  const packetRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([]);
  const frameRef = useRef<number | null>(null);
  const progressRef = useRef(0);
  const activeRef = useRef(-1);

  useEffect(() => {
    const forward = forwardRef.current;
    const back = returnRef.current;

    if (!forward || !back) return;

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    // The console is hidden on mount, so getScreenCTM() returns null and the
    // dash would be measured in viewBox units. Re-run when the panel opens.
    if (!visible) {
      if (packetRef.current) packetRef.current.style.opacity = "0";
      trailRefs.current.forEach((trail) => {
        if (trail) trail.style.opacity = "0";
      });
      return;
    }

    const setActive = (index: number) => {
      activeRef.current = index;
      setActiveIndex(index);
    };

    // The SVG is stretched with `preserveAspectRatio="none"`, so the dash has
    // to be measured in rendered pixels, not viewBox units. Otherwise Chrome
    // leaves long fragments of the line visible at rest.
    const measure = (path: SVGPathElement) => {
      const ctm = path.getScreenCTM();
      const total = path.getTotalLength();
      if (!ctm) return total;

      let length = 0;
      let previous = path.getPointAtLength(0).matrixTransform(ctm);

      for (let step = 1; step <= 240; step += 1) {
        const point = path
          .getPointAtLength((total * step) / 240)
          .matrixTransform(ctm);
        length += Math.hypot(point.x - previous.x, point.y - previous.y);
        previous = point;
      }

      return length;
    };

    const forwardLength = measure(forward);
    const returnLength = measure(back);

    forward.style.strokeDasharray = `${forwardLength}px`;
    back.style.strokeDasharray = `${returnLength}px`;

    const setForward = (value: number) => {
      forward.style.strokeDashoffset = `${forwardLength * (1 - value)}`;
    };

    const setReturn = (value: number) => {
      back.style.strokeDashoffset = `${returnLength * (1 - value)}`;
    };

    const hidePacket = () => {
      if (packetRef.current) packetRef.current.style.opacity = "0";
      trailRefs.current.forEach((trail) => {
        if (trail) trail.style.opacity = "0";
      });
    };

    const placePacket = (
      path: SVGPathElement,
      progress: number,
      returning: boolean,
    ) => {
      const packet = packetRef.current;
      if (!packet) return;

      const total = path.getTotalLength();
      const point = path.getPointAtLength(total * progress);

      packet.style.opacity = "1";
      packet.dataset.returning = returning ? "true" : "false";
      packet.style.left = `${point.x}%`;
      packet.style.top = `${point.y}%`;

      trailRefs.current.forEach((trail, index) => {
        if (!trail) return;

        const offset = (index + 1) * 0.018;
        const trailProgress = Math.max(0, progress - offset);
        const trailPoint = path.getPointAtLength(total * trailProgress);

        trail.dataset.returning = returning ? "true" : "false";
        trail.style.left = `${trailPoint.x}%`;
        trail.style.top = `${trailPoint.y}%`;
        trail.style.opacity =
          progress > offset ? `${0.3 - index * 0.12}` : "0";
      });
    };

    if (phase === "idle") {
      progressRef.current = 0;
      setForward(0);
      setReturn(0);
      setActive(-1);
      setCompleteCount(0);
      hidePacket();
      return;
    }

    if (phase === "done") {
      progressRef.current = 1;
      setForward(1);
      setReturn(1);
      setActive(-1);
      setCompleteCount(NODES.length);
      hidePacket();
      return;
    }

    if (phase === "error") {
      const failedIndex =
        activeRef.current >= 0 ? activeRef.current : NODES.length - 1;

      setForward(progressRef.current);
      setReturn(0);
      setActive(failedIndex);
      setCompleteCount(failedIndex);
      hidePacket();
      return;
    }

    if (phase === "processing") {
      progressRef.current = 1;
      setForward(1);
      setReturn(0);
      setActive(NODES.length - 1);
      setCompleteCount(NODES.length - 1);
      hidePacket();
      return;
    }

    if (phase === "outbound") {
      setReturn(0);
      setCompleteCount(0);
      setActive(0);

      if (reducedMotion) {
        progressRef.current = 1;
        setForward(1);
        setActive(NODES.length - 1);
        setCompleteCount(NODES.length - 1);
        hidePacket();
        return;
      }

      const startedAt = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(
          1,
          (now - startedAt) / TRACE_TIMINGS.outbound,
        );
        const index = Math.min(
          NODES.length - 1,
          Math.floor(progress * NODES.length),
        );

        progressRef.current = progress;
        setForward(progress);
        placePacket(forward, progress, false);

        if (index !== activeRef.current) {
          setActive(index);
          setCompleteCount(index);
        }

        if (progress < 1) {
          frameRef.current = requestAnimationFrame(tick);
          return;
        }

        setActive(NODES.length - 1);
        setCompleteCount(NODES.length - 1);
        hidePacket();
        frameRef.current = null;
      };

      frameRef.current = requestAnimationFrame(tick);

      return () => {
        if (frameRef.current !== null) {
          cancelAnimationFrame(frameRef.current);
          frameRef.current = null;
        }
      };
    }

    if (phase === "inbound") {
      progressRef.current = 1;
      setForward(1);
      setReturn(0);
      setActive(NODES.length - 1);
      setCompleteCount(NODES.length - 1);

      if (reducedMotion) {
        setReturn(1);
        setActive(0);
        setCompleteCount(NODES.length);
        hidePacket();
        return;
      }

      const startedAt = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(
          1,
          (now - startedAt) / TRACE_TIMINGS.inbound,
        );

        setReturn(progress);
        placePacket(back, progress, true);

        if (progress < 1) {
          frameRef.current = requestAnimationFrame(tick);
          return;
        }

        setReturn(1);
        setActive(0);
        setCompleteCount(NODES.length);
        hidePacket();
        frameRef.current = null;
      };

      frameRef.current = requestAnimationFrame(tick);

      return () => {
        if (frameRef.current !== null) {
          cancelAnimationFrame(frameRef.current);
          frameRef.current = null;
        }
      };
    }
  }, [visible, phase, runId, reducedMotion]);

  const activeNode = activeIndex >= 0 ? NODES[activeIndex] : null;

  const statusText =
    phase === "idle"
      ? "Send a request to trace the path."
      : phase === "outbound"
        ? (activeNode?.active ?? "Request in flight")
        : phase === "processing"
          ? "Waiting on the Spring Boot upstream."
          : phase === "inbound"
            ? "Response in transit back to the browser."
            : phase === "done"
              ? "Round trip complete."
              : "Request failed before the response returned.";

  const dilation =
    latencyMs !== null && latencyMs > 0 && elapsedMs !== null
      ? elapsedMs / latencyMs
      : null;

  const metaText =
    phase === "done" && dilation !== null
      ? dilation >= 1.2
        ? `Drawn ×${dilation.toFixed(1)} slower`
        : "Real time"
      : phase === "outbound"
        ? `Hop ${Math.min(activeIndex + 1, NODES.length)}/${NODES.length}`
        : phase === "processing"
          ? `${NODES.length}/${NODES.length}`
          : phase === "inbound"
            ? `${NODES.length}/${NODES.length}`
            : phase === "error"
              ? "Stopped"
              : "Ready";

  return (
    <div className="shrink-0 border-b border-line bg-surface px-4 pb-2 pt-3 sm:px-5 sm:pb-3 sm:pt-4">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-fg">
          Request path
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
          6 hops<span className="hidden sm:inline"> · TLS 1.3</span>
        </span>
      </div>

      <div className="relative mt-2 h-[6.5rem] sm:h-[7rem]">
        <svg
          className="absolute inset-0 h-full w-full overflow-visible"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d={FORWARD_PATH}
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            className="text-line-strong"
          />
          <path
            d={RETURN_PATH}
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeDasharray="2 3"
            className="text-line-strong"
          />
          <path
            ref={forwardRef}
            d={FORWARD_PATH}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            className="text-flag trace-line"
          />
          {/* The return route is the dashed guide below the nodes. The dark
              packet travels it; drawing a second solid line on top turns the
              whole trace into a heavy oval. */}
          <path ref={returnRef} d={RETURN_PATH} fill="none" stroke="none" />
        </svg>

        <div
          ref={packetRef}
          className="trace-packet"
          style={{ left: `${NODE_X[0]}%`, top: `${NODE_Y}%`, opacity: 0 }}
          aria-hidden="true"
        />

        {[0, 1].map((index) => (
          <div
            key={index}
            ref={(node) => {
              trailRefs.current[index] = node;
            }}
            className="trace-trail"
            style={{
              left: `${NODE_X[0]}%`,
              top: `${NODE_Y}%`,
              width: index === 0 ? 5 : 4,
              height: index === 0 ? 5 : 4,
              opacity: 0,
            }}
            aria-hidden="true"
          />
        ))}

        {NODES.map((node, index) => {
          const isActive = index === activeIndex;
          const isComplete = index < completeCount;
          const isError = phase === "error" && index === activeIndex;
          const state = isError
            ? "error"
            : isActive
              ? "active"
              : isComplete
                ? "complete"
                : "idle";

          return (
            <Fragment key={node.id}>
              <div
                className={`absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-colors duration-150 sm:h-10 sm:w-10 ${
                  state === "active"
                    ? "border-flag bg-flag text-flag-ink"
                    : state === "complete"
                      ? "border-line-strong bg-surface text-fg"
                      : state === "error"
                        ? "border-danger bg-surface text-danger"
                        : "border-line bg-surface text-muted"
                }`}
                style={{ left: `${NODE_X[index]}%`, top: `${NODE_Y}%` }}
              >
                {node.boundary && (
                  <span
                    className="pointer-events-none absolute -inset-1 rounded-full border border-dashed border-line-strong"
                    aria-hidden="true"
                  />
                )}

                {node.icon}

                {state === "complete" && (
                  <span
                    className="trace-check absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-surface bg-flag text-flag-ink"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 12 12" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m2.5 6 2.2 2.2L9.5 3.5" />
                    </svg>
                  </span>
                )}

                {state === "error" && (
                  <span
                    className="trace-check absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-surface bg-danger text-surface"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 12 12" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="m3.5 3.5 5 5m0-5-5 5" />
                    </svg>
                  </span>
                )}
              </div>

              <div
                className="absolute -translate-x-1/2 text-center"
                style={{ left: `${NODE_X[index]}%`, top: "63%" }}
              >
                <p
                  className={`whitespace-nowrap font-mono text-[8px] uppercase leading-none tracking-[0.12em] sm:text-[9px] ${
                    state === "idle"
                      ? "text-muted"
                      : state === "error"
                        ? "text-danger"
                        : "text-fg"
                  }`}
                >
                  <span className="hidden sm:inline">
                    <span
                      className={
                        state === "idle"
                          ? "text-muted"
                          : state === "error"
                            ? "text-danger"
                            : "text-flag-text"
                      }
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>{" "}
                  </span>
                  <span className="sm:hidden">{node.shortLabel}</span>
                  <span className="hidden sm:inline">{node.label}</span>
                </p>
                <p className="mt-1 hidden whitespace-nowrap font-mono text-[8px] leading-none text-muted sm:block">
                  {node.detail}
                </p>
              </div>
            </Fragment>
          );
        })}
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          {phase === "processing" ? (
            <SpinnerGap
              size={11}
              className="shrink-0 animate-spin text-flag-text"
              aria-hidden="true"
            />
          ) : (
            <span
              className={`h-[6px] w-[6px] shrink-0 ${
                phase === "error"
                  ? "bg-danger"
                  : phase === "idle"
                    ? "bg-line-strong"
                    : "bg-flag"
              }`}
              aria-hidden="true"
            />
          )}

          <span
            className={`truncate font-mono text-[9px] uppercase tracking-[0.1em] sm:text-[10px] ${
              phase === "error"
                ? "text-danger"
                : phase === "idle"
                  ? "text-muted"
                  : "text-fg"
            }`}
          >
            {statusText}
          </span>
        </div>

        <span className="shrink-0 font-mono text-[9px] uppercase tabular tracking-[0.1em] text-muted">
          {metaText}
        </span>
      </div>
    </div>
  );
}
