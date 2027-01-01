"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { LAND_BITS, LAND_COLS, LAND_ROWS, LAND_STEP } from "./landMask";
import { MQ, isLite } from "./motion";

export type GlobeFrame = (w: number, h: number, zoom: number) => { cx: number; cy: number; r: number };

type Props = {
  className?: string;
  /** 0..1 scroll zoom, read every frame. */
  zoomRef?: MutableRefObject<number>;
  /** 0 = teal dots for light backgrounds, 1 = mint dots for navy. Read every frame. */
  toneRef?: MutableRefObject<number>;
  frame: GlobeFrame;
  /** Lighter dot grid, e.g. for a background globe. */
  sparse?: boolean;
};

const D2R = Math.PI / 180;
const HOME: [number, number] = [22.57, 88.36]; // Kolkata
/** Capitals of the homepage's study-abroad destinations, in card order. */
const DESTINATIONS: [number, number][] = [
  [51.51, -0.13], [53.35, -6.26], [-33.87, 151.21], [48.86, 2.35], [52.52, 13.4],
  [43.65, -79.38], [47.5, 19.04], [55.68, 12.57], [41.9, 12.5], [35.9, 14.51],
  [52.37, 4.9], [59.33, 18.07], [50.85, 4.35],
];

const TEAL = [0, 153, 158];
const MINT = [140, 227, 217];

const unit = (lat: number, lon: number): [number, number, number] => {
  const a = lat * D2R;
  const b = lon * D2R;
  return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)];
};

const dotCache = new Map<string, Float32Array>();
function landDots(sparse: boolean): Float32Array {
  const key = sparse ? "s" : "f";
  const hit = dotCache.get(key);
  if (hit) return hit;
  const raw = atob(LAND_BITS);
  const bits = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bits[i] = raw.charCodeAt(i);
  const out: number[] = [];
  const rowStep = sparse ? 2 : 1;
  for (let r = 0; r < LAND_ROWS; r += rowStep) {
    const lat = 90 - (r + 0.5) * LAND_STEP;
    const ring = Math.max(1, Math.round((LAND_COLS * Math.cos(lat * D2R)) / rowStep));
    for (let k = 0; k < ring; k++) {
      const lon = -180 + ((k + 0.5) * 360) / ring;
      const c = Math.min(LAND_COLS - 1, Math.floor((lon + 180) / LAND_STEP));
      const i = r * LAND_COLS + c;
      if (bits[i >> 3] & (1 << (i & 7))) out.push(...unit(lat, lon));
    }
  }
  const arr = new Float32Array(out);
  dotCache.set(key, arr);
  return arr;
}

function arcPoints(from: [number, number], to: [number, number], steps = 56): Float32Array {
  const a = unit(...from);
  const b = unit(...to);
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  const s = Math.sin(omega) || 1;
  const lift = 0.06 + omega * 0.12;
  const pts = new Float32Array((steps + 1) * 3);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const k1 = Math.sin((1 - t) * omega) / s;
    const k2 = Math.sin(t * omega) / s;
    const h = 1 + lift * Math.sin(Math.PI * t);
    pts[i * 3] = (a[0] * k1 + b[0] * k2) * h;
    pts[i * 3 + 1] = (a[1] * k1 + b[1] * k2) * h;
    pts[i * 3 + 2] = (a[2] * k1 + b[2] * k2) * h;
  }
  return pts;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a: number[], b: number[], t: number) =>
  `${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)}`;

