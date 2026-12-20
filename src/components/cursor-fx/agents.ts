/* Shared pieces for the "AI team building the page" cursor effect. */

declare global {
  interface Window {
    __fxReady?: boolean;
  }
}

/** Fired by FigmaCanvasReveal when a block starts building; AgentCursors sends cursors to it. */
export const FX_BUILD_EVENT = "fx:build";
/** Fired once the preloader hands over to the page. */
export const FX_READY_EVENT = "fx:ready";

export interface BuildDetail {
  el: HTMLElement;
  name?: string;
  action?: string;
  /** How long cursors should keep working on the block, in ms. */
  duration: number;
}

export const AGENTS = [
  { name: "Meera", color: "#FB923C" },
  { name: "Rohan", color: "#22C55E" },
  { name: "Priya", color: "#38BDF8" },
  { name: "Isha", color: "#F472B6" },
  { name: "Ananya", color: "#FACC15" },
  { name: "Vikram", color: "#A855F7" },
  { name: "Arjun", color: "#FF5A4E" },
  { name: "Kabir", color: "#60A5FA" },
  { name: "Zoya", color: "#A3E635" },
  { name: "Dev", color: "#2DD4BF" },
] as const;

export const ACTIVITIES = [
  "placing",
  "wireframing",
  "editing content",
  "styling",
  "spacing",
  "polishing",
  "aligning",
  "typing",
  "reviewing",
  "fixing ui",
  "sizing",
  "layering",
];

export const SWARM_PALETTE = [
  "#FF2E1F",
  "#FACC15",
  "#38BDF8",
  "#22C55E",
  "#A855F7",
  "#FB923C",
  "#F472B6",
  "#60A5FA",
  "#A3E635",
  "#2DD4BF",
];

/** Mouse-pointer arrow, tip at (3, 2). */
export const ARROW_PATH =
  "M3 2 L3 18.5 L7.6 14.3 L10.7 21 L13.6 19.7 L10.6 13.1 L16.8 12.8 Z";

export function pickActivity(not?: string) {
  let a = ACTIVITIES[Math.floor(Math.random() * ACTIVITIES.length)];
  if (a === not) a = ACTIVITIES[(ACTIVITIES.indexOf(a) + 1) % ACTIVITIES.length];
  return a;
}

export function markFxReady() {
  if (typeof window === "undefined" || window.__fxReady) return;
  window.__fxReady = true;
  window.dispatchEvent(new Event(FX_READY_EVENT));
}

/** Runs cb once the preloader is done (immediately if it already is). Returns a cleanup. */
export function onFxReady(cb: () => void) {
  if (window.__fxReady) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener(FX_READY_EVENT, handler, { once: true });
  return () => window.removeEventListener(FX_READY_EVENT, handler);
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
