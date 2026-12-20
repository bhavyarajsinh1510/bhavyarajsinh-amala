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
  // Trigger only when genuinely entering viewport so user always witnesses the build animation
  const inView = useInView(ref, { once: true, amount: 0.22 });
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
    const t = window.setTimeout(() => setSettled(true), (delay + 1.25) * 1000);
    return () => window.clearTimeout(t);
  }, [active, delay]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Real UI Content materializing from wireframe */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985, y: 10 }}
        animate={
          active
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.985, y: 10 }
        }
        transition={{
          duration: 0.55,
          delay: delay + 0.42,
          ease: EASE,
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>

      {/* Figma Wireframe Construction Overlay (visible 0s -> 1.15s on scroll) */}
      {!settled && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={
            active ? { opacity: [0, 1, 1, 0] } : { opacity: 0 }
          }
          transition={{
            duration: 1.15,
            delay,
            times: [0, 0.12, 0.72, 1],
            ease: EASE,
          }}
          className="pointer-events-none absolute -inset-1.5 z-20 rounded-[6px] border border-[#3B82F6]/90 bg-[#121111]/75"
        >
          {/* Top-left Frame Pill */}
          <span className="font-mono-meta absolute -top-5 left-0 rounded-[2px] bg-[#3B82F6] px-1.5 py-0.5 text-[9px] font-medium text-white shadow-sm">
            {frameLabel}
          </span>

          {/* 4 Corner Selection Handles */}
          <span className="absolute -left-1 -top-1 h-2 w-2 border border-[#3B82F6] bg-white" />
          <span className="absolute -right-1 -top-1 h-2 w-2 border border-[#3B82F6] bg-white" />
          <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#3B82F6] bg-white" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#3B82F6] bg-white" />

          {/* Wireframe Skeleton Hint Lines */}
          <motion.div
            initial={{ opacity: 0.85 }}
            animate={active ? { opacity: [0.85, 0.5, 0] } : { opacity: 0.85 }}
            transition={{ duration: 0.8, delay: delay + 0.25 }}
            className="flex h-full flex-col justify-center gap-2 p-4"
          >
            <div className="h-2.5 w-1/3 rounded-[2px] bg-white/10" />
            <div className="h-2 w-2/3 rounded-[2px] bg-white/[0.06]" />
          </motion.div>

          {/* Bottom Dimension Badge */}
          <span className="font-mono-meta absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-[2px] bg-[#3B82F6] px-1.5 py-0.5 text-[9px] text-white">
            {dims}
          </span>

          {/* Sweeping Collaborator Cursor with 2-Step Ghost Trail */}
          <motion.div
            initial={{ x: "8%", y: "72%", opacity: 0 }}
            animate={
              active
                ? {
                    x: ["8%", "56%", "86%"],
                    y: ["72%", "32%", "50%"],
                    opacity: [0, 1, 1, 0],
                  }
                : { opacity: 0 }
            }
            transition={{
              duration: 1.05,
              delay,
              times: [0, 0.15, 0.8, 1],
              ease: EASE,
            }}
            className="absolute left-0 top-0 flex items-center gap-1"
          >
            {/* Ghost trail arrows */}
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              className="-ml-5 -mt-2 opacity-30"
            >
              <path d="M2 2L14 7L8 9L6 14L2 2Z" fill={cursorColor} />
            </svg>
            <svg
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="none"
              className="-ml-3 -mt-1 opacity-55"
            >
              <path d="M2 2L14 7L8 9L6 14L2 2Z" fill={cursorColor} />
            </svg>

            {/* Lead cursor */}
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 2L14 7L8 9L6 14L2 2Z"
                fill={cursorColor}
                stroke="#080707"
                strokeWidth="1.2"
              />
            </svg>

            <span
              className="font-mono-meta flex items-center gap-1 whitespace-nowrap rounded-[3px] px-1.5 py-0.5 text-[9px] font-semibold text-[#080707] shadow-md"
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
