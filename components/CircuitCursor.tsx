"use client";

import { useEffect, useRef } from "react";

/*
 * An EDA-style cursor: a crosshair with a live coordinate readout, trailed by a
 * Manhattan-routed net that snaps to a grid, drops vias at its bends and fades.
 * Over anything clickable the crosshair snaps into a solid "pin".
 *
 * Disabled on touch / coarse pointers and when the user prefers reduced motion.
 * Everything is pointer-events: none, so it can never block a click.
 */

const GRID = 14; // routing grid, px
const LIFE = 650; // how long a trace segment lives, ms
const MAX_POINTS = 90;

type Vertex = { x: number; y: number; t: number; via: boolean };

export default function CircuitCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = canvasRef.current;
    const reticle = reticleRef.current;
    const readout = readoutRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !reticle || !readout || !ctx) return;

    let enabled = false;
    let frame = 0;
    let width = 0;
    let height = 0;
    let color = "#d9481e";
    const trail: Vertex[] = [];
    let last: { x: number; y: number } | null = null;

    const readColor = () => {
      const value = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      if (value) color = value;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const snap = (v: number) => Math.round(v / GRID) * GRID;

    const draw = () => {
      frame = 0;
      const now = performance.now();
      while (trail.length && now - trail[0].t > LIFE) trail.shift();

      ctx.clearRect(0, 0, width, height);
      if (trail.length > 1) {
        ctx.lineCap = "square";
        ctx.lineJoin = "miter";
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        for (let i = 1; i < trail.length; i += 1) {
          const a = trail[i - 1];
          const b = trail[i];
          const age = (now - b.t) / LIFE;
          const alpha = Math.max(0, 1 - age);
          ctx.globalAlpha = alpha * 0.9;
          ctx.lineWidth = 1 + 1.6 * alpha;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          if (b.via && i < trail.length - 1) {
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(b.x, b.y, 2.4 + alpha, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      }

      if (trail.length) frame = requestAnimationFrame(draw);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const push = (x: number, y: number, via: boolean) => {
      trail.push({ x, y, t: performance.now(), via });
      if (trail.length > MAX_POINTS) trail.splice(0, trail.length - MAX_POINTS);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const x = event.clientX;
      const y = event.clientY;
      reticle.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      reticle.classList.add("is-visible");
      readout.textContent = `X ${String(Math.round(event.pageX)).padStart(4, "0")}  Y ${String(Math.round(event.pageY)).padStart(4, "0")}`;

      const sx = snap(x);
      const sy = snap(y);
      if (!last) {
        last = { x: sx, y: sy };
        push(sx, sy, false);
        return;
      }
      if (sx === last.x && sy === last.y) return;

      // Route the longer axis first, then turn: a single bend, dropped as a via.
      const dx = Math.abs(sx - last.x);
      const dy = Math.abs(sy - last.y);
      if (dx && dy) {
        const bend = dx >= dy ? { x: sx, y: last.y } : { x: last.x, y: sy };
        push(bend.x, bend.y, true);
      }
      push(sx, sy, false);
      last = { x: sx, y: sy };
      schedule();
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const live = target?.closest?.("a, button, [role='button'], summary, label");
      reticle.classList.toggle("is-live", Boolean(live));
      // On solid accent-coloured controls, draw the pin in white so it stays visible.
      reticle.classList.toggle("on-accent", Boolean(live?.matches(".btn-primary")));
    };

    const onLeave = () => {
      reticle.classList.remove("is-visible");
      last = null;
    };

    const onDown = () => reticle.classList.add("is-down");
    const onUp = () => reticle.classList.remove("is-down");

    const enable = () => {
      if (enabled) return;
      enabled = true;
      readColor();
      resize();
      document.documentElement.classList.add("has-circuit-cursor");
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerover", onOver, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("blur", onLeave);
    };

    const disable = () => {
      if (!enabled) return;
      enabled = false;
      document.documentElement.classList.remove("has-circuit-cursor");
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      trail.length = 0;
      last = null;
      ctx.clearRect(0, 0, width, height);
      reticle.classList.remove("is-visible", "is-live", "is-down", "on-accent");
    };

    const update = () => (fine.matches && !motion.matches ? enable() : disable());
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => readColor();

    update();
    fine.addEventListener("change", update);
    motion.addEventListener("change", update);
    scheme.addEventListener("change", onScheme);

    return () => {
      disable();
      fine.removeEventListener("change", update);
      motion.removeEventListener("change", update);
      scheme.removeEventListener("change", onScheme);
    };
  }, []);

  return (
    <>
      <canvas aria-hidden="true" className="circuit-trace" ref={canvasRef} />
      <div aria-hidden="true" className="circuit-reticle" ref={reticleRef}>
        <span className="reticle-h" />
        <span className="reticle-v" />
        <span className="reticle-pin" />
        <span className="reticle-readout" ref={readoutRef} />
      </div>
    </>
  );
}
