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

function TrailingCursor({
  color,
  label,
}: {
  color: string;
  label: string;
}) {
  return (
    <div className="relative flex items-center gap-1">
      {/* 3-step fading motion trail */}
      <svg
        width="11"
        height="11"
        viewBox="0 0 16 16"
        fill="none"
        className="absolute -left-7 -top-3 opacity-20"
      >
        <path d="M2 2L14 7L8 9L6 14L2 2Z" fill={color} />
      </svg>
      <svg
        width="12"
        height="12"
        viewBox="0 0 16 16"
        fill="none"
        className="absolute -left-4 -top-1.5 opacity-45"
      >
        <path d="M2 2L14 7L8 9L6 14L2 2Z" fill={color} />
      </svg>
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
        <path
          d="M2 2L14 7L8 9L6 14L2 2Z"
          fill={color}
          stroke="#080707"
          strokeWidth="1.2"
        />
      </svg>
      <span
        className="font-mono-meta whitespace-nowrap rounded-[3px] px-1.5 py-0.5 text-[9px] font-semibold text-[#080707]"
        style={{ backgroundColor: color }}
      >
        {label}
      </span>
    </div>
  );
}

export function ScrollCursorOrchestrator() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 460, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 460, damping: 32, mass: 0.4 });

  // Smooth spring-filtered scroll progress so cursors glide effortlessly like in the recording
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.5,
  });

  // 3 Scroll-driven collaborator cursors flying diagonally with scroll
  const c1X = useTransform(
    smoothScroll,
    [0, 0.18, 0.42, 0.68, 0.9, 1],
    ["8vw", "64vw", "24vw", "72vw", "42vw", "78vw"]
  );
  const c1Y = useTransform(
    smoothScroll,
    [0, 0.18, 0.42, 0.68, 0.9, 1],
    ["82vh", "36vh", "74vh", "32vh", "76vh", "52vh"]
  );

  const c2X = useTransform(
    smoothScroll,
    [0, 0.22, 0.48, 0.74, 1],
    ["82vw", "28vw", "78vw", "20vw", "70vw"]
  );
  const c2Y = useTransform(
    smoothScroll,
    [0, 0.22, 0.48, 0.74, 1],
    ["76vh", "68vh", "38vh", "72vh", "60vh"]
  );

  const c3X = useTransform(
    smoothScroll,
    [0, 0.3, 0.6, 0.85, 1],
    ["52vw", "76vw", "14vw", "80vw", "62vw"]
  );
  const c3Y = useTransform(
    smoothScroll,
    [0, 0.3, 0.6, 0.85, 1],
    ["86vh", "22vh", "58vh", "26vh", "44vh"]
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

    let scrollTimer = 0;
    const onScrollActivity = () => {
      setScrolling(true);
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => setScrolling(false), 750);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScrollActivity, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.clearTimeout(scrollTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScrollActivity);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  return (
    <>
      {/* Scroll-Driven Collaborator Cursors with Ghost Trails (bright while scrolling, subtle at rest so copy stays crystal clear) */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: scrolling ? 0.95 : 0.14 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-0 z-30 hidden overflow-hidden lg:block"
      >
        <motion.div
          style={{ x: c1X, y: c1Y }}
          className="fixed left-0 top-0 will-change-transform"
        >
          <TrailingCursor color="#FF2E1F" label="Arjun" />
        </motion.div>

        <motion.div
          style={{ x: c2X, y: c2Y }}
          className="fixed left-0 top-0 will-change-transform"
        >
          <TrailingCursor color="#22C55E" label="Rohan" />
        </motion.div>

        <motion.div
          style={{ x: c3X, y: c3Y }}
          className="fixed left-0 top-0 will-change-transform"
        >
          <TrailingCursor color="#38BDF8" label="Priya" />
        </motion.div>
      </motion.div>

      {/* Visitor Live Custom Pointer */}
      <motion.div
        aria-hidden="true"
        style={{ x: springX, y: springY, opacity: visible ? 1 : 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[95] will-change-transform"
      >
        {mode === "project" ? (
          <motion.div
            initial={{ scale: 0.85 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-1.5 rounded-full bg-[#FF2E1F] px-3 py-1 shadow-[0_6px_24px_rgba(255,46,31,0.45)]"
          >
            <span className="font-mono-meta whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
              VIEW ↗
            </span>
          </motion.div>
        ) : (
          <motion.svg
            width={mode === "link" ? 20 : 17}
            height={mode === "link" ? 20 : 17}
            viewBox="0 0 18 18"
            fill="none"
            animate={{ scale: mode === "link" ? 1.16 : 1 }}
            transition={{ duration: 0.14 }}
          >
            <path
              d="M2.5 2L15.5 7.5L9.2 9.8L6.8 16L2.5 2Z"
              fill={mode === "link" ? "#FF2E1F" : "#FFFFFF"}
              stroke="#080707"
              strokeWidth="1.2"
            />
          </motion.svg>
        )}
      </motion.div>
    </>
  );
}
