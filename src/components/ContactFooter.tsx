"use client";

import { SITE_CONFIG } from "@/data/portfolio";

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
  return (
    <footer
      id="contact"
      className="mx-auto max-w-[1120px] border-t border-[var(--border)] px-5 pb-14 pt-20 sm:px-10 sm:pt-28"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="font-mono-meta mb-2.5 text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Contact
          </p>
          <h2 className="font-editorial text-[clamp(2.5rem,5.4vw,4rem)] leading-[1.02] tracking-[-0.02em] text-[var(--ink)]">
            Correspondence.
          </h2>
          <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.65] text-[var(--ink-muted)]">
            Open to conversations on startups, software engineering, writing,
            and speaking invitations.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-[14px] font-medium">
        <button
          type="button"
          onClick={onCopyEmail}
          className="editorial-link cursor-pointer text-[var(--ink)]"
        >
          <span>
            {copied ? `Copied ${SITE_CONFIG.email}` : SITE_CONFIG.email}
          </span>
          <span className="arrow" aria-hidden="true">
            {copied ? "✓" : "↗"}
          </span>
        </button>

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

        {SITE_CONFIG.linkedinUrl ? (
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-[var(--ink)]"
          >
            <span>LinkedIn</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ) : (
          <span className="font-mono-meta text-[12px] text-[var(--ink-muted)]">
            LinkedIn (set in portfolio.ts)
          </span>
        )}

        {SITE_CONFIG.xUrl ? (
          <a
            href={SITE_CONFIG.xUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-[var(--ink)]"
          >
            <span>X / Twitter</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ) : (
          <span className="font-mono-meta text-[12px] text-[var(--ink-muted)]">
            X / Twitter (set in portfolio.ts)
          </span>
        )}
      </div>

      <div className="font-mono-meta mt-16 flex flex-col justify-between gap-2 border-t border-[var(--border)] pt-6 text-[12px] text-[var(--ink-muted)] sm:flex-row sm:items-center">
        <span>{SITE_CONFIG.fullName} · 2026</span>
        <button
          type="button"
          onClick={onOpenCommand}
          className="w-fit cursor-pointer transition-colors duration-200 hover:text-[var(--accent)]"
        >
          Press ⌘K for quick navigation
        </button>
      </div>
    </footer>
  );
}
