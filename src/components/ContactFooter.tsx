"use client";

import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";
import { useLenisScroll } from "@/components/SmoothScroll";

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
      className="relative overflow-hidden bg-[#080707] px-5 pb-12 pt-24 sm:px-10 sm:pt-32"
    >
      <div className="mx-auto max-w-[1320px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.18em] text-[#FF2E1F]">
              05 — CONTACT
            </p>
            <h2 className="font-display-impact italic text-[clamp(2.8rem,6.5vw,5.6rem)] leading-[0.88] text-[#F5F3F0]">
              LET&apos;S BUILD{" "}
              <span className="block text-[#FF2E1F]">TOGETHER.</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.65] text-[#9C9691]">
              Open to conversations on startups, software engineering, writing,
              and speaking invitations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#FF2E1F] px-6 text-[13px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FF4234]"
            >
              <span>
                {copied ? `Copied ${SITE_CONFIG.email} ✓` : SITE_CONFIG.email}
              </span>
            </button>

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="arrow-link inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-[#121010] px-6 text-[13px] font-medium text-[#F5F3F0] transition-colors hover:border-white/35"
            >
              <span>GitHub</span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </motion.div>

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 font-mono-meta text-[11.5px] text-[#7D7772] sm:flex-row sm:items-center">
          <span>
            © 2026 {SITE_CONFIG.fullName} · @{SITE_CONFIG.initials} · India
          </span>

          <div className="flex flex-wrap items-center gap-5">
            {["home", "about", "work", "honors"].map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className="cursor-pointer uppercase tracking-[0.1em] transition-colors hover:text-[#F5F3F0]"
              >
                {id}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenCommand}
              className="cursor-pointer rounded-[4px] border border-white/12 px-2.5 py-1 text-[10.5px] text-[#F5F3F0] transition-colors hover:border-[#FF2E1F]"
            >
              ⌘K
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
