"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background: a living map of flight routes in brand teal and navy.
 * Cities glow around the pointer, routes trace slowly, and planes drift along
 * them. Clicking or tapping empty space in the hero launches a flight from that
 * point to one of the destinations Taksheela covers (the signature
 * interaction). The canvas is decorative and ignored by assistive technology.
 *
 * Performance: capped device pixel ratio, paused while off screen or in a
 * background tab, a lighter scene on small or low-power devices, and a single
 * static frame for prefers-reduced-motion.
 */

type Node = { x: number; y: number; z: number; phase: number };
type Route = { a: number; b: number; offset: number; speed: number };
type Plane = { route: number; t: number; speed: number };
type Flight = {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  cx: number;
  cy: number;
  start: number;
  label: string;
};

const TEAL = "0, 153, 158";
const NAVY = "16, 41, 65";
const FLIGHT_MS = 1700;
const LABEL_MS = 1500;

/** Small deterministic random so the map looks the same on every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function quad(p0: number, c: number, p1: number, t: number) {
  const u = 1 - t;
  return u * u * p0 + 2 * u * t * c + t * t * p1;
}

function drawPlane(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  size: number,
  colour: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(size, 0);
  ctx.lineTo(-size * 0.7, -size * 0.62);
  ctx.lineTo(-size * 0.35, 0);
  ctx.lineTo(-size * 0.7, size * 0.62);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function HeroSky({
  destinations,
  onLaunch,
}: {
  destinations: readonly string[];
  /** Called with the running total each time a flight is launched. */
  onLaunch?: (total: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const launchRef = useRef(onLaunch);
  launchRef.current = onLaunch;

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const lite = small || (navigator.hardwareConcurrency ?? 8) <= 4;

    const rand = seeded(42);
    const nodes: Node[] = Array.from({ length: lite ? 16 : 26 }, () => ({
      x: 0.03 + rand() * 0.94,
      y: 0.1 + rand() * 0.8,
      z: 0.35 + rand() * 0.65,
      phase: rand() * Math.PI * 2,
    }));
    const routes: Route[] = [];
    for (let i = 0; i < (lite ? 6 : 10); i += 1) {
      const a = Math.floor(rand() * nodes.length);
      let b = Math.floor(rand() * nodes.length);
      if (b === a) b = (a + 5) % nodes.length;
      routes.push({ a, b, offset: rand() * 40, speed: 0.15 + rand() * 0.25 });
    }
    const planes: Plane[] = Array.from({ length: lite ? 2 : 4 }, (_, i) => ({
      route: (i * 3) % routes.length,
      t: rand(),
      speed: 0.00006 + rand() * 0.00005,
    }));
    const flights: Flight[] = [];
    const arrivals: { x: number; y: number; start: number; label: string }[] =
      [];

    let width = 0;
    let height = 0;
    let dpr = 1;
    const pointer = { x: -9999, y: -9999, sx: -9999, sy: -9999 };
    let launches = 0;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };

    /** Node position with a little pointer parallax by depth. */
    const pos = (n: Node) => {
      const px = pointer.sx > -999 ? (pointer.sx / width - 0.5) * 18 * n.z : 0;
      const py = pointer.sy > -999 ? (pointer.sy / height - 0.5) * 12 * n.z : 0;
      return { x: n.x * width - px, y: n.y * height - py };
    };

    const routeCurve = (r: Route) => {
      const p = pos(nodes[r.a]);
      const q = pos(nodes[r.b]);
      const lift = Math.min(140, Math.hypot(q.x - p.x, q.y - p.y) * 0.35);
      return { p, q, cx: (p.x + q.x) / 2, cy: Math.min(p.y, q.y) - lift };
    };

    function draw(now: number) {
      ctx!.clearRect(0, 0, width, height);
      pointer.sx += (pointer.x - pointer.sx) * 0.08;
      pointer.sy += (pointer.y - pointer.sy) * 0.08;

      // Dot matrix that brightens around the pointer.
      const gap = small ? 30 : 26;
      for (let gx = gap / 2; gx < width; gx += gap) {
        for (let gy = gap / 2; gy < height; gy += gap) {
          const d = Math.hypot(gx - pointer.sx, gy - pointer.sy);
          const glow = d < 180 ? (1 - d / 180) * 0.32 : 0;
          ctx!.fillStyle = `rgba(${TEAL}, ${0.07 + glow})`;
          ctx!.fillRect(gx, gy, 1.6, 1.6);
        }
      }

      // Routes: faint dashed arcs that slowly trace.
      ctx!.lineWidth = 1.2;
      ctx!.setLineDash([3, 7]);
      for (const r of routes) {
        const { p, q, cx, cy } = routeCurve(r);
        ctx!.lineDashOffset = -(r.offset + now * 0.01 * r.speed);
        ctx!.strokeStyle = `rgba(${TEAL}, 0.22)`;
        ctx!.beginPath();
        ctx!.moveTo(p.x, p.y);
        ctx!.quadraticCurveTo(cx, cy, q.x, q.y);
        ctx!.stroke();
      }
      ctx!.setLineDash([]);

      // Cities, and links to the pointer when it is close.
      for (const n of nodes) {
        const { x, y } = pos(n);
        const d = Math.hypot(x - pointer.sx, y - pointer.sy);
        const near = d < 150 ? 1 - d / 150 : 0;
        if (near > 0) {
          ctx!.strokeStyle = `rgba(${TEAL}, ${near * 0.45})`;
          ctx!.lineWidth = 1;
          ctx!.beginPath();
          ctx!.moveTo(x, y);
          ctx!.lineTo(pointer.sx, pointer.sy);
          ctx!.stroke();
        }
        const pulse = reduced ? 0 : (Math.sin(now * 0.002 + n.phase) + 1) / 2;
        ctx!.fillStyle = `rgba(${TEAL}, ${0.12 + pulse * 0.1 + near * 0.3})`;
        ctx!.beginPath();
        ctx!.arc(x, y, 6 * n.z + near * 5, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.fillStyle = `rgba(${NAVY}, ${0.35 + near * 0.5})`;
        ctx!.beginPath();
        ctx!.arc(x, y, 2 * n.z + 0.6, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Ambient planes along the routes.
      if (!reduced) {
        for (const plane of planes) {
          plane.t += plane.speed * 16;
          if (plane.t > 1) {
            plane.t = 0;
            plane.route = (plane.route + 1) % routes.length;
          }
          const { p, q, cx, cy } = routeCurve(routes[plane.route]);
          const t = plane.t;
          const x = quad(p.x, cx, q.x, t);
          const y = quad(p.y, cy, q.y, t);
          const nx = quad(p.x, cx, q.x, Math.min(1, t + 0.01));
          const ny = quad(p.y, cy, q.y, Math.min(1, t + 0.01));
          const fade = Math.sin(t * Math.PI);
          drawPlane(
            ctx!,
            x,
            y,
            Math.atan2(ny - y, nx - x),
            5,
            `rgba(${NAVY}, ${0.45 * fade})`,
          );
        }
      }

      // Launched flights.
      for (let i = flights.length - 1; i >= 0; i -= 1) {
        const f = flights[i];
        const t = Math.min((now - f.start) / FLIGHT_MS, 1);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        ctx!.strokeStyle = `rgba(${TEAL}, 0.75)`;
        ctx!.lineWidth = 1.6;
        ctx!.setLineDash([5, 6]);
        ctx!.beginPath();
        ctx!.moveTo(f.x0, f.y0);
        const steps = 28;
        for (let s = 1; s <= steps; s += 1) {
          const st = (s / steps) * eased;
          ctx!.lineTo(quad(f.x0, f.cx, f.x1, st), quad(f.y0, f.cy, f.y1, st));
        }
        ctx!.stroke();
        ctx!.setLineDash([]);
        const x = quad(f.x0, f.cx, f.x1, eased);
        const y = quad(f.y0, f.cy, f.y1, eased);
        const nx = quad(f.x0, f.cx, f.x1, Math.min(1, eased + 0.01));
        const ny = quad(f.y0, f.cy, f.y1, Math.min(1, eased + 0.01));
        drawPlane(ctx!, x, y, Math.atan2(ny - y, nx - x), 9, `rgb(${NAVY})`);
        if (t >= 1) {
          flights.splice(i, 1);
          arrivals.push({ x: f.x1, y: f.y1, start: now, label: f.label });
        }
      }

      // Arrival rings and destination labels.
      for (let i = arrivals.length - 1; i >= 0; i -= 1) {
        const a = arrivals[i];
        const t = (now - a.start) / LABEL_MS;
        if (t >= 1) {
          arrivals.splice(i, 1);
          continue;
        }
        ctx!.strokeStyle = `rgba(${TEAL}, ${1 - t})`;
        ctx!.lineWidth = 2;
        ctx!.beginPath();
        ctx!.arc(a.x, a.y, 6 + t * 30, 0, Math.PI * 2);
        ctx!.stroke();
        const alpha = t < 0.15 ? t / 0.15 : 1 - Math.max(0, t - 0.6) / 0.4;
        ctx!.font = "700 13px Roboto, sans-serif";
        const textWidth = ctx!.measureText(a.label).width;
        const lx = Math.min(
          Math.max(a.x - textWidth / 2 - 10, 6),
          width - textWidth - 26,
        );
        const ly = a.y - 38 - t * 6;
        ctx!.fillStyle = `rgba(255, 255, 255, ${alpha * 0.95})`;
        ctx!.beginPath();
        ctx!.roundRect(lx, ly, textWidth + 20, 24, 12);
        ctx!.fill();
        ctx!.strokeStyle = `rgba(${TEAL}, ${alpha * 0.5})`;
        ctx!.lineWidth = 1;
        ctx!.stroke();
        ctx!.fillStyle = `rgba(${NAVY}, ${alpha})`;
        ctx!.fillText(a.label, lx + 10, ly + 16.5);
      }
    }

    let raf = 0;
    let visible = true;
    const loop = (now: number) => {
      draw(now);
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (!raf && !reduced && visible && !document.hidden)
        raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      start();
    });
    io.observe(host);
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();
    start();

    const hero = host.parentElement ?? host;
    const onMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      if (pointer.sx < -999) {
        pointer.sx = pointer.x;
        pointer.sy = pointer.y;
      }
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
      pointer.sx = pointer.sy = -9999;
    };
    const onClick = (event: MouseEvent) => {
      if (reduced) return;
      const target = event.target as Element | null;
      if (
        target?.closest(
          "a, button, input, select, textarea, label, [role='button'], .slick-dots",
        )
      )
        return;
      if (window.getSelection()?.toString()) return;
      const rect = host.getBoundingClientRect();
      const x0 = event.clientX - rect.left;
      const y0 = event.clientY - rect.top;
      if (y0 < 0 || y0 > rect.height) return;
      // Fly to a city on the far side of the map.
      const far =
        nodes
          .map((n) => pos(n))
          .filter((p) => Math.abs(p.x - x0) > width * 0.25)
          .sort(() => Math.random() - 0.5)[0] ?? pos(nodes[0]);
      const lift = Math.min(220, Math.hypot(far.x - x0, far.y - y0) * 0.45);
      flights.push({
        x0,
        y0,
        x1: far.x,
        y1: far.y,
        cx: (x0 + far.x) / 2,
        cy: Math.max(16, Math.min(y0, far.y) - lift),
        start: performance.now(),
        label: destinations[launches % destinations.length] ?? "Your future",
      });
      launches += 1;
      launchRef.current?.(launches);
      start();
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    hero.addEventListener("click", onClick);
    const onVisibility = () => start();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      hero.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [destinations]);

  return <canvas ref={canvasRef} aria-hidden className="hx-sky" />;
}
