"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { FigmaCanvasReveal } from "@/components/FigmaCanvasReveal";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.1 } as const;

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Venture",
  "AI & Systems",
  "Civic & Infrastructure",
];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [hoveredId, setHoveredId] = useState<string>(PROJECTS[0].id);

  const visible =
    category === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === category);

  const activeProject =
    visible.find((p) => p.id === hoveredId) || visible[0];

  return (
    <section
      id="work"
      className="mx-auto max-w-[1320px] border-t border-white/[0.08] px-5 py-24 sm:px-10 sm:py-32"
    >
      {/* Oversized Condensed Heading + Subcopy */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.6, ease: EASE }}
        className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
      >
        <div>
          <FigmaCanvasReveal
            frameLabel="02 · Work"
            dims="460 × 152"
            cursorName="Ananya"
            cursorAction="filling in"
            cursorColor="#FACC15"
          >
            <p className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.18em] text-[#FF2E1F]">
              02 — SELECTED WORK
            </p>
            <h2 className="font-display-impact italic text-[clamp(2.8rem,6.4vw,5.4rem)] leading-[0.88] text-[#F5F3F0]">
              THINGS I&apos;VE{" "}
              <span className="block text-[#FF2E1F]">SHIPPED.</span>
            </h2>
          </FigmaCanvasReveal>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-end">
          <p className="max-w-[40ch] text-[14px] leading-[1.6] text-[#9C9691] lg:text-right">
            Six live systems built for real-world use — hover to preview the
            live product or click any row for full architecture notes.
          </p>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-[#121010] p-1"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`relative cursor-pointer rounded-full px-3 py-1 font-mono-meta text-[10.5px] uppercase tracking-[0.08em] transition-colors ${
                    active ? "text-[#080707]" : "text-[#9C9691] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ duration: 0.28, ease: EASE }}
                      className="absolute inset-0 rounded-full bg-[#F5F3F0]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Split-Stage: Iconic Condensed Rows Left + Live Screenshot Preview Right */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Project Rows — each row builds from a Figma wireframe on scroll */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
          {visible.map((project, idx) => {
            const isActive = activeProject?.id === project.id;
            const colors = ["#22C55E", "#FACC15", "#38BDF8", "#A855F7", "#FB923C", "#FF2E1F"];
            const cursors = ["Rohan", "Ananya", "Priya", "Vikram", "Kabir", "Arjun"];
            const actions = ["adding frame", "filling in", "styling", "laying out", "polishing", "shipping"];
            return (
              <FigmaCanvasReveal
                key={project.id}
                frameLabel={`Project ${project.index}`}
                dims="720 × 168"
                cursorName={cursors[idx % cursors.length]}
                cursorAction={actions[idx % actions.length]}
                cursorColor={colors[idx % colors.length]}
                delay={(idx % 2) * 0.08}
              >
                <div
                  data-cursor="project"
                  onMouseEnter={() => setHoveredId(project.id)}
                  onFocus={() => setHoveredId(project.id)}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className={`group cursor-pointer px-2 py-7 transition-colors duration-250 sm:px-4 ${
                    isActive ? "bg-[#120E0E]" : "hover:bg-[#120E0E]/60"
                  }`}
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono-meta text-[12px] transition-colors ${
                          isActive ? "text-[#FF2E1F]" : "text-[#66605C]"
                        }`}
                      >
                        {project.index}
                      </span>
                      <h3 className="font-display-impact italic text-[clamp(2rem,3.8vw,3.1rem)] leading-none text-[#F5F3F0] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
                        {project.name}
                      </h3>
                    </div>

                    <span className="font-mono-meta text-[10.5px] uppercase tracking-[0.12em] text-[#9C9691]">
                      {project.roleOrTag}
                    </span>
                  </div>

                  <p className="mt-3 max-w-[60ch] text-[14px] leading-[1.6] text-[#9C9691]">
                    {project.description}
                  </p>

                  {/* Mobile inline screenshot */}
                  <div className="mt-4 overflow-hidden rounded-[8px] border border-white/10 bg-[#110F0F] lg:hidden">
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        fill
                        sizes="100vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stackTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[4px] border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono-meta text-[10px] text-[#B8B2AC]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-[12px] font-medium">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="arrow-link text-[#FF2E1F] hover:text-white"
                      >
                        <span>Live</span>
                        <span className="arrow" aria-hidden="true">
                          ↗
                        </span>
                      </a>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="arrow-link text-[#9C9691] hover:text-white"
                        >
                          <span>GitHub</span>
                          <span className="arrow" aria-hidden="true">
                            ↗
                          </span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </FigmaCanvasReveal>
            );
          })}
        </div>

        {/* Sticky Live Screenshot Frame (Desktop) */}
        {activeProject && (
          <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <div
              data-cursor="project"
              onClick={() => onSelectProject(activeProject)}
              className="cursor-pointer overflow-hidden rounded-[12px] border border-white/12 bg-[#110F0F] shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5 font-mono-meta text-[10.5px] uppercase tracking-[0.14em] text-[#9C9691]">
                <span>
                  <span className="text-[#FF2E1F]">{activeProject.index}</span>{" "}
                  · {activeProject.name}
                </span>
                <span>{activeProject.category}</span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080707]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeProject.imageSrc}
                      alt={activeProject.imageAlt}
                      fill
                      sizes="520px"
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-3 text-[12px]">
                <div className="flex items-center gap-4">
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="arrow-link font-medium text-[#F5F3F0] hover:text-[#FF2E1F]"
                  >
                    <span>Live Site</span>
                    <span className="arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="arrow-link text-[#9C9691] hover:text-white"
                    >
                      <span>GitHub</span>
                      <span className="arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  )}
                </div>

                <span className="font-mono-meta text-[10.5px] uppercase tracking-[0.1em] text-[#FF2E1F]">
                  Inspect Brief →
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
