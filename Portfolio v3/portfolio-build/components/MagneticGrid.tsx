"use client";

// Dot Image Reveal — MagneticGrid
// A dependency-free canvas component that reveals an image through a grid of dots.

import { useEffect, useRef, type CSSProperties } from "react";

export interface MagneticGridImage {
    /** Image URL. */
    src: string;
    /** Optional responsive image candidates, forwarded to the image's `srcset`. */
    srcSet?: string;
    /** Accessible description. Used as the container's `aria-label`. */
    alt?: string;
}

export interface MagneticGridProps {
    /** CSS background painted behind the dots. Defaults to `#000000`. */
    background?: string;
    /** Image URL, or an object with `src`, optional `srcSet`, and optional `alt`. */
    image?: MagneticGridImage | string;
    /** Number of dot columns. Rows are derived from the container's aspect ratio. */
    dots?: number;
    /** Gap in CSS pixels between dots at rest. */
    gap?: number;
    /** Reveal strength from 1 to 10. Higher values expand more dots around the pointer. */
    intensity?: number;
    /** Pointer influence radius in CSS pixels. */
    radius?: number;
    /** Optional class name for the outer container. */
    className?: string;
    /** Inline styles merged onto the outer container. Use for sizing, radius, etc. */
    style?: CSSProperties;
}

type Fit = { fit: number; dx: number; dy: number };

type PointerState = {
    x: number;
    y: number;
    active: boolean;
    leftAt: number;
};

const DEFAULT_IMAGE =
    "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/6eaa9f69-8a66-4e0a-91ec-200d13a56500/w=800";

const FALLBACK_DOT_COLOR = "#FFFFFF";
const REVEAL_EASE = 0.15;
const LEAVE_GRACE_MS = 50;
const SETTLE_EPSILON = 0.001;

function imageSource(image: MagneticGridProps["image"]): string {
    return typeof image === "string" ? image : image?.src || "";
}

function imageSrcSet(image: MagneticGridProps["image"]): string | undefined {
    return typeof image === "string" ? undefined : image?.srcSet || undefined;
}

function imageAlt(image: MagneticGridProps["image"]): string | undefined {
    return typeof image === "string" ? undefined : image?.alt || undefined;
}

class Cell {
    x: number;
    y: number;
    reveal = 0;
    treveal = 0;
    lastHit = 0;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }

    update(
        mx: number,
        my: number,
        active: boolean,
        radius: number,
        falloff: number,
        now: number,
        leftAt: number
    ) {
        if (active) {
            this.lastHit = now;
            const dist = Math.hypot(mx - this.x, my - this.y);
            const n = Math.max(0, Math.min(1, 1 - dist / radius));
            const shaped = Math.pow(n, falloff);
            this.treveal = shaped * shaped * (3 - 2 * shaped);
            return;
        }

        // After the pointer leaves, hold the current reveal briefly, then fade out.
        if (now - Math.max(this.lastHit, leftAt) > LEAVE_GRACE_MS) {
            this.treveal = 0;
        }
    }

    /**
     * Advances and draws this cell.
     * Returns `true` while the cell is still easing toward its target reveal.
     */
    draw(
        ctx: CanvasRenderingContext2D,
        img: HTMLImageElement | null,
        dotSize: number,
        fullSize: number,
        f: Fit | null,
        color: string
    ): boolean {
        this.reveal += (this.treveal - this.reveal) * REVEAL_EASE;

        let settled = false;
        if (Math.abs(this.treveal - this.reveal) <= SETTLE_EPSILON) {
            this.reveal = this.treveal;
            settled = true;
        }

        const d = dotSize + (fullSize - dotSize) * this.reveal;

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.beginPath();
        ctx.arc(0, 0, d / 2, 0, Math.PI * 2);

        if (img && img.complete && img.naturalWidth > 0 && f) {
            ctx.clip();
            const sw = d / f.fit;
            const sx = (this.x - d / 2 - f.dx) / f.fit;
            const sy = (this.y - d / 2 - f.dy) / f.fit;
            ctx.drawImage(img, sx, sy, sw, sw, -d / 2, -d / 2, d, d);
        } else {
            ctx.fillStyle = color;
            ctx.fill();
        }

        ctx.restore();
        return !settled;
    }
}

