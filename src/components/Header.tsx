"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/portfolio";
import { useLenisScroll } from "@/components/SmoothScroll";

interface HeaderProps {
  onOpenCommand: () => void;
}

const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "honors", label: "Honors" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Header({ onOpenCommand }: HeaderProps) {
  const { scrollTo } = useLenisScroll();
  const [scrolled, setScrolled] = useState(false);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    setIsLight(document.documentElement.classList.contains("light"));
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const nextLight = !isLight;
    setIsLight(nextLight);
    document.documentElement.classList.toggle("light", nextLight);
    try {
      localStorage.setItem("bhavya-theme", nextLight ? "light" : "dark");
    } catch {}
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-[var(--bg)] transition-[border-color,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? "border-b border-[var(--border)]"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-2 px-4 sm:px-10">
        <button
          type="button"
          onClick={() => scrollTo("top")}
          className="font-editorial shrink-0 cursor-pointer text-[19px] tracking-[-0.015em] text-[var(--ink)] transition-opacity duration-200 hover:opacity-75 sm:text-[24px]"
        >
          {SITE_CONFIG.brand}
        </button>

        <nav
          aria-label="Primary"
          className="flex shrink-0 items-center gap-2.5 sm:gap-6"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              className="cursor-pointer text-[11.5px] text-[var(--ink-muted)] transition-colors duration-200 hover:text-[var(--ink)] sm:text-[13.5px]"
            >
              {link.label}
            </button>
          ))}

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="font-mono-meta hidden cursor-pointer rounded-[4px] border border-[var(--border)] px-2 py-1 text-[11px] text-[var(--ink-muted)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--ink)] sm:inline-flex"
          >
            ⌘K
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            className="font-mono-meta cursor-pointer rounded-[4px] border border-[var(--border)] px-2 py-1 text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink-muted)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            {isLight ? "Dark" : "Light"}
          </button>
        </nav>
      </div>
    </header>
  );
}
