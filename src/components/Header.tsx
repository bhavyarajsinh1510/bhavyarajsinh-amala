"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";
import { useLenisScroll } from "@/components/SmoothScroll";

interface HeaderProps {
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "honors", label: "Honors" },
  { id: "contact", label: "Contact" },
];

export function Header({ onOpenCommand }: HeaderProps) {
  const { scrollTo } = useLenisScroll();
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -48% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    NAV_ITEMS.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:top-5">
      <nav
        aria-label="Primary navigation"
        className="flex max-w-full items-center gap-1 rounded-full border border-white/12 bg-[#121010]/88 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-md"
      >
        <button
          type="button"
          onClick={() => scrollTo("home")}
          aria-label="Go to top"
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FF2E1F] text-[10px] font-bold tracking-tight text-white transition-transform duration-200 hover:scale-105"
        >
          {SITE_CONFIG.initials}
        </button>

        <div className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => {
            const isCurrent = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-200 sm:px-3.5 sm:text-[12px] ${
                  isCurrent
                    ? "text-[#080707]"
                    : "text-[#A09B96] hover:text-[#F5F3F0]"
                }`}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="pill-nav-active"
                    transition={{
                      duration: 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#F5F3F0]"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenCommand}
          aria-label="Open command palette"
          className="font-mono-meta hidden cursor-pointer rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10.5px] text-[#A09B96] transition-colors hover:border-[#FF2E1F]/50 hover:text-white sm:inline-flex"
        >
          ⌘K
        </button>
      </nav>
    </header>
  );
}
