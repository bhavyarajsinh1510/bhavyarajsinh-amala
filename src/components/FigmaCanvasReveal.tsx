"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useInView } from "framer-motion";
import {
  FX_BUILD_EVENT,
  onFxReady,
  prefersReducedMotion,
  type BuildDetail,
} from "@/components/cursor-fx/agents";

/*
 * Each block is "built" by the AI cursor team when it scrolls into view:
 *  1. a translucent wireframe slab is drawn over the block (blue frame tag + size tag)
 *  2. cursors fly in and work inside it
 *  3. the real content sharpens out of a blur; display headings type in behind a
 *     red caret and big numbers count up
 *  4. the wireframe fades away and the block is left exactly as authored
 */

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const CONTENT_AT = 520; // ms after the slab starts
const SLAB_OUT_AT = 1500;
const DONE_AT = 2000;

type Phase = "idle" | "slab" | "build" | "fade" | "done";

interface FigmaCanvasRevealProps {
  children: ReactNode;
  className?: string;
  frameLabel?: string;
  /** Fallback size label; the real size is measured when the block builds. */
  dims?: string;
  cursorName?: string;
  cursorAction?: string;
  /** Kept for compatibility: cursor colours now come from the team roster. */
  cursorColor?: string;
  delay?: number;
  /** When given, the block builds when this turns true instead of on scroll. */
  immediate?: boolean;
}

function typeHeadings(content: HTMLElement, host: HTMLElement) {
  const heads = content.querySelectorAll<HTMLElement>(
    "h1.font-display-impact, h2.font-display-impact, h3.font-display-impact"
  );
  const hostRect = host.getBoundingClientRect();
  heads.forEach((head) => {
    const letters = (head.textContent || "").replace(/\s+/g, "").length;
    const steps = Math.max(6, Math.min(26, letters));
    const duration = Math.max(520, Math.min(1050, letters * 48));
    const timing: KeyframeAnimationOptions = {
      duration,
      easing: `steps(${steps}, end)`,
    };

    head.animate(
      [
        { clipPath: "inset(-20% 100% -20% -6%)" },
        { clipPath: "inset(-20% -6% -20% -6%)" },
      ],
      { ...timing, fill: "backwards" }
    );

    const r = head.getBoundingClientRect();
    const caret = document.createElement("span");
    caret.className = "fx-caret";
    caret.style.left = `${r.left - hostRect.left}px`;
    caret.style.top = `${r.top - hostRect.top}px`;
    caret.style.height = `${r.height}px`;
    host.appendChild(caret);
    caret.animate(
      [{ transform: "translateX(0)" }, { transform: `translateX(${r.width}px)` }],
      { ...timing, fill: "forwards" }
    );
    window.setTimeout(() => caret.classList.add("is-blink"), duration);
    window.setTimeout(() => caret.remove(), duration + 750);
  });
}

function countUpNumbers(content: HTMLElement) {
  content.querySelectorAll<HTMLElement>(".font-display-impact").forEach((el) => {
    const node = el.firstChild;
    if (el.children.length || !node || node.nodeType !== Node.TEXT_NODE) return;
    const raw = node.nodeValue || "";
    const m = raw.trim().match(/^(\d{1,4})([+%]?)$/);
    if (!m) return;
    const target = parseInt(m[1], 10);
    const pad = m[1].length;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 950);
      const v = Math.round(target * (1 - Math.pow(1 - p, 3)));
      node.nodeValue = p < 1 ? String(v).padStart(pad, "0") + m[2] : raw;
      if (p < 1) requestAnimationFrame(tick);
    };
    node.nodeValue = "0".repeat(pad) + m[2];
    requestAnimationFrame(tick);
  });
}

export function FigmaCanvasReveal({
  children,
  className = "",
  frameLabel = "Frame",
  dims = "540 × 148",
  cursorName,
  cursorAction,
  delay = 0,
  immediate,
}: FigmaCanvasRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const [fxReady, setFxReady] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [size, setSize] = useState(dims);

  useEffect(() => onFxReady(() => setFxReady(true)), []);

  const active = fxReady && (immediate === undefined ? inView : immediate);

  useEffect(() => {
    if (!active || phase !== "idle") return;
    if (prefersReducedMotion()) {
      setPhase("done");
      return;
    }
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) =>
      timers.push(window.setTimeout(fn, delay * 1000 + ms));

    at(0, () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setSize(`${Math.round(r.width)} × ${Math.round(r.height)}`);
      setPhase("slab");
      const detail: BuildDetail = {
        el,
        name: cursorName,
        action: cursorAction,
        duration: DONE_AT - 150,
      };
      window.dispatchEvent(new CustomEvent(FX_BUILD_EVENT, { detail }));
    });
    at(CONTENT_AT, () => {
      setPhase("build");
      if (contentRef.current && ref.current) {
        typeHeadings(contentRef.current, ref.current);
        countUpNumbers(contentRef.current);
      }
    });
    at(SLAB_OUT_AT, () => setPhase("fade"));
    at(DONE_AT, () => setPhase("done"));

    return () => timers.forEach((t) => window.clearTimeout(t));
    // phase is only read to start once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const hidden = phase === "idle" || phase === "slab";
  const contentStyle: CSSProperties | undefined =
    phase === "done"
      ? undefined
      : {
          opacity: hidden ? 0 : 1,
          filter: hidden ? "blur(12px)" : "blur(0px)",
          transform: hidden ? "translateY(10px) scale(0.99)" : "none",
          transition: `opacity 650ms ${EASE}, filter 800ms ${EASE}, transform 800ms ${EASE}`,
          willChange: "opacity, filter, transform",
        };

  const showFrame = phase === "slab" || phase === "build" || phase === "fade";

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div ref={contentRef} style={contentStyle}>
        {children}
      </div>

      {showFrame && (
        <div
          aria-hidden="true"
          className={`fx-frame${phase === "build" ? " is-building" : ""}${
            phase === "fade" ? " is-building is-out" : ""
          }`}
        >
          <div className="fx-slab">
            <span className="fx-handle" style={{ left: -4, top: -4 }} />
            <span className="fx-handle" style={{ right: -4, top: -4 }} />
            <span className="fx-handle" style={{ left: -4, bottom: -4 }} />
            <span className="fx-handle" style={{ right: -4, bottom: -4 }} />
          </div>
          <span className="fx-chip fx-chip-label">{frameLabel}</span>
          <span className="fx-chip fx-chip-dims">{size}</span>
        </div>
      )}
    </div>
  );
}
