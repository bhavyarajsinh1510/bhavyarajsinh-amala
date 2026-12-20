"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";

interface HeroSectionProps {
  copied: boolean;
  onCopyEmail: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ copied, onCopyEmail }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="mx-auto max-w-[1120px] px-5 pb-16 pt-12 sm:px-10 sm:pb-24 sm:pt-20"
    >
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="font-mono-meta mb-7 flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        <span>{SITE_CONFIG.eyebrow}</span>
      </motion.div>

      {/* Asymmetric Top Split: Oversized Instrument Serif Headline + Crisp Portrait */}
      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-8">
          <h1 className="font-editorial text-[clamp(2.75rem,6.1vw,5.4rem)] leading-[0.98] tracking-[-0.02em] text-[var(--ink)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block will-change-transform"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.65, delay: 0.04, ease: EASE }}
              >
                Building software for
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block will-change-transform"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.65, delay: 0.11, ease: EASE }}
              >
                <em className="italic text-[var(--accent)]">real-world</em>{" "}
                systems,
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block will-change-transform"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
              >
                and <em className="italic">writing</em> across borders.
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Crisp 1px-bordered archival portrait */}
        <motion.div
          initial={{ clipPath: "inset(100% 0% 0% 0%)", opacity: 0.85 }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
          className="w-full max-w-[230px] md:col-span-4 md:ml-auto md:max-w-[260px]"
        >
          <div className="overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--surface)]">
            <div className="relative aspect-[975/1024] w-full">
              <Image
                src="/images/bhavyarajsinh-portrait.jpg"
                alt="Bhavyarajsinh Amala"
                fill
                priority
                sizes="(max-width: 768px) 230px, 260px"
                className="object-cover object-top"
              />
            </div>
          </div>
          <div className="font-mono-meta mt-2.5 flex items-center justify-between text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
            <span>{SITE_CONFIG.fullName}</span>
            <span className="text-[var(--accent)]">India</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Split: Concise 2-Sentence Bio Left + Direct Action Links Right */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.28, ease: EASE }}
        className="mt-12 grid grid-cols-1 items-end gap-8 md:mt-14 md:grid-cols-12"
      >
        <p className="max-w-[58ch] text-[15.5px] leading-[1.68] text-[var(--ink-muted)] sm:text-[16.5px] md:col-span-7">
          I&apos;m {SITE_CONFIG.fullName}, Co-Founder of{" "}
          <a
            href="https://workivo.in"
            target="_blank"
            rel="noreferrer"
            className="editorial-link font-medium text-[var(--ink)]"
          >
            Workivo
          </a>
          , shipping AI systems and civic infrastructure from India. Alongside
          engineering, my essays and speeches have been recognized at the Indian
          Embassy in Brasília, the Queen&apos;s Commonwealth Essay Competition,
          and Lumiere Education.
        </p>

        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[14px] font-medium md:col-span-5 md:justify-end">
          <a
            href="https://workivo.in"
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-[var(--ink)]"
          >
            <span>Workivo</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-[var(--ink)]"
          >
            <span>GitHub</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            className="editorial-link cursor-pointer text-[var(--ink)]"
          >
            <span>{copied ? "Email copied" : "Email"}</span>
            <span className="arrow" aria-hidden="true">
              {copied ? "✓" : "↗"}
            </span>
          </button>
        </div>
      </motion.div>

      {/* Full-width 1px hairline draw */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.75, delay: 0.35, ease: EASE }}
        className="mt-14 h-px w-full origin-left bg-[var(--border)] sm:mt-16"
      />
    </section>
  );
}
