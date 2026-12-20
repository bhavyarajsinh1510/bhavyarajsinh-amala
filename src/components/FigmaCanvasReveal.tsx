"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

interface FigmaCanvasRevealProps {
  children: ReactNode;
  className?: string;
  frameLabel?: string;
  dims?: string;
  cursorName?: string;
  cursorAction?: string;
  cursorColor?: string;
  delay?: number;
  immediate?: boolean;
}

export function FigmaCanvasReveal({
  children,
  className = "",
  frameLabel = "Frame",
  dims = "540 × 148",
  cursorName = "Ananya",
  cursorAction = "laying out",
  cursorColor = "#FACC15",
  delay = 0,
  immediate = false,
}: FigmaCanvasRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.18 });
  const active = immediate || inView;

  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setSettled(true);
      return;
    }
    if (!active) return;
    const t = window.setTimeout(() => setSettled(true), (delay + 0.55) * 1000);
    return () => window.clearTimeout(t);
  }, [active, delay]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Actual Content Materializing */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{
          duration: 0.55,
          delay: delay + 0.18,
          ease: EASE,
        }}
      >
        {children}
      </motion.div>

      {/* Temporary Figma Wireframe Construction Overlay */}
      {!settled && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={
            active
              ? { opacity: [0, 1, 1, 0] }
              : { opacity: 0 }
          }
          transition={{
            duration: 0.65,
            delay,
            times: [0, 0.18, 0.68, 1],
            ease: EASE,
          }}
          className="pointer-events-none absolute -inset-2 z-20 rounded-[4px] border border-[#3B82F6]/80 bg-[#0D0C0C]/70"
        >
          {/* Top-left Frame label */}
          <span className="font-mono-meta absolute -top-5 left-0 rounded-[2px] bg-[#3B82F6] px-1.5 py-0.5 text-[9px] font-medium text-white">
            {frameLabel}
          </span>

          {/* Corner selection nodes */}
          <span className="absolute -left-1 -top-1 h-2 w-2 border border-[#3B82F6] bg-white" />
          <span className="absolute -right-1 -top-1 h-2 w-2 border border-[#3B82F6] bg-white" />
          <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#3B82F6] bg-white" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#3B82F6] bg-white" />

          {/* Bottom dimension pill */}
          <span className="font-mono-meta absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-[2px] bg-[#3B82F6] px-1.5 py-0.5 text-[9px] text-white">
            {dims}
          </span>

          {/* Sweeping Collaborator Cursor */}
          <motion.div
            initial={{ x: "10%", y: "75%", opacity: 0 }}
            animate={
              active
                ? {
                    x: ["10%", "72%", "88%"],
                    y: ["75%", "28%", "45%"],
                    opacity: [0, 1, 0],
                  }
                : { opacity: 0 }
            }
            transition={{
              duration: 0.62,
              delay,
              ease: EASE,
            }}
            className="absolute left-0 top-0 flex items-center gap-1"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 2L14 7L8 9L6 14L2 2Z"
                fill={cursorColor}
                stroke="#080707"
                strokeWidth="1.1"
              />
            </svg>
            <span
              className="font-mono-meta flex items-center gap-1 whitespace-nowrap rounded-[3px] px-1.5 py-0.5 text-[9px] font-semibold text-[#080707]"
              style={{ backgroundColor: cursorColor }}
            >
              <span>{cursorName}</span>
              <span className="opacity-75">{cursorAction}</span>
            </span>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
