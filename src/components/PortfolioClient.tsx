"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { SITE_CONFIG, type ProjectItem } from "@/data/portfolio";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Preloader } from "@/components/Preloader";
import { ScrollCursorOrchestrator } from "@/components/ScrollCursorOrchestrator";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { HonorsSection } from "@/components/HonorsSection";
import { ToolkitSection } from "@/components/ToolkitSection";
import { ContactFooter } from "@/components/ContactFooter";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import { CommandPalette } from "@/components/CommandPalette";

export function PortfolioClient() {
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [drawerProject, setDrawerProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  const handleCopyEmail = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(SITE_CONFIG.email).catch(() => {});
    }
    setCopied(true);
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2200);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setDrawerProject(null);
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Preloader onDone={() => setReady(true)} />
        <ScrollCursorOrchestrator />

        <div className="min-h-screen bg-[#080707] text-[#F5F3F0]">
          <Header onOpenCommand={() => setCommandOpen(true)} />

          <main>
            <HeroSection
              ready={ready}
              copied={copied}
              onCopyEmail={handleCopyEmail}
            />
            <AboutSection />
            <ProjectsSection onSelectProject={setDrawerProject} />
            <HonorsSection />
            <ToolkitSection />
          </main>

          <ContactFooter
            copied={copied}
            onCopyEmail={handleCopyEmail}
            onOpenCommand={() => setCommandOpen(true)}
          />

          <ProjectDrawer
            project={drawerProject}
            onClose={() => setDrawerProject(null)}
          />

          <CommandPalette
            open={commandOpen}
            onClose={() => setCommandOpen(false)}
            onSelectProject={setDrawerProject}
            onCopyEmail={handleCopyEmail}
          />

          <div
            aria-live="polite"
            className="pointer-events-none fixed bottom-6 right-6 z-[95]"
          >
            <AnimatePresence>
              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="font-mono-meta rounded-full border border-[#FF2E1F]/40 bg-[#121010] px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-[#F5F3F0]"
                >
                  Copied {SITE_CONFIG.email}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}
