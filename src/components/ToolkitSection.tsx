"use client";

import { motion } from "framer-motion";
import { TICKER_ITEMS, TOOLKIT_CARDS } from "@/data/portfolio";
import { FigmaCanvasReveal } from "@/components/FigmaCanvasReveal";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.12 } as const;

export function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="border-t border-white/[0.08] bg-[#080707] pt-24 sm:pt-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <FigmaCanvasReveal
              frameLabel="04 · Toolkit"
              dims="420 × 140"
              cursorName="Priya"
              cursorAction="styling"
              cursorColor="#38BDF8"
            >
              <p className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.18em] text-[#FF2E1F]">
                04 — CAPABILITIES
              </p>
              <h2 className="font-display-impact italic text-[clamp(2.8rem,6.4vw,5.4rem)] leading-[0.88] text-[#F5F3F0]">
                THE <span className="block text-[#FF2E1F]">TOOLKIT.</span>
              </h2>
            </FigmaCanvasReveal>
          </div>

          <p className="max-w-[38ch] text-[14px] leading-[1.6] text-[#9C9691] lg:text-right">
            Full-stack by trade, product builder by temperament. Here&apos;s
            where I spend my hours.
          </p>
        </motion.div>

        {/* 3x2 Capability Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TOOLKIT_CARDS.map((card, idx) => {
            const colors = ["#22C55E", "#FACC15", "#38BDF8", "#A855F7", "#FB923C", "#FF2E1F"];
            const cursors = ["Rohan", "Ananya", "Priya", "Vikram", "Kabir", "Arjun"];
            return (
              <FigmaCanvasReveal
                key={card.index}
                frameLabel={`Skill ${card.index}`}
                dims="412 × 184"
                cursorName={cursors[idx % cursors.length]}
                cursorAction="tweaking"
                cursorColor={colors[idx % colors.length]}
                delay={(idx % 3) * 0.08}
              >
                <div className="flex h-full flex-col justify-between rounded-[12px] border border-white/10 bg-[#110F0F] p-6 transition-colors duration-250 hover:border-[#FF2E1F]/40">
                  <div>
                    <div className="font-mono-meta mb-4 text-[11px] font-semibold text-[#FF2E1F]">
                      /{card.index}
                    </div>
                    <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#F5F3F0]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#9C9691]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-meta text-[10.5px] text-[#D4D0CA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </FigmaCanvasReveal>
            );
          })}
        </div>
      </div>

      {/* Bottom Ticker */}
      <div className="ticker-wrap mt-20 overflow-hidden border-y border-[#FF2E1F]/35 bg-[#0D0A0A] py-3">
        <div className="animate-ticker items-center gap-8 pr-8">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (item, idx) => (
              <span
                key={`bot-${item}-${idx}`}
                className="inline-flex shrink-0 items-center gap-8"
              >
                <span className="font-display-impact italic text-[20px] tracking-[0.02em] text-[#F5F3F0] sm:text-[24px]">
                  {item}
                </span>
                <span className="text-[12px] text-[#FF2E1F]" aria-hidden="true">
                  ◆
                </span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
