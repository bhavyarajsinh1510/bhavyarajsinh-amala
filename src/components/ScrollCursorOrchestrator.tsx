"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { AgentCursors } from "@/components/cursor-fx/AgentCursors";

type CursorMode = "default" | "project" | "link";

export function ScrollCursorOrchestrator() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 460, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 460, damping: 32, mass: 0.4 });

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
      setVisible(true);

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
  }, [mouseX, mouseY]);

  return (
    <>
      {/* AI teammate cursors that build each block as it scrolls in */}
      <AgentCursors />

      {/* Visitor live custom pointer */}
      {enabled && (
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
      )}
    </>
  );
}
