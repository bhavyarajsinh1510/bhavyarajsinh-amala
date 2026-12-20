"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, SWARM_PALETTE } from "./agents";

/*
 * A swarm of glowing cursors with comet trails, drawn on a canvas.
 *  - "orbit":  cursors fly in from every edge and orbit the centre on a tilted
 *              ring, then burst outward (the intro preloader).
 *  - "sphere": cursors fly in when scrolled into view and gather into a
 *              slowly rotating 3D ball (the contact section).
 */

type Mode = "orbit" | "sphere";

interface SwarmCanvasProps {
  mode: Mode;
  count?: number;
  radius?: number;
  /** orbit mode: seconds after start when the swarm bursts outward */
  burstAt?: number;
  className?: string;
}

interface Particle {
  color: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  heading: number;
  trail: { x: number; y: number }[];
  angle: number;
  ring: number;
  speed: number;
  sx: number;
  sy: number;
  sz: number;
  phase: number;
  delay: number;
  depth: number;
}

// Arrow drawn with its tip at the origin; tip direction is up-left.
const ARROW_D = "M0 0 L0 16.5 L4.6 12.3 L7.7 19 L10.6 17.7 L7.6 11.1 L13.8 10.8 Z";
const ARROW_TIP_ANGLE = Math.atan2(-10, -5);

export function SwarmCanvas({
  mode,
  count = 40,
  radius = 110,
  burstAt = 1.9,
  className = "",
}: SwarmCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || prefersReducedMotion()) return;
    const ARROW = new Path2D(ARROW_D);

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0;
    let h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const golden = Math.PI * (3 - Math.sqrt(5));
    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const from = Math.random() * Math.PI * 2;
      const far = Math.max(w, h) * (mode === "orbit" ? 0.62 : 0.75) + Math.random() * 120;
      const yy = 1 - (i / Math.max(1, count - 1)) * 2;
      const rr = Math.sqrt(1 - yy * yy);
      return {
        color: SWARM_PALETTE[i % SWARM_PALETTE.length],
        x: w / 2 + Math.cos(from) * far,
        y: h / 2 + Math.sin(from) * far,
        vx: 0,
        vy: 0,
        heading: from + Math.PI,
        trail: [],
        angle: Math.random() * Math.PI * 2,
        ring: radius * (0.6 + Math.random() * 0.65),
        speed: (0.7 + Math.random() * 0.6) * (Math.random() < 0.85 ? 1 : -1),
        sx: Math.cos(golden * i) * rr,
        sy: yy,
        sz: Math.sin(golden * i) * rr,
        phase: Math.random() * Math.PI * 2,
        delay: Math.random() * (mode === "orbit" ? 0.35 : 0.6),
        depth: 1,
      };
    });

    let start = 0;
    let last = 0;
    let raf = 0;
    let running = false;

    const frame = (now: number) => {
      if (!start) start = now;
      const t = (now - start) / 1000;
      const dt = Math.min(3, (now - (last || now)) / 16.67) || 1;
      last = now;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        let tx: number;
        let ty: number;
        if (t < p.delay) {
          tx = p.x;
          ty = p.y;
        } else if (mode === "orbit") {
          const ang = p.angle + t * p.speed * 1.7;
          const settle = 1 + Math.max(0, 1.1 - t) * 0.5;
          const burst = t > burstAt ? 1 + Math.pow(t - burstAt, 2) * 14 : 1;
          const r = p.ring * settle * burst;
          tx = cx + Math.cos(ang) * r;
          ty = cy + Math.sin(ang) * r * 0.42;
          p.depth = (Math.sin(ang) + 1) / 2;
        } else {
          const rotY = t * 0.45 + p.phase * 0.02;
          const tilt = 0.38;
          const x1 = p.sx * Math.cos(rotY) - p.sz * Math.sin(rotY);
          const z1 = p.sx * Math.sin(rotY) + p.sz * Math.cos(rotY);
          const y2 = p.sy * Math.cos(tilt) - z1 * Math.sin(tilt);
          const z2 = p.sy * Math.sin(tilt) + z1 * Math.cos(tilt);
          const persp = 1 / (1.35 - z2 * 0.35);
          const jitter = Math.sin(t * 2.3 + p.phase) * 3;
          tx = cx + x1 * radius * persp + jitter;
          ty = cy + y2 * radius * persp + Math.cos(t * 2 + p.phase) * 3;
          p.depth = (z2 + 1) / 2;
        }

        // spring toward the target: gives the swirling fly-in
        const k = (mode === "orbit" ? 0.055 : 0.045) * dt;
        const damp = Math.pow(0.84, dt);
        p.vx = (p.vx + (tx - p.x) * k) * damp;
        p.vy = (p.vy + (ty - p.y) * k) * damp;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const speed = Math.hypot(p.vx, p.vy);
        if (speed > 0.25) {
          const want = Math.atan2(p.vy, p.vx);
          let diff = want - p.heading;
          diff = Math.atan2(Math.sin(diff), Math.cos(diff));
          p.heading += diff * Math.min(1, 0.25 * dt);
        }

        p.trail.unshift({ x: p.x, y: p.y });
        if (p.trail.length > 12) p.trail.pop();
      }

      particles.sort((a, b) => a.depth - b.depth);

      for (const p of particles) {
        const alpha = 0.35 + 0.65 * p.depth;
        const scale = 0.7 + 0.45 * p.depth;

        // comet trail
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (let i = 1; i < p.trail.length; i++) {
          const a = p.trail[i - 1];
          const b = p.trail[i];
          ctx.globalAlpha = alpha * 0.55 * (1 - i / p.trail.length);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 3.2 * scale * (1 - i / p.trail.length);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        // arrow, tip leading the motion
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = alpha;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.heading - ARROW_TIP_ANGLE);
        ctx.scale(scale * 0.8, scale * 0.8);
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 12;
        ctx.fillStyle = p.color;
        ctx.fill(ARROW);
        ctx.shadowBlur = 0;
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = "rgba(255,255,255,0.85)";
        ctx.stroke(ARROW);
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      if (running) raf = requestAnimationFrame(frame);
    };

    const play = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    let io: IntersectionObserver | null = null;
    if (mode === "sphere") {
      // gather when scrolled into view, pause while off-screen
      io = new IntersectionObserver(
        ([entry]) => (entry.isIntersecting ? play() : pause()),
        { threshold: 0.2 }
      );
      io.observe(canvas);
    } else {
      play();
    }

    return () => {
      pause();
      io?.disconnect();
      ro.disconnect();
    };
  }, [mode, count, radius, burstAt]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
