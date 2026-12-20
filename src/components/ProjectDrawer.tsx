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
            transition={{ duration: 0.22, ease: EASE }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative z-10 flex h-full w-full max-w-[580px] flex-col overflow-y-auto border-l border-white/12 bg-[#0B0909] text-[#F5F3F0] will-change-transform"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#0B0909] px-6 py-4 sm:px-8">
              <span className="font-mono-meta text-[11.5px] uppercase tracking-[0.12em] text-[#9C9691]">
                <span className="text-[#FF2E1F]">{project.index}</span> /{" "}
                {project.category}
              </span>

              <button
                type="button"
                onClick={onClose}
                className="font-mono-meta cursor-pointer rounded-full border border-white/15 px-3 py-1 text-[10.5px] uppercase tracking-[0.08em] text-[#9C9691] transition-colors hover:border-white/35 hover:text-white"
              >
                Close [ESC]
              </button>
            </div>

            <div className="flex-1 px-6 py-8 sm:px-8">
              <div className="overflow-hidden rounded-[10px] border border-white/12 bg-[#121010]">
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
                <h2 className="font-display-impact italic text-[2.6rem] leading-none text-[#F5F3F0]">
                  {project.name}
                </h2>
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#9C9691]">
                  {project.roleOrTag}
                </span>
              </div>

              <p className="mt-4 text-[15px] leading-[1.68] text-[#B8B2AC]">
                {project.description}
              </p>

              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <h3 className="font-mono-meta mb-2.5 text-[11px] uppercase tracking-[0.12em] text-[#FF2E1F]">
                  Architecture
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[#9C9691]">
                  {project.architectureNote}
                </p>
              </div>

              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <h3 className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.12em] text-[#FF2E1F]">
                  Key Details
                </h3>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-[#F5F3F0]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF2E1F]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <h3 className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.12em] text-[#7D7772]">
                  Stack
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.stackTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[4px] border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-meta text-[11px] text-[#E5E1DC]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6 text-[13px] font-medium">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#FF2E1F] px-5 text-white transition-colors hover:bg-[#FF4234]"
                >
                  <span>Open Live Site ↗</span>
                </a>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-[#121010] px-5 text-[#F5F3F0] transition-colors hover:border-white/35"
                  >
                    <span>View Repository ↗</span>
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
