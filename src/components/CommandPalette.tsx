"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, SITE_CONFIG, type ProjectItem } from "@/data/portfolio";
import { useLenisScroll } from "@/components/SmoothScroll";

const EASE = [0.22, 1, 0.36, 1] as const;

interface CommandItem {
  id: string;
  group: "Sections" | "Projects" | "Actions";
  title: string;
  meta: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const { scrollTo, pauseScroll, resumeScroll } = useLenisScroll();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const sections: CommandItem[] = [
      {
        id: "sec-top",
        group: "Sections",
        title: "Top / Introduction",
        meta: "#top",
        run: () => scrollTo("top"),
      },
      {
        id: "sec-work",
        group: "Sections",
        title: "Selected Work",
        meta: "#work",
        run: () => scrollTo("work"),
      },
      {
        id: "sec-honors",
        group: "Sections",
        title: "Honors & Diplomacy",
        meta: "#honors",
        run: () => scrollTo("honors"),
      },
      {
        id: "sec-about",
        group: "Sections",
        title: "About / Perspective",
        meta: "#about",
        run: () => scrollTo("about"),
      },
      {
        id: "sec-contact",
        group: "Sections",
        title: "Correspondence",
        meta: "#contact",
        run: () => scrollTo("contact"),
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      title: `${p.index} ${p.name}`,
      meta: p.roleOrTag,
      run: () => {
        scrollTo("work");
        onSelectProject(p);
      },
    }));

    const actions: CommandItem[] = [
      {
        id: "act-email",
        group: "Actions",
        title: "Copy Email Address",
        meta: SITE_CONFIG.email,
        run: () => onCopyEmail(),
      },
      {
        id: "act-theme",
        group: "Actions",
        title: "Toggle Light / Dark Mode",
        meta: "Theme",
        run: () => {
          const isLight = document.documentElement.classList.toggle("light");
          try {
            localStorage.setItem("bhavya-theme", isLight ? "light" : "dark");
          } catch {}
        },
      },
      {
        id: "act-github",
        group: "Actions",
        title: "Open GitHub Profile",
        meta: "github.com/bhavyarajsinh1510",
        run: () =>
          window.open(SITE_CONFIG.githubUrl, "_blank", "noopener,noreferrer"),
      },
    ];

    return [...actions, ...sections, ...projectItems];
  }, [onCopyEmail, onSelectProject, scrollTo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.meta.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      pauseScroll();
      setQuery("");
      setIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      resumeScroll();
    }
    return () => {
      document.body.style.overflow = "";
      resumeScroll();
    };
  }, [open, pauseScroll, resumeScroll]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[index]) {
        e.preventDefault();
        filtered[index].run();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered, index, onClose, open]);

  useEffect(() => {
    setIndex(0);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-[85] flex items-start justify-center px-4 pt-[14vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55"
          />

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="relative z-10 w-full max-w-[540px] overflow-hidden rounded-[4px] border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a section, project, or command..."
                className="w-full bg-transparent text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <span className="font-mono-meta ml-3 text-[11px] uppercase text-[var(--ink-muted)]">
                ESC
              </span>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-1.5">
              {filtered.length === 0 ? (
                <div className="font-mono-meta py-8 text-center text-[12px] text-[var(--ink-muted)]">
                  No matches for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === index;
                  const showGroup =
                    idx === 0 || filtered[idx - 1].group !== item.group;
                  return (
                    <div key={item.id}>
                      {showGroup && (
                        <div className="font-mono-meta px-2.5 pb-1 pt-2.5 text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setIndex(idx)}
                        onClick={() => {
                          item.run();
                          onClose();
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-[3px] px-3 py-2 text-left transition-colors duration-150 ${
                          selected
                            ? "bg-[var(--ink)] text-[var(--bg)]"
                            : "text-[var(--ink)] hover:bg-[var(--surface)]"
                        }`}
                      >
                        <span className="text-[13.5px] font-medium">
                          {item.title}
                        </span>
                        <span
                          className={`font-mono-meta text-[11px] ${
                            selected
                              ? "text-[var(--bg)]/70"
                              : "text-[var(--ink-muted)]"
                          }`}
                        >
                          {item.meta}
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
