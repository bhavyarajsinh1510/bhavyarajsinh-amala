"use client";

import { motion } from "framer-motion";
import { RECOGNITIONS } from "@/data/portfolio";
import { FigmaCanvasReveal } from "@/components/FigmaCanvasReveal";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.12 } as const;

export function HonorsSection() {
  return (
    <>
      {/* 03 — TRACK RECORD (Matching Fast Hands / Real Results split layout) */}
      <section
        id="honors"
        className="mx-auto max-w-[1320px] border-t border-white/[0.08] px-5 py-24 sm:px-10 sm:py-32"
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left: Oversized Impact Headline & Highlight Metric */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5"
          >
            <FigmaCanvasReveal
              frameLabel="03 · Honors"
              dims="440 × 150"
              cursorName="Vikram"
              cursorAction="polishing"
              cursorColor="#A855F7"
            >
              <p className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.18em] text-[#FF2E1F]">
                03 — TRACK RECORD
              </p>
              <h2 className="font-display-impact italic text-[clamp(2.8rem,5.8vw,4.8rem)] leading-[0.88] text-[#F5F3F0]">
                HIGH IMPACT.
                <span className="block text-[#FF2E1F]">GLOBAL REACH.</span>
              </h2>
            </FigmaCanvasReveal>

            <div className="mt-8 rounded-[12px] border border-white/10 bg-[#121010] p-6">
              <div className="flex items-baseline gap-2">
                <span className="font-display-impact italic text-[clamp(3.6rem,7vw,5.4rem)] leading-none text-[#FF2E1F]">
                  $750
                </span>
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#9C9691]">
                  Merit Scholarship
                </span>
              </div>
              <p className="mt-3 text-[13.5px] leading-[1.6] text-[#9C9691]">
                Lumiere Education International Excellence Award, alongside
                diplomatic speaking at the Indian Embassy in Brasília and
                international essay honors.
              </p>
            </div>
          </motion.div>

          {/* Right: Stacked Ledger of all 6 Real Honors */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
            {RECOGNITIONS.map((item, idx) => {
              const colors = ["#22C55E", "#FACC15", "#38BDF8", "#A855F7", "#FB923C", "#FF2E1F"];
              const cursors = ["Rohan", "Ananya", "Priya", "Vikram", "Kabir", "Arjun"];
              return (
                <FigmaCanvasReveal
                  key={item.id}
                  frameLabel={`Honor 0${idx + 1}`}
                  dims="680 × 76"
                  cursorName={cursors[idx % cursors.length]}
                  cursorAction="reviewing"
                  cursorColor={colors[idx % colors.length]}
                  delay={idx * 0.06}
                >
                  <div className="group flex flex-col justify-between gap-2 px-2 py-5 transition-colors duration-250 hover:bg-[#131010] sm:flex-row sm:items-center sm:px-4">
                    <div>
                      <h3 className="text-[17px] font-medium text-[#F5F3F0] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                        {item.title}
                      </h3>
                      <p className="font-mono-meta mt-1 text-[10.5px] uppercase tracking-[0.12em] text-[#7D7772]">
                        <span className="text-[#FF2E1F]">{item.category}</span>{" "}
                        · {item.organization}
                      </p>
                    </div>

                    <span className="font-mono-meta text-[11px] text-[#66605C] transition-colors group-hover:text-[#F5F3F0]">
                      0{idx + 1}
                    </span>
                  </div>
                </FigmaCanvasReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Manifesto Section: "LESS TALK. MORE DEPLOYS." + Glowing Crimson Rule Card */}
      <section className="mx-auto max-w-[1320px] border-t border-white/[0.08] px-5 py-24 sm:px-10 sm:py-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-7"
          >
            <FigmaCanvasReveal
              frameLabel="Manifesto"
              dims="520 × 210"
              cursorName="Rohan"
              cursorAction="adding frame"
              cursorColor="#22C55E"
            >
              <h2 className="font-display-impact italic text-[clamp(3.2rem,7.2vw,6.2rem)] leading-[0.88] text-[#F5F3F0]">
                LESS TALK.
                <span className="block text-[#FF2E1F]">MORE</span>
                <span className="block text-[#FF2E1F]">DEPLOYS.</span>
              </h2>
            </FigmaCanvasReveal>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-[14px] bg-[#FF2E1F] p-7 text-[#080707] shadow-[0_24px_80px_rgba(255,46,31,0.35)] sm:p-9">
              <div className="font-mono-meta mb-4 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#080707]/75">
                RULE #1
              </div>
              <p className="font-display-impact italic text-[clamp(1.85rem,3vw,2.6rem)] leading-[0.96] text-[#080707]">
                IF IT ISN&apos;T IN PRODUCTION, IT&apos;S JUST A RUMOUR.
              </p>
              <div className="font-mono-meta mt-6 border-t border-[#080707]/20 pt-4 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#080707]/80">
                BHAVYARAJSINH&apos;S DESK NOTE
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
