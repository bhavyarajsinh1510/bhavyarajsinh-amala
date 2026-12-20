"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.08 } as const;

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [flagship, ...restProjects] = PROJECTS;

  return (
    <section
      id="work"
      className="mx-auto max-w-[1120px] px-5 py-20 sm:px-10 sm:py-28"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.6, ease: EASE }}
        className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p className="font-mono-meta mb-2.5 text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Selected Work
          </p>
          <h2 className="font-editorial text-[clamp(2.3rem,4.8vw,3.6rem)] leading-[1.02] tracking-[-0.02em] text-[var(--ink)]">
            Six live <em className="italic text-[var(--accent)]">systems</em>.
          </h2>
        </div>

        <p className="font-mono-meta text-[12px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
          01 — 06 · Production &amp; Prototypes
        </p>
      </motion.div>

      {/* Flagship 01: WORKIVO (Full-Width Editorial Showcase) */}
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.65, ease: EASE }}
        className="project-card mb-20 grid grid-cols-1 items-center gap-8 border-b border-[var(--border)] pb-16 lg:grid-cols-12 lg:gap-12"
      >
        <div
          onClick={() => onSelectProject(flagship)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectProject(flagship);
            }
          }}
          aria-label={`Inspect ${flagship.name}`}
          className="project-frame relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--surface)] lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, ease: EASE }}
            className="relative h-full w-full"
          >
            <Image
              src={flagship.imageSrc}
              alt={flagship.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 640px"
              className="object-cover object-top"
            />
          </motion.div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="font-mono-meta mb-3 flex items-center gap-3 text-[12px] uppercase tracking-[0.1em]">
              <span className="text-[var(--accent)]">{flagship.index}</span>
              <span className="text-[var(--ink-muted)]">·</span>
              <span className="text-[var(--ink-muted)]">
                Flagship · {flagship.roleOrTag}
              </span>
            </div>

            <h3 className="font-editorial text-[2.5rem] leading-none tracking-[-0.02em] text-[var(--ink)] sm:text-[3rem]">
              {flagship.name}
            </h3>

            <p className="mt-4 text-[15.5px] leading-[1.68] text-[var(--ink-muted)]">
              {flagship.description}
            </p>

            <p className="font-mono-meta mt-5 text-[12px] text-[var(--ink-muted)]">
              {flagship.stack}
            </p>
          </div>

          <div className="mt-7 flex items-center gap-6 text-[13.5px] font-medium">
            <a
              href={flagship.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link text-[var(--ink)]"
            >
              <span>Live</span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <button
              type="button"
              onClick={() => onSelectProject(flagship)}
              className="font-mono-meta ml-auto cursor-pointer text-[11.5px] uppercase tracking-[0.1em] text-[var(--ink-muted)] transition-colors duration-200 hover:text-[var(--accent)]"
            >
              Case Study →
            </button>
          </div>
        </div>
      </motion.article>

      {/* Remaining 5 Projects: Staggered 2-Column Editorial Grid */}
      <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
        {restProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{
              duration: 0.6,
              delay: (idx % 2) * 0.08,
              ease: EASE,
            }}
            className={`project-card flex flex-col ${
              idx % 2 === 1 ? "md:mt-10" : ""
            }`}
          >
            <div
              onClick={() => onSelectProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              aria-label={`Inspect ${project.name}`}
              className="project-frame relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--surface)]"
            >
              <motion.div
                initial={{ opacity: 0, scale: 1.03 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.65, ease: EASE }}
                className="relative h-full w-full"
              >
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="object-cover object-top"
                />
              </motion.div>
            </div>

            <div className="mt-5 flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono-meta text-[12px] text-[var(--accent)]">
                  {project.index}
                </span>
                <h3 className="font-editorial text-[1.95rem] leading-none tracking-[-0.015em] text-[var(--ink)]">
                  {project.name}
                </h3>
              </div>

              <span className="font-mono-meta text-right text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                {project.roleOrTag}
              </span>
            </div>

            <p className="mt-3 text-[14.5px] leading-[1.65] text-[var(--ink-muted)]">
              {project.description}
            </p>

            <p className="font-mono-meta mt-3.5 text-[11.5px] text-[var(--ink-muted)]/80">
              {project.stack}
            </p>

            <div className="mt-5 flex items-center gap-6 text-[13.5px] font-medium">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-link text-[var(--ink)]"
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
                  className="editorial-link text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <span>GitHub</span>
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              )}

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="font-mono-meta ml-auto cursor-pointer text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)] transition-colors duration-200 hover:text-[var(--accent)]"
              >
                Brief →
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
