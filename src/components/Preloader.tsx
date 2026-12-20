"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";
import { SwarmCanvas } from "@/components/cursor-fx/SwarmCanvas";
import { markFxReady, prefersReducedMotion } from "@/components/cursor-fx/agents";

/* Intro: the cursor team flies in from every edge, orbits the monogram, then bursts out. */

const HOLD_MS = 2350;
const BURST_AT = 1.85; // seconds

export function Preloader({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const finish = () => {
      setVisible(false);
      markFxReady();
      onDoneRef.current();
    };
    if (prefersReducedMotion()) {
      finish();
      return;
    }
    window.scrollTo(0, 0);
    const timer = window.setTimeout(finish, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // keep the page from scrolling underneath the intro
  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;
    const block = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
    };
    el.addEventListener("wheel", block, { passive: false });
    el.addEventListener("touchmove", block, { passive: false });
    return () => {
      el.removeEventListener("wheel", block);
      el.removeEventListener("touchmove", block);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={overlayRef}
          key="cursor-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080707]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#FF2E1F]/25 blur-[80px]"
          />

          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: [0.6, 1.08, 1], opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF2E1F] text-[17px] font-bold tracking-tight text-white shadow-[0_0_50px_rgba(255,46,31,0.7)]"
          >
            {SITE_CONFIG.initials}
          </motion.div>

          <SwarmCanvas
            mode="orbit"
            count={42}
            radius={118}
            burstAt={BURST_AT}
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
