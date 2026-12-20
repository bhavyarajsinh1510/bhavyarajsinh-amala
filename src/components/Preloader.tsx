"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";

const CURSORS = [
  { angle: 0, dist: 62, color: "#FF2E1F", delay: 0 },
  { angle: 40, dist: 76, color: "#FACC15", delay: 0.04 },
  { angle: 85, dist: 66, color: "#38BDF8", delay: 0.08 },
  { angle: 130, dist: 82, color: "#A855F7", delay: 0.06 },
  { angle: 175, dist: 64, color: "#22C55E", delay: 0.02 },
  { angle: 220, dist: 78, color: "#FB923C", delay: 0.07 },
  { angle: 265, dist: 68, color: "#F43F5E", delay: 0.05 },
  { angle: 315, dist: 74, color: "#60A5FA", delay: 0.03 },
];

export function Preloader({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setVisible(false);
      onDone();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onDone();
    }, 950);

    return () => window.clearTimeout(timer);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cursor-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080707]"
        >
          {/* Soft crimson center glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#FF2E1F]/20 blur-[70px]"
          />

          {/* Orbiting multiplayer cursors around monogram badge */}
          <div className="relative flex items-center justify-center">
            {CURSORS.map((c, idx) => {
              const rad = (c.angle * Math.PI) / 180;
              const x = Math.cos(rad) * c.dist;
              const y = Math.sin(rad) * c.dist;
              return (
                <motion.svg
                  key={idx}
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  initial={{ x: x * 1.4, y: y * 1.4, opacity: 0, scale: 0.6 }}
                  animate={{
                    x: [x, x * 0.86, x],
                    y: [y, y * 0.86, y],
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    duration: 0.8,
                    delay: c.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute"
                  style={{
                    transform: `rotate(${c.angle + 135}deg)`,
                  }}
                >
                  <path
                    d="M2 2L14 7L8 9L6 14L2 2Z"
                    fill={c.color}
                    stroke="#080707"
                    strokeWidth="1"
                  />
                </motion.svg>
              );
            })}

            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#FF2E1F] text-[15px] font-bold tracking-tight text-white shadow-[0_0_40px_rgba(255,46,31,0.55)]"
            >
              {SITE_CONFIG.initials}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
