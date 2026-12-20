"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";

interface SmoothScrollContextValue {
  scrollTo: (targetId: string) => void;
  pauseScroll: () => void;
  resumeScroll: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: (id: string) => {
    document.getElementById(id.replace(/^#/, ""))?.scrollIntoView({
      behavior: "smooth",
    });
  },
  pauseScroll: () => {},
  resumeScroll: () => {},
});

export function useLenisScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.2,
      smoothWheel: true,
      touchMultiplier: 1.3,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((targetId: string) => {
    const clean = targetId.replace(/^#/, "");
    const el = document.getElementById(clean);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const pauseScroll = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const resumeScroll = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{ scrollTo, pauseScroll, resumeScroll }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
