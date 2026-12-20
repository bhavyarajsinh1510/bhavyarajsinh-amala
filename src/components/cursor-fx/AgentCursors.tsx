"use client";

import { useEffect, useRef } from "react";
import {
  AGENTS,
  ARROW_PATH,
  FX_BUILD_EVENT,
  onFxReady,
  pickActivity,
  prefersReducedMotion,
  type BuildDetail,
} from "./agents";

/*
 * The named "AI teammate" cursors. They idle in the page margins, and whenever
 * a FigmaCanvasReveal block starts building they fly over (with comet trails),
 * hop around inside the wireframe with an activity label, then drift back out.
 * Positions are kept in document space so idle cursors lag behind the scroll.
 */

interface Job {
  el: HTMLElement;
  until: number;
  nextLabelAt: number;
}

interface Agent {
  name: string;
  node: HTMLDivElement;
  ghosts: HTMLDivElement[];
  em: HTMLElement;
  x: number;
  y: number;
  hist: { x: number; y: number }[];
  side: number;
  homeX: number;
  homeY: number;
  homeUntil: number;
  phase: number;
  job: Job | null;
  activity: string;
  fromX: number;
  fromY: number;
  fx: number;
  fy: number;
  t0: number;
  dur: number;
  bend: number;
}

const GHOST_STEPS = [3, 7, 12];
const GHOST_ALPHA = [0.5, 0.3, 0.14];

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function AgentCursors() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || prefersReducedMotion()) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    const roster = AGENTS.slice(0, vw < 768 ? 4 : AGENTS.length);
    const svg = `<svg width="18" height="20" viewBox="0 0 20 22"><path d="${ARROW_PATH}"/></svg>`;

    const pickHome = (a: Agent, now: number) => {
      // rest in the outer page margins so idle labels stay off the copy
      const gutter = Math.max(0, (vw - 1320) / 2);
      a.homeX =
        a.side === 0
          ? rand(6, Math.max(14, gutter - 70))
          : vw - rand(78, Math.max(90, gutter));
      a.homeY = vh * rand(0.16, 0.86);
      a.homeUntil = now + rand(4500, 9000);
    };

    const agents: Agent[] = roster.map((def, i) => {
      const ghosts = GHOST_STEPS.map(() => {
        const g = document.createElement("div");
        g.className = "fx-ghost";
        g.style.setProperty("--c", def.color);
        g.style.opacity = "0";
        g.innerHTML = svg;
        layer.appendChild(g);
        return g;
      });
      const node = document.createElement("div");
      node.className = "fx-agent";
      node.style.setProperty("--c", def.color);
      node.innerHTML = `${svg}<span class="fx-spark">✦</span><span class="fx-tag"><b></b><em></em></span>`;
      node.querySelector("b")!.textContent = def.name;
      layer.appendChild(node);

      const a: Agent = {
        name: def.name,
        node,
        ghosts,
        em: node.querySelector("em")!,
        x: vw + 60 + i * 30,
        y: 0,
        hist: [],
        side: i % 2,
        homeX: 0,
        homeY: 0,
        homeUntil: 0,
        phase: i * 1.7,
        job: null,
        activity: "",
        fromX: 0,
        fromY: 0,
        fx: 0.5,
        fy: 0.5,
        t0: 0,
        dur: 1,
        bend: 0,
      };
      pickHome(a, performance.now());
      a.x = a.side === 0 ? -80 - i * 20 : vw + 60 + i * 20;
      a.y = window.scrollY + a.homeY + rand(-120, 120);
      return a;
    });

    const setActivity = (a: Agent, text: string) => {
      if (a.activity === text) return;
      a.activity = text;
      a.em.textContent = text;
      a.node.classList.toggle("is-working", !!text);
    };

    /* Start a hop toward a new spot inside the job's element */
    const hop = (a: Agent, startAt: number, travel: boolean) => {
      a.fromX = a.x;
      a.fromY = a.y;
      a.fx = rand(0.08, 0.88);
      a.fy = rand(0.14, 0.84);
      a.t0 = startAt;
      a.dur = travel ? rand(520, 780) : rand(280, 560);
      a.bend = rand(0.08, 0.28) * (Math.random() < 0.5 ? -1 : 1);
    };

    const startJob = (a: Agent, d: BuildDetail, action: string, now: number) => {
      a.job = { el: d.el, until: now + d.duration, nextLabelAt: now + rand(650, 1000) };
      setActivity(a, action);
      hop(a, now, true);
    };

    const onBuild = (e: Event) => {
      const d = (e as CustomEvent<BuildDetail>).detail;
      if (!d?.el) return;
      const now = performance.now();
      const r = d.el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2 + window.scrollY;
      const free = agents
        .filter((a) => !a.job)
        .sort(
          (p, q) =>
            Math.hypot(p.x - cx, p.y - cy) - Math.hypot(q.x - cx, q.y - cy)
        );
      if (!free.length) return;
      const lead = free.find((a) => a.name === d.name) ?? free[0];
      startJob(lead, d, d.action || pickActivity(), now);
      // bigger blocks get a second teammate
      if (r.width * r.height > 50000) {
        const helper = free.find((a) => a !== lead);
        if (helper) startJob(helper, d, pickActivity(d.action), now + 90);
      }
    };

    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      const sy = window.scrollY;

      for (const a of agents) {
        const job = a.job;
        if (job) {
          const r = job.el.getBoundingClientRect();
          if (
            now > job.until ||
            !job.el.isConnected ||
            r.bottom < -120 ||
            r.top > vh + 120
          ) {
            a.job = null;
            setActivity(a, "");
            pickHome(a, now);
          } else if (now >= a.t0) {
            const tx = r.left + r.width * a.fx;
            const ty = r.top + sy + r.height * a.fy;
            const p = Math.min(1, (now - a.t0) / a.dur);
            const e = easeInOut(p);
            const dx = tx - a.fromX;
            const dy = ty - a.fromY;
            const cx = (a.fromX + tx) / 2 - dy * a.bend;
            const cy = (a.fromY + ty) / 2 + dx * a.bend;
            const u = 1 - e;
            a.x = u * u * a.fromX + 2 * u * e * cx + e * e * tx;
            a.y = u * u * a.fromY + 2 * u * e * cy + e * e * ty;
            if (p >= 1) {
              a.x = tx;
              a.y = ty;
              hop(a, now + rand(70, 240), false);
            }
            if (now > job.nextLabelAt) {
              setActivity(a, pickActivity(a.activity));
              job.nextLabelAt = now + rand(800, 1300);
            }
          }
        }

        if (!a.job) {
          if (now > a.homeUntil) pickHome(a, now);
          const tx = a.homeX + Math.sin(now * 0.0007 + a.phase) * 16;
          const ty = sy + a.homeY + Math.cos(now * 0.0006 + a.phase * 1.3) * 14;
          const k = 1 - Math.exp(-dt / 420);
          a.x += (tx - a.x) * k;
          a.y += (ty - a.y) * k;
        }

        // render cursor + comet ghosts (in viewport space)
        const vx = a.x;
        const vy = a.y - sy;
        a.node.style.transform = `translate3d(${vx.toFixed(1)}px,${vy.toFixed(1)}px,0)`;
        a.hist.unshift({ x: vx, y: vy });
        if (a.hist.length > 14) a.hist.pop();
        for (let g = 0; g < a.ghosts.length; g++) {
          const hpt = a.hist[Math.min(GHOST_STEPS[g], a.hist.length - 1)];
          const dist = Math.hypot(hpt.x - vx, hpt.y - vy);
          const op = dist < 4 ? 0 : Math.min(1, dist / 45) * GHOST_ALPHA[g];
          a.ghosts[g].style.transform = `translate3d(${hpt.x.toFixed(1)}px,${hpt.y.toFixed(1)}px,0)`;
          a.ghosts[g].style.opacity = op.toFixed(2);
        }
      }

      raf = requestAnimationFrame(frame);
    };

    const onResize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      const now = performance.now();
      agents.forEach((a) => !a.job && pickHome(a, now));
    };

    window.addEventListener(FX_BUILD_EVENT, onBuild);
    window.addEventListener("resize", onResize);
    // fly in once the preloader has handed over
    const stopWaiting = onFxReady(() => {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    });

    return () => {
      stopWaiting();
      cancelAnimationFrame(raf);
      window.removeEventListener(FX_BUILD_EVENT, onBuild);
      window.removeEventListener("resize", onResize);
      layer.innerHTML = "";
    };
  }, []);

  return <div ref={layerRef} aria-hidden="true" className="fx-layer" />;
}
