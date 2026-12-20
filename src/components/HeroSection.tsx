"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PROJECTS, SITE_CONFIG, TICKER_ITEMS } from "@/data/portfolio";
import { useLenisScroll } from "@/components/SmoothScroll";

const EASE = [0.22, 1, 0.36, 1] as const;

interface HeroSectionProps {
  ready: boolean;
  copied: boolean;
  onCopyEmail: () => void;
}

export function HeroSection({
  ready,
  copied,
  onCopyEmail,
}: HeroSectionProps) {
  const { scrollTo } = useLenisScroll();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#080707] pt-20"
    >
      {/* Crimson radial spotlight behind centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[28%] h-[460px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2E1F]/22 blur-[120px]"
      />

      {/* Subtle Multiplayer Figma Collaborator Cursors (Desktop) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
        <motion.div
          animate={{ x: [0, 14, -6, 0], y: [0, -10, 8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[31%] top-[69%] flex items-center gap-1"
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M2 2L14 7L8 9L6 14L2 2Z" fill="#A855F7" stroke="#080707" strokeWidth="1" />
          </svg>
          <span className="rounded-[3px] bg-[#A855F7] px-1.5 py-0.5 font-mono-meta text-[9px] font-medium text-white">
            Vikram
          </span>
        </motion.div>

        <motion.div
          animate={{ x: [0, -12, 8, 0], y: [0, 10, -8, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[24%] top-[73%] flex items-center gap-1"
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M2 2L14 7L8 9L6 14L2 2Z" fill="#38BDF8" stroke="#080707" strokeWidth="1" />
          </svg>
          <span className="rounded-[3px] bg-[#38BDF8] px-1.5 py-0.5 font-mono-meta text-[9px] font-semibold text-[#080707]">
            Priya
          </span>
        </motion.div>
      </div>

      {/* Massive Backdrop Name Wordmark (replacing "PORTFOLIO" with Bhavyarajsinh's name!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[7.5%] z-0 flex select-none justify-center overflow-hidden px-2 sm:top-[9%]"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="font-display-impact whitespace-nowrap text-center text-[15.2vw] leading-[0.86] tracking-[-0.02em] sm:text-[13.8vw]"
          style={{
            background:
              "linear-gradient(180deg, #FF3B28 0%, #C41E12 58%, rgba(143,18,11,0.18) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          BHAVYARAJSINH
        </motion.div>
      </div>

      {/* Perspective 3D red grid floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-12 h-52 overflow-hidden opacity-70"
      >
        <div className="perspective-grid mx-auto h-72 w-[140%] -translate-x-[14%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080707] via-transparent to-[#080707]" />
      </div>

      {/* Main 3-Zone Hero Layout */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1320px] grid-cols-1 items-end gap-8 px-5 pb-6 pt-16 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-6 lg:pt-20">
        {/* Left Zone: Script Intro + Figma-Selected Name + Role Badge + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
          className="order-2 lg:order-1 lg:col-span-4"
        >
          <p className="font-script-hand mb-1 text-[24px] leading-none text-[#F5F3F0]/90">
            Hello, I&apos;m
          </p>

          {/* Figma selection bounding box around Name */}
          <div className="relative inline-block border border-[#3B82F6]/85 bg-[#080707]/60 px-3 py-2 backdrop-blur-[2px]">
            {/* 4 Corner handles */}
            <span className="absolute -left-1 -top-1 h-2 w-2 border border-[#3B82F6] bg-white" />
            <span className="absolute -right-1 -top-1 h-2 w-2 border border-[#3B82F6] bg-white" />
            <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#3B82F6] bg-white" />
            <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#3B82F6] bg-white" />

            <h1 className="font-display-impact italic text-[clamp(2.2rem,4.1vw,3.55rem)] leading-[0.9] text-[#F5F3F0]">
              BHAVYARAJSINH
              <span className="block">AMALA.</span>
            </h1>

            <span className="font-mono-meta absolute -bottom-5 right-0 rounded-[2px] bg-[#3B82F6] px-1.5 py-0.5 text-[9px] text-white">
              412 × 118
            </span>
          </div>

          <div className="mt-7 inline-block bg-[#FF2E1F] px-2.5 py-1 font-mono-meta text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white">
            {SITE_CONFIG.badgeRole}
          </div>

          <p className="mt-4 max-w-[38ch] text-[14px] leading-[1.6] text-[#B8B2AC]">
            Co-Founder of{" "}
            <a
              href="https://workivo.in"
              target="_blank"
              rel="noreferrer"
              className="text-white underline decoration-[#FF2E1F] underline-offset-4"
            >
              Workivo
            </a>
            , building AI systems and civic infrastructure from India — paired
            with international award-winning writing and diplomatic speaking.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo("work")}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#FF2E1F] px-5 text-[12.5px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FF4234]"
            >
              <span>Explore work</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#141212] px-5 text-[12.5px] font-medium text-[#F5F3F0] transition-colors duration-200 hover:border-white/35"
            >
              <span>{copied ? "Email copied ✓" : "Get in touch"}</span>
            </button>
          </div>
        </motion.div>

        {/* Center Zone: Centerpiece Founder Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={
            ready
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 24, scale: 0.97 }
          }
          transition={{ duration: 0.75, delay: 0.14, ease: EASE }}
          className="relative order-1 mx-auto mt-6 w-full max-w-[300px] sm:max-w-[340px] lg:order-2 lg:col-span-4 lg:mt-10 lg:max-w-[360px]"
        >
          <div className="relative aspect-[975/1024] w-full overflow-hidden rounded-t-[180px] border-x border-t border-[#FF2E1F]/35 bg-[#120D0D] shadow-[0_0_80px_rgba(255,46,31,0.22)]">
            <Image
              src="/images/bhavyarajsinh-portrait.jpg"
              alt="Bhavyarajsinh Amala — Co-Founder of Workivo, Builder, Writer & Speaker"
              fill
              priority
              sizes="(max-width: 1024px) 340px, 360px"
              className="select-none object-cover object-top contrast-[1.06] saturate-[0.92]"
            />
            {/* Red subtle rim tint + bottom fade into #080707 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,transparent_48%,rgba(8,7,7,0.55)_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080707] via-[#080707]/80 to-transparent"
            />
          </div>

          <div className="font-mono-meta mt-2 text-center text-[10px] uppercase tracking-[0.22em] text-[#7D7772]">
            SCROLL ↓
          </div>
        </motion.div>

        {/* Right Zone: Currently Card + 2 Stat Cards */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.65, delay: 0.2, ease: EASE }}
          className="order-3 space-y-3 lg:col-span-4"
        >
          <div className="rounded-[12px] border border-white/10 bg-[#121010]/90 p-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#7D7772]">
                CURRENTLY
              </span>
              <span className="rounded-[2px] bg-[#FACC15] px-1.5 py-0.5 font-mono-meta text-[9px] font-bold text-[#080707]">
                LIVE
              </span>
            </div>
            <h2 className="text-[16px] font-semibold leading-snug text-[#F5F3F0]">
              Building{" "}
              <span className="bg-[#FF2E1F]/20 px-1 text-[#FF4A3D]">
                Workivo
              </span>{" "}
              &amp; applied AI systems in India
            </h2>
            <p className="mt-2 text-[12.5px] leading-[1.55] text-[#9C9691]">
              Shipping cooperative marketplaces, voice-first verification,
              accessible routing, and developer tools.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[12px] border border-white/10 bg-[#121010]/90 p-4">
              <div className="font-display-impact text-[34px] leading-none text-[#F5F3F0]">
                0{PROJECTS.length}
              </div>
              <div className="font-mono-meta mt-2 text-[10px] uppercase tracking-[0.1em] text-[#9C9691]">
                Live systems shipped
              </div>
            </div>

            <div className="rounded-[12px] border border-white/10 bg-[#121010]/90 p-4">
              <div className="font-display-impact text-[34px] leading-none text-[#FF2E1F]">
                06
              </div>
              <div className="font-mono-meta mt-2 text-[10px] uppercase tracking-[0.1em] text-[#9C9691]">
                Int&apos;l &amp; Nat&apos;l honors
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Signature Bottom Ticker Ribbon */}
      <div className="ticker-wrap relative z-10 mt-4 overflow-hidden border-y border-[#FF2E1F]/35 bg-[#0D0A0A] py-3">
        <div className="animate-ticker items-center gap-8 pr-8">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (item, idx) => (
              <span
                key={`${item}-${idx}`}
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
