"use client";

import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";
import { FigmaCanvasReveal } from "@/components/FigmaCanvasReveal";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.15 } as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1320px] px-5 py-24 sm:px-10 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.6, ease: EASE }}
        className="grid grid-cols-1 gap-12 lg:grid-cols-12"
      >
        {/* Left: Label + Condensed Heading + Key Metadata */}
        <div className="lg:col-span-4">
          <FigmaCanvasReveal
            frameLabel="01 · About"
            dims="380 × 124"
            cursorName="Rohan"
            cursorAction="wireframing"
            cursorColor="#22C55E"
          >
            <p className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.18em] text-[#FF2E1F]">
              01 — ABOUT
            </p>
            <h2 className="font-display-impact text-[38px] leading-[0.95] text-[#F5F3F0] sm:text-[44px]">
              Background &amp;
              <span className="block text-[#9C9691]">Philosophy</span>
            </h2>
          </FigmaCanvasReveal>

          <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {[
              { k: "BASED IN", v: "India (IST)" },
              { k: "ROLE", v: "Co-Founder, Workivo" },
              { k: "ENGINEERING", v: "AI Systems & Civic Tech" },
              { k: "LETTERS", v: "Int'l Writer & Speaker" },
            ].map((row) => (
              <div
                key={row.k}
                className="flex items-center justify-between py-3 text-[12.5px]"
              >
                <span className="font-mono-meta text-[10.5px] uppercase tracking-[0.14em] text-[#66605C]">
                  {row.k}
                </span>
                <span className="font-medium text-[#E5E1DC]">{row.v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Large Editorial Statement with Red Highlighted Phrases */}
        <div className="lg:col-span-8 lg:pl-8">
          <p className="text-[clamp(1.35rem,2.4vw,2rem)] font-medium leading-[1.42] tracking-[-0.015em] text-[#E5E1DC]">
            I&apos;m {SITE_CONFIG.fullName} — Co-Founder of{" "}
            <span className="text-[#FF2E1F]">Workivo</span>, building software
            for everyday friction across India: cooperative home services,{" "}
            <span className="text-[#FF2E1F]">
              voice-first blue-collar verification
            </span>
            , barrier-free urban routing, and edge microgrids.
          </p>

          <p className="mt-6 max-w-[65ch] text-[16px] leading-[1.7] text-[#9C9691]">
            Alongside shipping products, I have spent years writing essays and
            speaking publicly—earning an invitation to address the{" "}
            <span className="text-[#F5F3F0]">Indian Embassy in Brasília</span>,
            a Silver Award in the{" "}
            <span className="text-[#F5F3F0]">
              Queen&apos;s Commonwealth Essay Competition
            </span>
            , an International Gold Medal from{" "}
            <span className="text-[#F5F3F0]">Monomousumi</span>, and a Lumiere
            Education scholarship. Clear architecture and clear prose demand the
            exact same discipline: remove noise until the system holds on its
            own.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
