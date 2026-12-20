"use client";

import { motion } from "framer-motion";
import { RECOGNITIONS } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.15, margin: "-60px" } as const;

export function HonorsSection() {
  return (
    <section
      id="honors"
      className="mx-auto max-w-[1120px] border-t border-[var(--border)] px-5 py-20 sm:px-10 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.6, ease: EASE }}
        className="mb-12"
      >
        <p className="font-mono-meta mb-2.5 text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Honors &amp; Diplomacy
        </p>
        <h2 className="font-editorial text-[clamp(2.3rem,4.8vw,3.6rem)] leading-[1.02] tracking-[-0.02em] text-[var(--ink)]">
          Writing, scholarship &amp;{" "}
          <em className="italic text-[var(--accent)]">recognition</em>.
        </h2>
      </motion.div>

      <div className="border-t border-[var(--border)]">
        {RECOGNITIONS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.5, delay: idx * 0.04, ease: EASE }}
            className="group relative"
          >
            <div className="grid grid-cols-1 gap-1.5 px-2 py-5 transition-colors duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[var(--row-hover)] sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:px-4">
              <div className="font-mono-meta text-[11.5px] uppercase tracking-[0.12em] text-[var(--accent)] sm:col-span-3">
                {item.category}
              </div>

              <div className="text-[16px] font-medium tracking-[-0.01em] text-[var(--ink)] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 sm:col-span-5">
                {item.title}
              </div>

              <div className="text-[14.5px] text-[var(--ink-muted)] sm:col-span-4 sm:text-right">
                {item.organization}
              </div>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.55, delay: idx * 0.03, ease: EASE }}
              className="h-px w-full origin-left bg-[var(--border)]"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
