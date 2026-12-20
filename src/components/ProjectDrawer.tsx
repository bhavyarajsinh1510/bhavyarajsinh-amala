"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectItem } from "@/data/portfolio";
import { useLenisScroll } from "@/components/SmoothScroll";

const EASE = [0.22, 1, 0.36, 1] as const;

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const { pauseScroll, resumeScroll } = useLenisScroll();

  useEffect(() => {
    if (!project) return;
    pauseScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      resumeScroll();
    };
  }, [project, onClose, pauseScroll, resumeScroll]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} case study`}
          className="fixed inset-0 z-[80] flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: EASE }}
            className="relative z-10 flex h-full w-full max-w-[580px] flex-col overflow-y-auto border-l border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] will-change-transform"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg)] px-6 py-4 sm:px-8">
              <span className="font-mono-meta text-[12px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                <span className="text-[var(--accent)]">{project.index}</span> /{" "}
                {project.category}
              </span>

              <button
                type="button"
                onClick={onClose}
                className="font-mono-meta cursor-pointer rounded-[4px] border border-[var(--border)] px-2.5 py-1 text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
              >
                Close [ESC]
              </button>
            </div>

            <div className="flex-1 px-6 py-8 sm:px-8">
              <div className="overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--surface)]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fill
                    sizes="580px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="mt-7 flex items-baseline justify-between gap-4">
                <h2 className="font-editorial text-[2.5rem] leading-none text-[var(--ink)]">
                  {project.name}
                </h2>
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  {project.roleOrTag}
                </span>
              </div>

              <p className="mt-4 text-[15.5px] leading-[1.68] text-[var(--ink-muted)]">
                {project.description}
              </p>

              <div className="mt-7 border-t border-[var(--border)] pt-6">
                <h3 className="font-mono-meta mb-2.5 text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Architecture
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[var(--ink-muted)]">
                  {project.architectureNote}
                </p>
              </div>

              <div className="mt-7 border-t border-[var(--border)] pt-6">
                <h3 className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Key Details
                </h3>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-[var(--ink)]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-[var(--border)] pt-6">
                <h3 className="font-mono-meta mb-2 text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Stack
                </h3>
                <p className="font-mono-meta text-[13px] text-[var(--ink)]">
                  {project.stack}
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-7 border-t border-[var(--border)] pt-6 text-[14px] font-medium">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-[var(--ink)]"
                >
                  <span>Open Live Site</span>
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  >
                    <span>View Repository</span>
                    <span className="arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
