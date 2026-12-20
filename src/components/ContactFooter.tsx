"use client";

import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";
import { useLenisScroll } from "@/components/SmoothScroll";
import { FigmaCanvasReveal } from "@/components/FigmaCanvasReveal";

const PALETTE = [
  "#FF2E1F",
  "#FACC15",
  "#38BDF8",
  "#22C55E",
  "#A855F7",
  "#FB923C",
  "#F43F5E",
  "#60A5FA",
];

// Concentric rotating ring of 22 cursors matching end_08.png & end_12.png
const RING_CURSORS = [
  ...Array.from({ length: 14 }).map((_, i) => {
    const angle = (i / 14) * Math.PI * 2;
    return {
      x: Math.cos(angle) * 86,
      y: Math.sin(angle) * 86,
      deg: (i / 14) * 360 + 135,
      color: PALETTE[i % PALETTE.length],
    };
  }),
  ...Array.from({ length: 8 }).map((_, i) => {
    const angle = (i / 8) * Math.PI * 2 + 0.35;
    return {
      x: Math.cos(angle) * 48,
      y: Math.sin(angle) * 48,
      deg: (i / 8) * 360 + 155,
      color: PALETTE[(i + 3) % PALETTE.length],
    };
  }),
];

interface ContactFooterProps {
  copied: boolean;
  onCopyEmail: () => void;
  onOpenCommand: () => void;
}

export function ContactFooter({
  copied,
  onCopyEmail,
  onOpenCommand,
}: ContactFooterProps) {
  const { scrollTo } = useLenisScroll();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#080707] px-5 pt-24 sm:px-10 sm:pt-32"
    >
      {/* Warm crimson corner radial glow behind cursor ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-[8%] h-80 w-80 rounded-full bg-[#FF2E1F]/16 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left Column: Heading + Wireframe Built Contact Card */}
          <div className="lg:col-span-7">
            <FigmaCanvasReveal
              frameLabel="05 · Contact"
              dims="520 × 168"
              cursorName="Rohan"
              cursorAction="finishing"
              cursorColor="#22C55E"
            >
              <p className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.18em] text-[#FF2E1F]">
                05 — CONTACT
              </p>
              <h2 className="font-display-impact italic text-[clamp(3rem,6.8vw,5.8rem)] leading-[0.88] text-[#F5F3F0]">
                LET&apos;S BUILD
                <span className="block text-[#FF2E1F]">SOMETHING</span>
                <span className="block text-[#FF2E1F]">REAL.</span>
              </h2>
            </FigmaCanvasReveal>

            <FigmaCanvasReveal
              frameLabel="Message"
              dims="540 × 126"
              cursorName="Arjun"
              cursorAction="shipping"
              cursorColor="#FACC15"
              delay={0.14}
              className="mt-8"
            >
              <p className="max-w-[48ch] text-[15px] leading-[1.65] text-[#9C9691]">
                Open to conversations on startups, software engineering,
                writing, and speaking invitations. I usually reply within a day.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 rounded-[10px] border border-white/10 bg-[#110F0F] p-2.5 sm:w-fit">
                <span className="px-2 font-mono-meta text-[12.5px] text-[#F5F3F0]">
                  {SITE_CONFIG.email}
                </span>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full bg-[#FF2E1F] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#FF4234]"
                >
                  <span>
                    {copied ? "Copied ✓" : "Copy email address"}
                  </span>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="arrow-link inline-flex h-9 items-center gap-2 rounded-[6px] border border-white/10 bg-[#110F0F] px-3.5 font-mono-meta text-[11.5px] text-[#E5E1DC] transition-colors hover:border-[#FF2E1F]/50"
                >
                  <span>GitHub · @bhavyarajsinh1510</span>
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
                <button
                  type="button"
                  onClick={onOpenCommand}
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-[6px] border border-white/10 bg-[#110F0F] px-3.5 font-mono-meta text-[11.5px] text-[#9C9691] transition-colors hover:border-white/30 hover:text-white"
                >
                  Command Palette · ⌘K
                </button>
              </div>
            </FigmaCanvasReveal>
          </div>

          {/* Right Column: Rotating 22-Cursor Concentric Ring matching end_08.png & end_12.png */}
          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
              className="relative flex h-64 w-64 items-center justify-center will-change-transform"
              aria-hidden="true"
            >
              {RING_CURSORS.map((c, idx) => (
                <div
                  key={idx}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    transform: `translate(${c.x}px, ${c.y}px) translate(-50%, -50%) rotate(${c.deg}deg)`,
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M2 2L14 7L8 9L6 14L2 2Z"
                      fill={c.color}
                      stroke="#080707"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              ))}
            </motion.div>

            <p className="font-mono-meta mt-4 text-center text-[10.5px] uppercase tracking-[0.2em] text-[#9C9691]">
              THE WHOLE TEAM IS ALREADY HERE
            </p>
          </div>
        </div>

        {/* Footer Nav Row */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/[0.08] py-6 font-mono-meta text-[11.5px] text-[#7D7772] sm:flex-row sm:items-center">
          <span>
            © 2026 {SITE_CONFIG.fullName} · India
          </span>

          <div className="flex flex-wrap items-center gap-5">
            {["home", "about", "work", "honors", "toolkit"].map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className="cursor-pointer uppercase tracking-[0.1em] transition-colors hover:text-[#F5F3F0]"
              >
                {id}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Edge Hollow Outlined Wordmark matching end_12.png */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden pt-2 text-center"
      >
        <div
          className="font-display-impact italic whitespace-nowrap text-[14.8vw] leading-[0.82] tracking-[-0.02em]"
          style={{
            color: "transparent",
            WebkitTextStroke: "1.5px rgba(245, 243, 240, 0.25)",
          }}
        >
          {SITE_CONFIG.firstName}
        </div>
      </div>
    </footer>
  );
}