export function MagneticGrid({
    background = "#000000",
    image = DEFAULT_IMAGE,
    dots = 12,
    gap = 12,
    intensity = 10,
    radius = 150,
    className,
    style,
}: MagneticGridProps) {
    const hostRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const pointerRef = useRef<PointerState>({
        x: -99999,
        y: -99999,
        active: false,
        leftAt: 0,
    });

    const src = imageSource(image);
    const srcSet = imageSrcSet(image);
    const alt = imageAlt(image);

    useEffect(() => {
        const host = hostRef.current;
        const canvas = canvasRef.current;
        if (!host || !canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Normalize props once per effect run.
        const cols = Math.max(1, Math.floor(Number.isFinite(dots) ? dots : 12));
        const gapPx = Math.max(0, Number.isFinite(gap) ? gap : 12);
        const R = Math.max(1, Number.isFinite(radius) ? radius : 150);
        const I = Math.max(
            1,
            Math.min(10, Number.isFinite(intensity) ? intensity : 10)
        );
        // Maps 1..10 to a falloff exponent of ~1.26 (tight) .. 0.125 (broad).
        const falloff = Math.pow(2, (0.5 - ((I - 1) * 5) / 9) / 1.5);

        let W = 1;
        let H = 1;
        let pitch = 20;
        let dotSize = 20;
        let fullSize = 20;
        let fitInfo: Fit | null = null;
        let bleed = 0;
        let cells: Cell[] = [];
        let img: HTMLImageElement | null = null;

        const computeFit = () => {
            if (!img || !img.complete || !img.naturalWidth) {
                fitInfo = null;
                return;
            }

            const nW = img.naturalWidth;
            const nH = img.naturalHeight;
            const cw = W + bleed * 2;
            const ch = H + bleed * 2;

            // "Cover" fit across the full canvas (including the bleed margin). This keeps
            // dots that hang over the container edge sampling real image pixels instead
            // of hitting the transparent area outside the source image.
            const fit = Math.max(cw / nW, ch / nH);
            fitInfo = {
                fit,
                dx: (cw - nW * fit) / 2 - bleed,
                dy: (ch - nH * fit) / 2 - bleed,
            };
        };

        const build = (mw?: number, mh?: number) => {
            const rect = host.getBoundingClientRect();
            W = Math.max(1, Math.floor(mw ?? rect.width));
            H = Math.max(1, Math.floor(mh ?? rect.height));

            pitch = W / cols;
            dotSize = Math.max(1, pitch - gapPx);
            // 1.5 × pitch leaves the neighboring circles overlapping past the corners
            // of each grid square, so a fully revealed area becomes a seamless image.
            fullSize = pitch * 1.5;
            const rowCount = Math.max(1, Math.ceil(H / pitch));

            // Extra canvas room on every side so fully expanded edge dots are not clipped.
            bleed = Math.ceil(fullSize / 2 + 4);

            const dpr = window.devicePixelRatio || 1;
            const cw = W + bleed * 2;
            const ch = H + bleed * 2;

            canvas.width = Math.ceil(cw * dpr);
            canvas.height = Math.ceil(ch * dpr);
            canvas.style.width = `${cw}px`;
            canvas.style.height = `${ch}px`;
            canvas.style.left = `${-bleed}px`;
            canvas.style.top = `${-bleed}px`;
            ctx.setTransform(dpr, 0, 0, dpr, bleed * dpr, bleed * dpr);

            const gridH = rowCount * pitch;
            const oy = (H - gridH) / 2 + pitch / 2;

            cells = [];
            for (let c = 0; c < cols; c++) {
                for (let r = 0; r < rowCount; r++) {
                    cells.push(
                        new Cell(c * pitch + pitch / 2, oy + r * pitch)
                    );
                }
            }

            computeFit();
        };

        const drawFrame = (now: number): boolean => {
            const p = pointerRef.current;
            ctx.clearRect(-bleed, -bleed, W + bleed * 2, H + bleed * 2);

            let animating = false;
            let waitingToClear = false;

            for (const cell of cells) {
                cell.update(p.x, p.y, p.active, R, falloff, now, p.leftAt);

                if (
                    cell.draw(
                        ctx,
                        img,
                        dotSize,
                        fullSize,
                        fitInfo,
                        FALLBACK_DOT_COLOR
                    )
                ) {
                    animating = true;
                }

                if (!p.active && cell.treveal !== 0) {
                    waitingToClear = true;
                }
            }

            return animating || waitingToClear;
        };

        // The loop only runs while something is moving, then parks itself.
        let raf: number | null = null;

        const loop = (now: number) => {
            raf = null;
            if (drawFrame(now)) {
                raf = requestAnimationFrame(loop);
            }
        };

        const ensureLoop = () => {
            if (raf === null) {
                raf = requestAnimationFrame(loop);
            }
        };

        // Load the image. No `crossOrigin` is set: the canvas is never read back,
        // so remote images work without CORS headers.
        if (src) {
            const nextImage = new Image();
            img = nextImage;
            nextImage.decoding = "async";
            nextImage.onload = () => {
                computeFit();
                ensureLoop();
            };
            if (srcSet) nextImage.srcset = srcSet;
            nextImage.src = src;
        }

        build();
        ensureLoop();

        const resizeObserver =
            typeof ResizeObserver !== "undefined"
                ? new ResizeObserver((entries) => {
                      const cr = entries[0]?.contentRect;
                      build(cr?.width, cr?.height);
                      ensureLoop();
                  })
                : null;
        resizeObserver?.observe(host);

        const setPointer = (clientX: number, clientY: number) => {
            const rect = host.getBoundingClientRect();
            pointerRef.current.x = clientX - rect.left;
            pointerRef.current.y = clientY - rect.top;
            pointerRef.current.active = true;
            ensureLoop();
        };

        const clearPointer = () => {
            const p = pointerRef.current;
            p.active = false;
            p.x = -99999;
            p.y = -99999;
            p.leftAt = performance.now();
            ensureLoop();
        };

        const onPointerDown = (e: PointerEvent) => {
            if (e.pointerType === "mouse") return;
            if (e.isPrimary) setPointer(e.clientX, e.clientY);
        };

        const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType === "touch" && !e.isPrimary) return;
            setPointer(e.clientX, e.clientY);
        };

        const onPointerUp = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") clearPointer();
        };

        const onPointerCancel = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") clearPointer();
        };

        const onPointerLeave = () => clearPointer();

        host.addEventListener("pointerdown", onPointerDown);
        host.addEventListener("pointermove", onPointerMove);
        host.addEventListener("pointerup", onPointerUp);
        host.addEventListener("pointercancel", onPointerCancel);
        host.addEventListener("pointerleave", onPointerLeave);

        return () => {
            if (raf !== null) cancelAnimationFrame(raf);
            resizeObserver?.disconnect();

            if (img) img.onload = null;

            host.removeEventListener("pointerdown", onPointerDown);
            host.removeEventListener("pointermove", onPointerMove);
            host.removeEventListener("pointerup", onPointerUp);
            host.removeEventListener("pointercancel", onPointerCancel);
            host.removeEventListener("pointerleave", onPointerLeave);
        };
    }, [src, srcSet, dots, gap, intensity, radius]);

    return (
        <div
            ref={hostRef}
            className={className}
            role={alt ? "img" : undefined}
            aria-label={alt || undefined}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                overflow: "visible",
                background,
                ...(style || {}),
            }}
        >
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    display: "block",
                    pointerEvents: "none",
                }}
            />
        </div>
    );
}

export default MagneticGrid;