/** Dotted Earth on a 2D canvas: land from a 4.8KB bitmap, arcs from India to each destination. */
export default function Globe({ className, zoomRef, toneRef, frame, sparse = false }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(frame);
  frameRef.current = frame;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const lite = isLite();
    const dots = landDots(sparse || lite);
    const count = dots.length / 3;
    const arcs = DESTINATIONS.map((d) => arcPoints(HOME, d));
    const home = unit(...HOME);
    const still = !window.matchMedia(MQ.motion).matches;

    // Per-frame scratch buffers, bucketed by depth to keep fillStyle changes low.
    const BUCKETS = 4;
    const bx = Array.from({ length: BUCKETS }, () => new Float32Array(count));
    const by = Array.from({ length: BUCKETS }, () => new Float32Array(count));
    const bn = new Int32Array(BUCKETS);
    const back = { x: new Float32Array(count), y: new Float32Array(count), n: 0 };

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      if (still) draw(0);
    };

    // Rotation: centre longitude ~62°E (India to Europe in view), tilted to ~20°N.
    let rot = -62 * D2R;
    const tilt0 = 20 * D2R;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const project = (x: number, y: number, z: number, cosA: number, sinA: number, cosT: number, sinT: number) => {
      const x1 = x * cosA + z * sinA;
      const z1 = -x * sinA + z * cosA;
      const y2 = y * cosT - z1 * sinT;
      const z2 = y * sinT + z1 * cosT;
      return [x1, -y2, z2] as const;
    };

    function draw(time: number) {
      if (!ctx || w === 0) return;
      const zoom = zoomRef?.current ?? 0;
      const tone = toneRef?.current ?? 0;
      const { cx, cy, r } = frameRef.current(w, h, ease(Math.min(1, Math.max(0, zoom))));
      const a = rot + pointer.x * 0.45;
      const t = tilt0 + pointer.y * 0.18;
      const cosA = Math.cos(a);
      const sinA = Math.sin(a);
      const cosT = Math.cos(t);
      const sinT = Math.sin(t);
      const rgb = mix(TEAL, MINT, tone);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Soft atmosphere.
      const glow = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, r * 1.25);
      glow.addColorStop(0, `rgba(${rgb},${(0.1 * (1 - zoom)).toFixed(3)})`);
      glow.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(${rgb},0.22)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      bn.fill(0);
      back.n = 0;
      for (let i = 0; i < count; i++) {
        const [px, py, pz] = project(dots[i * 3], dots[i * 3 + 1], dots[i * 3 + 2], cosA, sinA, cosT, sinT);
        const sx = cx + px * r;
        const sy = cy + py * r;
        if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) continue;
        if (pz < 0) {
          back.x[back.n] = sx;
          back.y[back.n] = sy;
          back.n++;
          continue;
        }
        const b = Math.min(BUCKETS - 1, Math.floor(pz * BUCKETS));
        bx[b][bn[b]] = sx;
        by[b][bn[b]] = sy;
        bn[b]++;
      }

      const size = Math.max(1.2, Math.min(3.2, r / 190));
      if (!sparse) {
        ctx.fillStyle = `rgba(${rgb},0.07)`;
        for (let i = 0; i < back.n; i++) ctx.fillRect(back.x[i] - 0.6, back.y[i] - 0.6, 1.2, 1.2);
      }
      for (let b = 0; b < BUCKETS; b++) {
        const depth = (b + 0.5) / BUCKETS;
        ctx.fillStyle = `rgba(${rgb},${(0.28 + depth * 0.62).toFixed(3)})`;
        const s = size * (0.7 + depth * 0.45);
        const half = s / 2;
        const xs = bx[b];
        const ys = by[b];
        for (let i = 0; i < bn[b]; i++) ctx.fillRect(xs[i] - half, ys[i] - half, s, s);
      }

      // Flight arcs: a travelling head with a fading trail.
      const arcFade = 1 - Math.min(1, zoom * 1.6);
      if (arcFade > 0.01) {
        const cycle = 5200;
        arcs.forEach((pts, k) => {
          const n = pts.length / 3 - 1;
          const phase = still ? 1 : (((time + k * 410) % cycle) / cycle) * 1.5;
          const head = Math.min(1, phase);
          const tail = still ? 0 : Math.max(0, phase - 0.55);
          if (head <= tail) return;
          const fade = still ? 0.55 : phase > 1 ? Math.max(0, 1 - (phase - 1) * 2) : 1;
          ctx.lineWidth = Math.max(1, r / 300);
          ctx.strokeStyle = `rgba(${rgb},${(0.6 * fade * arcFade).toFixed(3)})`;
          ctx.beginPath();
          let drawing = false;
          for (let i = Math.floor(tail * n); i <= Math.ceil(head * n); i++) {
            const [px, py, pz] = project(pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2], cosA, sinA, cosT, sinT);
            const hidden = pz < 0 && px * px + py * py < 1;
            const sx = cx + px * r;
            const sy = cy + py * r;
            if (hidden) {
              drawing = false;
              continue;
            }
            if (drawing) ctx.lineTo(sx, sy);
            else ctx.moveTo(sx, sy);
            drawing = true;
          }
          ctx.stroke();
          if (!still && phase < 1) {
            const i = Math.round(head * n);
            const [px, py, pz] = project(pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2], cosA, sinA, cosT, sinT);
            if (!(pz < 0 && px * px + py * py < 1)) {
              ctx.fillStyle = `rgba(${rgb},${arcFade.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(cx + px * r, cy + py * r, Math.max(2, r / 140), 0, Math.PI * 2);
              ctx.fill();
            }
          }
        });

        const [hx, hy, hz] = project(home[0], home[1], home[2], cosA, sinA, cosT, sinT);
        if (hz > 0) {
          const pulse = still ? 0.5 : (time % 2200) / 2200;
          ctx.strokeStyle = `rgba(${rgb},${((1 - pulse) * 0.8 * arcFade).toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(cx + hx * r, cy + hy * r, 4 + pulse * Math.max(14, r / 18), 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = `rgba(${rgb},${arcFade.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(cx + hx * r, cy + hy * r, Math.max(3, r / 110), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    let raf = 0;
    let last = 0;
    let visible = true;
    const loop = (time: number) => {
      raf = 0;
      const dt = last ? Math.min(64, time - last) : 16;
      last = time;
      rot += dt * 0.00009;
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 0.004);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 0.004);
      draw(time);
      if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (still || raf || !visible || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };

    const host = canvas.closest<HTMLElement>("[data-globe-host]") ?? canvas.parentElement;
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !host) return;
      const rect = host.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    host?.addEventListener("pointermove", onPointer);
    host?.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const onVisibility = () => start();
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    start();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host?.removeEventListener("pointermove", onPointer);
      host?.removeEventListener("pointerleave", onLeave);
    };
  }, [sparse, toneRef, zoomRef]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
