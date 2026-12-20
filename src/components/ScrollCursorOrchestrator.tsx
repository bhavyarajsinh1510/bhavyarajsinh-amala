"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

type CursorMode = "default" | "project" | "link";

export function ScrollCursorOrchestrator() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 460, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 460, damping: 32, mass: 0.4 });

  // Scroll-linked collaborator cursors gliding smoothly along outer canvas margins (never obscuring text)
  const { scrollYProgress } = useScroll();
  const c1X = useTransform(
    scrollYProgress,
    [0, 0.25, 0.55, 0.85, 1],
    ["3vw", "86vw", "4vw", "85vw", "82vw"]
  );
  const c1Y = useTransform(
    scrollYProgress,
    [0, 0.25, 0.55, 0.85, 1],
    ["74vh", "22vh", "68vh", "26vh", "74vh"]
  );

  const c2X = useTransform(
    scrollYProgress,
    [0, 0.25, 0.55, 0.85, 1],
    ["86vw", "3vw", "87vw", "4vw", "76vw"]
  );
  const c2Y = useTransform(
    scrollYProgress,
    [0, 0.25, 0.55, 0.85, 1],
    ["18vh", "76vh", "28vh", "74vh", "64vh"]
  );

  const c3X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.65, 1],
    ["82vw", "88vw", "3vw", "84vw"]
  );
  const c3Y = useTransform(
    scrollYProgress,
    [0, 0.3, 0.65, 1],
    ["80vh", "52vh", "22vh", "82vh"]
  );

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const el = e.target as HTMLElement | null;
      if (!el) return;
      if (el.closest("[data-cursor='project']")) {
        setMode("project");
      } else if (el.closest("a, button, [role='tab']")) {
        setMode("link");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  return (
    <>
      {/* Scroll-driven Multiplayer Collaborator Cursors (glide smoothly as user scrolls) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 hidden overflow-hidden lg:block"
      >
        <motion.div
          style={{ x: c1X, y: c1Y }}
          className="fixed left-0 top-0 flex items-center gap-1 opacity-85 will-change-transform"
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path
              d="M2 2L14 7L8 9L6 14L2 2Z"
              fill="#22C55E"
              stroke="#080707"
              strokeWidth="1"
            />
          </svg>
          <span className="font-mono-meta rounded-[3px] bg-[#22C55E] px-1.5 py-0.5 text-[9px] font-semibold text-[#080707]">
            Rohan · inspecting
          </span>
        </motion.div>

        <motion.div
          style={{ x: c2X, y: c2Y }}
          className="fixed left-0 top-0 flex items-center gap-1 opacity-85 will-change-transform"
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path
              d="M2 2L14 7L8 9L6 14L2 2Z"
              fill="#A855F7"
              stroke="#080707"
              strokeWidth="1"
            />
          </svg>
          <span className="font-mono-meta rounded-[3px] bg-[#A855F7] px-1.5 py-0.5 text-[9px] font-medium text-white">
            Vikram · scrolling
          </span>
        </motion.div>

        <motion.div
          style={{ x: c3X, y: c3Y }}
          className="fixed left-0 top-0 flex items-center gap-1 opacity-80 will-change-transform"
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path
              d="M2 2L14 7L8 9L6 14L2 2Z"
              fill="#38BDF8"
              stroke="#080707"
              strokeWidth="1"
            />
          </svg>
          <span className="font-mono-meta rounded-[3px] bg-[#38BDF8] px-1.5 py-0.5 text-[9px] font-semibold text-[#080707]">
            Priya · reviewing
          </span>
        </motion.div>
      </div>

      {/* Live Custom Figma Pointer for the Visitor */}
      <motion.div
        aria-hidden="true"
        style={{ x: springX, y: springY, opacity: visible ? 1 : 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[95] will-change-transform"
      >
        {mode === "project" ? (
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-1.5 rounded-full bg-[#FF2E1F] px-3 py-1 shadow-[0_6px_24px_rgba(255,46,31,0.45)]"
          >
            <span className="font-mono-meta whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
              VIEW ↗
            </span>
          </motion.div>
        ) : (
          <div className="relative flex items-start gap-1">
            <motion.svg
              width={mode === "link" ? 20 : 17}
              height={mode === "link" ? 20 : 17}
              viewBox="0 0 18 18"
              fill="none"
              animate={{ scale: mode === "link" ? 1.15 : 1 }}
              transition={{ duration: 0.15 }}
            >
              <path
                d="M2.5 2L15.5 7.5L9.2 9.8L6.8 16L2.5 2Z"
                fill={mode === "link" ? "#FF2E1F" : "#FFFFFF"}
                stroke="#080707"
                strokeWidth="1.2"
              />
            </motion.svg>
          </div>
        )}
      </motion.div>
    </>
  );
}
