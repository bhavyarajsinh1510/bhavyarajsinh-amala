"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.15, margin: "-60px" } as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1120px] border-t border-[var(--border)] px-5 py-20 sm:px-10 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.6, ease: EASE }}
        className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12"
      >
        <div className="md:col-span-4">
          <p className="font-mono-meta mb-2.5 text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            About
          </p>
          <h2 className="font-editorial text-[clamp(2.2rem,4.4vw,3.3rem)] leading-[1.04] tracking-[-0.02em] text-[var(--ink)]">
            Perspective.
          </h2>
          <p className="font-mono-meta mt-4 text-[11.5px] uppercase tracking-[0.1em] text-[var(--accent)]">
            India · Systems &amp; Letters
          </p>
        </div>

        <div className="space-y-6 text-[16px] leading-[1.7] text-[var(--ink-muted)] md:col-span-8">
          <p className="max-w-[62ch]">
            Most of my engineering work centers on practical friction in India:
            cooperative home services at{" "}
            <span className="text-[var(--ink)]">Workivo</span>, voice-first
            skill verification at{" "}
            <span className="text-[var(--ink)]">Evalipie</span>, barrier-free
            pedestrian routing at <span className="text-[var(--ink)]">Path</span>
            , real-time Indian language calling at{" "}
            <span className="text-[var(--ink)]">Flomera</span>, industrial
            microgrid control at{" "}
            <span className="text-[var(--ink)]">GridGuard</span>, and
            documentation verification at{" "}
            <span className="text-[var(--ink)]">Civora</span>.
          </p>

          <p className="max-w-[62ch]">
            Alongside building software, I spent years writing essays and
            speaking—earning a Silver Award in the Queen&apos;s Commonwealth
            Essay Competition, an International Gold Medal from Monomousumi, a
            Lumiere Education scholarship, and an invitation to address the
            Indian Embassy in Brasília. Clear prose and clear architecture ask
            the same discipline: strip away noise until the argument stands on
            its own.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
