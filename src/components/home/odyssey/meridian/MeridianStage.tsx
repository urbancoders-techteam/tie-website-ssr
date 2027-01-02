"use client";

import { useEffect, useRef } from "react";
import { gsap, MQ, ScrollTrigger, isLite } from "../motion";
import { DESTINATION_AT, D2R, HOME, MBBS_AT, REGION_BOX, SAARC_AT, arcPoints, landDots, regionDots, unit, type LatLon } from "./geo";
import { getGlobeState, globeHits, globeSpin, onGlobeChange, type GlobeWindowId } from "./bus";

/**
 * Meridian: one dotted Earth that lives behind the whole homepage.
 *
 * The canvas is sticky inside the stage (so it never leaves the homepage's own
 * box) and sits under every scene. Opaque scenes simply cover it; "windows"
 * (scenes marked data-globe="…", with a transparent background) let it show
 * through. Each window describes where the globe docks (its [data-globe-slot]),
 * which way it faces and what it draws; across the seam between two windows the
 * poses blend by scroll position, so the globe travels, turns and zooms with the
 * page and reverses exactly when scrolling back up.
 */

type RGB = readonly [number, number, number];
type Box = { left: number; top: number; width: number; height: number };

type Pose = {
  cx: number;
  cy: number;
  r: number;
  /** Camera centre. */
  lat: number;
  lon: number;
  env: RGB;
  /** 0 = teal dots (light ground), 1 = mint dots (navy ground). */
  tone: number;
  alpha: number;
  /** Rounded window the globe is drawn inside (viewport px), or null for the whole stage. */
  clip: (Box & { radius: number }) | null;
  /** 0..1: fades in the fine South Asia grid for close-ups. */
  detail: number;
};

type Mode = "tour" | "focus" | "network" | "hub" | "converge";

type Ctx = { vw: number; vh: number; rect: Box; slot: Box | null; time: number };
type PoseSpec = Omit<Pose, "lat" | "lon"> & {
  view: LatLon;
  /** A rounded card painted into this window's ground (map colour), e.g. the Study in India map. */
  panel?: Box & { radius: number };
};

type WindowDef = {
  pins: Record<string, LatLon>;
  mode: Mode;
  /** Degrees per second the camera drifts east while this window shows. */
  drift?: number;
  /** Hero only: dragging spins the globe. */
  spin?: boolean;
  pose: (c: Ctx, focus: LatLon | null) => PoseSpec;
};

const LIGHT: RGB = [238, 247, 246];
const NAVY: RGB = [11, 31, 51];
const MAP: RGB = [16, 42, 68];
const WHITE: RGB = [255, 255, 255];
const MINT_PAPER: RGB = [230, 244, 239];
const TEAL: RGB = [0, 153, 158];
const MINT: RGB = [140, 227, 217];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v: number) => {
  const t = clamp01(v);
  return t * t * (3 - 2 * t);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Shortest signed difference between two longitudes. */
const dLon = (from: number, to: number) => ((((to - from) % 360) + 540) % 360) - 180;
const centre = (b: Box) => [b.left + b.width / 2, b.top + b.height / 2] as const;
const rgba = (c: RGB, a: number) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a.toFixed(3)})`;
const mixRGB = (a: RGB, b: RGB, t: number): RGB => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

const SOUTH_ASIA: LatLon = [20, 80];

const WINDOWS: Record<GlobeWindowId, WindowDef> = {
  // Beside the headline: the globe the journey starts from; drag to spin it.
  hero: {
    pins: DESTINATION_AT,
    mode: "tour",
    drift: 3,
    spin: true,
    pose: ({ vw, vh, rect, slot }) => {
      const s = slot ?? { left: vw * 0.5, top: rect.top + vh * 0.1, width: Math.min(vw * 0.45, vh * 0.8), height: Math.min(vw * 0.45, vh * 0.8) };
      const [cx, cy] = centre(s);
      // Leaving the hero, the globe swells and rises toward the next scene.
      const out = smooth(-rect.top / Math.max(1, rect.height * 0.9));
      return {
        cx: lerp(cx, vw * 0.5, out * 0.35),
        cy,
        r: (Math.min(s.width, s.height) / 2) * (1 + out * 0.45),
        view: [18, 72],
        env: LIGHT,
        tone: 0,
        alpha: 1,
        clip: null,
        detail: 0,
      };
    },
  },
  // Testimonials: night falls and the globe becomes the horizon under the voices.
  voices: {
    pins: DESTINATION_AT,
    mode: "tour",
    drift: 2,
    pose: ({ vw, vh, rect }) => {
      const r = Math.max(vw * 0.6, vh * 0.8);
      return {
        cx: vw * 0.5,
        cy: rect.top + rect.height * 0.62 + r,
        r,
        view: [38, 58],
        env: NAVY,
        tone: 1,
        alpha: 0.9,
        clip: null,
        detail: 0,
      };
    },
  },
  // Destinations: docked in the sticky slot, turning to each place as the list passes.
  destinations: {
    pins: DESTINATION_AT,
    mode: "focus",
    pose: ({ vw, vh, rect, slot }, focus) => {
      const s = slot ?? { left: 0, top: rect.top, width: vw, height: vh };
      const [cx, cy] = centre(s);
      const at = focus ?? DESTINATION_AT.uk;
      return {
        cx,
        cy,
        r: Math.min(s.width, s.height) * 0.47,
        view: [Math.max(-20, Math.min(48, at[0] * 0.75)), at[1]],
        env: NAVY,
        tone: 1,
        alpha: 1,
        clip: null,
        detail: 0,
      };
    },
  },
  // The airmail letter: daylight again, and the globe glides behind the letter, faint.
  letter: {
    pins: DESTINATION_AT,
    mode: "tour",
    drift: 4,
    pose: ({ vw, vh, rect }) => ({
      cx: vw * 0.5,
      cy: rect.top + rect.height * 0.5,
      r: Math.max(vw * 0.42, vh * 0.55),
      view: [26, 40],
      env: MINT_PAPER,
      tone: 0,
      alpha: 0.42,
      clip: null,
      detail: 0,
    }),
  },
  // MBBS: turned toward the five medical destinations, routes from Kolkata to each.
  mbbs: {
    pins: MBBS_AT,
    mode: "network",
    pose: ({ vw, vh, rect, slot }, focus) => {
      const s = slot ?? { left: vw * 0.5, top: rect.top, width: vw * 0.5, height: vh };
      const [cx, cy] = centre(s);
      const base: LatLon = [44, 62];
      const at = focus ? [lerp(base[0], focus[0], 0.35), base[1] + dLon(base[1], focus[1]) * 0.35] as const : base;
      return {
        cx,
        cy,
        r: Math.min(s.width, s.height) * 0.47,
        view: at,
        env: NAVY,
        tone: 1,
        alpha: 1,
        clip: null,
        detail: 0,
      };
    },
  },
  // Study in India: the camera pushes in on South Asia inside the map window.
  saarc: {
    pins: SAARC_AT,
    mode: "hub",
    pose: ({ vw, vh, rect, slot }, focus) => {
      const s = slot ?? { left: 0, top: rect.top, width: vw, height: vh };
      const [cx, cy] = centre(s);
      const at = focus ?? SOUTH_ASIA;
      const card = { ...s, radius: Math.min(28, s.width * 0.06) };
      return {
        cx,
        cy,
        // Close enough that the card only ever shows the fine South Asia grid (about ±14° of arc).
        r: Math.max(s.height, s.width) * 2.1,
        view: [lerp(SOUTH_ASIA[0], at[0], 0.2), lerp(SOUTH_ASIA[1], at[1], 0.2)],
        env: WHITE,
        tone: 1,
        alpha: 1,
        clip: card,
        panel: card,
        detail: 1,
      };
    },
  },
  // The night-side letter: the globe comes back round behind it before the last chapters.
  ticket: {
    pins: DESTINATION_AT,
    mode: "tour",
    drift: 4,
    pose: ({ vw, vh, rect }) => ({
      cx: vw * 0.5,
      cy: rect.top + rect.height * 0.55,
      r: Math.max(vw * 0.42, vh * 0.55),
      view: [24, 100],
      env: NAVY,
      tone: 1,
      alpha: 0.4,
      clip: null,
      detail: 0,
    }),
  },
  // The end: every route comes home while the FAQ rises over the horizon.
  finale: {
    pins: DESTINATION_AT,
    mode: "converge",
    drift: 1,
    pose: ({ vw, vh, rect }) => {
      const r = Math.max(vw * 0.62, vh * 0.85);
      return {
        cx: vw * 0.5,
        cy: rect.top + rect.height - vh * 0.04 + r * 0.02,
        r,
        view: [30, 80],
        env: NAVY,
        tone: 1,
        alpha: 0.75,
        clip: null,
        detail: 0,
      };
    },
  },
};

type Live = {
  id: GlobeWindowId;
  el: HTMLElement;
  slot: HTMLElement | null;
  /** The window's sheet (rounded top that flattens at the header), if it is one. */
  sheet: HTMLElement | null;
  def: WindowDef;
  cam: { lat: number; lon: number; ready: boolean; drift: number };
  pins: { id: string; v: [number, number, number] }[];
  arcs: Map<string, Float32Array>;
  drawFrom: number;
  stamp: number;
  visible: boolean;
};

export default function MeridianStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const envRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const env = envRef.current;
    const canvas = canvasRef.current;
    const root = stage?.parentElement;
    if (!stage || !env || !canvas || !root) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const lite = isLite();
    const still = !window.matchMedia(MQ.motion).matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const land = landDots(lite);
    const region = regionDots();
    const landN = land.length / 3;
    const regionN = region.length / 3;
    const home = unit(HOME[0], HOME[1]);
    const hub = SAARC_AT.IN;

    // Per-frame scratch, bucketed by depth so fillStyle changes stay few.
    const BUCKETS = 4;
    const cap = Math.max(landN, regionN);
    const bx = Array.from({ length: BUCKETS }, () => new Float32Array(cap));
    const by = Array.from({ length: BUCKETS }, () => new Float32Array(cap));
    const bn = new Int32Array(BUCKETS);

    let windows: Live[] = [];
    const build = () => {
      const found = Array.from(root.querySelectorAll<HTMLElement>("[data-globe]"));
      windows = found
        .map((el) => {
          const id = el.dataset.globe as GlobeWindowId;
          const def = WINDOWS[id];
          if (!def) return null;
          const old = windows.find((w) => w.el === el);
          if (old) return old;
          const origin = def.mode === "hub" ? hub : HOME;
          const arcs = new Map<string, Float32Array>();
          Object.entries(def.pins).forEach(([pid, at]) => {
            if (def.mode === "hub" && pid === "IN") return;
            arcs.set(pid, def.mode === "hub" || def.mode === "converge" ? arcPoints(at, origin, 40) : arcPoints(origin, at, 48));
          });
          const live: Live = {
            id,
            el,
            slot: el.querySelector<HTMLElement>("[data-globe-slot]"),
            sheet: el.matches("[data-sheet]") ? el : el.querySelector<HTMLElement>(":scope > [data-sheet]"),
            def,
            cam: { lat: 0, lon: 0, ready: false, drift: 0 },
            pins: Object.entries(def.pins).map(([pid, at]) => ({ id: pid, v: unit(at[0], at[1]) })),
            arcs,
            drawFrom: 0,
            stamp: -1,
            visible: false,
          };
          return live;
        })
        .filter((w): w is Live => Boolean(w));
      windows.forEach((w) => io.observe(w.el));
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const w = windows.find((x) => x.el === e.target);
          if (w) w.visible = e.isIntersecting;
        });
        wake();
      },
      { rootMargin: "15% 0px 15% 0px" },
    );

    // Canvas size follows the sticky box (100lvh, so mobile toolbars don't resize it).
    let W = 0;
    let H = 0;
    let dpr = 1;
    let sheetRadius = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      sheetRadius = parseFloat(getComputedStyle(root).getPropertyValue("--ody-sheet")) || 0;
      dpr = Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2);
      W = r.width;
      H = r.height;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      wake();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Pointer: a little parallax everywhere; dragging a [data-globe-drag] area spins the hero globe.
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let drag: { id: number; x: number; t: number } | null = null;
    const onMove = (e: PointerEvent) => {
      if (fine && e.pointerType === "mouse") {
        pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      }
      if (drag && e.pointerId === drag.id) {
        const now = performance.now();
        const dx = e.clientX - drag.x;
        const dt = Math.max(1, now - drag.t);
        globeSpin.lon -= dx * 0.28;
        globeSpin.velocity = lerp(globeSpin.velocity, (-dx * 0.28 * 1000) / dt, 0.5);
        drag.x = e.clientX;
        drag.t = now;
        wake();
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target instanceof Element ? e.target.closest("[data-globe-drag]") : null;
      if (!t || still) return;
      drag = { id: e.pointerId, x: e.clientX, t: performance.now() };
      globeSpin.dragging = true;
      globeSpin.velocity = 0;
      (t as HTMLElement).setPointerCapture?.(e.pointerId);
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      globeSpin.dragging = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    // ---------------------------------------------------------------- drawing
    let cosA = 1;
    let sinA = 0;
    let cosT = 1;
    let sinT = 0;
    const setCamera = (lat: number, lon: number) => {
      const a = -lon * D2R;
      const t = lat * D2R;
      cosA = Math.cos(a);
      sinA = Math.sin(a);
      cosT = Math.cos(t);
      sinT = Math.sin(t);
    };
    // Projects a unit vector; writes screen x, y and depth into P.
    const P = [0, 0, 0];
    const project = (x: number, y: number, z: number, cx: number, cy: number, r: number) => {
      const x1 = x * cosA + z * sinA;
      const z1 = -x * sinA + z * cosA;
      const y2 = y * cosT - z1 * sinT;
      P[0] = cx + x1 * r;
      P[1] = cy - y2 * r;
      P[2] = y * sinT + z1 * cosT;
    };
    const hiddenBehind = (cx: number, cy: number, r: number) => {
      if (P[2] >= 0) return false;
      const dx = (P[0] - cx) / r;
      const dy = (P[1] - cy) / r;
      return dx * dx + dy * dy < 1;
    };

    function drawDots(dots: Float32Array, n: number, pose: Pose, rgb: RGB, alpha: number, skipRegion: number) {
      if (!ctx || alpha < 0.01) return;
      const { cx, cy, r } = pose;
      bn.fill(0);
      const inBox = skipRegion > 0;
      for (let i = 0; i < n; i++) {
        const x = dots[i * 3];
        const y = dots[i * 3 + 1];
        const z = dots[i * 3 + 2];
        project(x, y, z, cx, cy, r);
        if (P[2] < 0.02) continue;
        const sx = P[0];
        const sy = P[1];
        if (sx < -6 || sx > W + 6 || sy < -6 || sy > H + 6) continue;
        if (inBox) {
          // Land dots inside the detailed region fade out as the fine grid fades in.
          const lat = Math.asin(y) / D2R;
          const lon = Math.atan2(x, z) / D2R;
          if (lat < REGION_BOX.north && lat > REGION_BOX.south && lon > REGION_BOX.west && lon < REGION_BOX.east && skipRegion > 0.5) continue;
        }
        const b = Math.min(BUCKETS - 1, Math.floor(P[2] * BUCKETS));
        bx[b][bn[b]] = sx;
        by[b][bn[b]] = sy;
        bn[b]++;
      }
      const spacing = (r * 1.5 * D2R) / (n === regionN && dots === region ? 3 : 1);
      const size = Math.max(1.2, Math.min(spacing * 0.42, 5.5));
      for (let b = 0; b < BUCKETS; b++) {
        const depth = (b + 0.5) / BUCKETS;
        ctx.fillStyle = rgba(rgb, (0.25 + depth * 0.65) * alpha);
        const s = size * (0.72 + depth * 0.42);
        const half = s / 2;
        const xs = bx[b];
        const ys = by[b];
        for (let i = 0; i < bn[b]; i++) ctx.fillRect(xs[i] - half, ys[i] - half, s, s);
      }
    }

    function strokeArc(pts: Float32Array, from: number, to: number, pose: Pose) {
      if (!ctx) return;
      const n = pts.length / 3 - 1;
      let drawing = false;
      ctx.beginPath();
      const i0 = Math.max(0, Math.floor(from * n));
      const i1 = Math.min(n, Math.ceil(to * n));
      for (let i = i0; i <= i1; i++) {
        project(pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2], pose.cx, pose.cy, pose.r);
        if (hiddenBehind(pose.cx, pose.cy, pose.r)) {
          drawing = false;
          continue;
        }
        if (drawing) ctx.lineTo(P[0], P[1]);
        else ctx.moveTo(P[0], P[1]);
        drawing = true;
      }
      ctx.stroke();
    }

    function headOf(pts: Float32Array, t: number, pose: Pose) {
      const n = pts.length / 3 - 1;
      const i = Math.round(clamp01(t) * n);
      project(pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2], pose.cx, pose.cy, pose.r);
      return !hiddenBehind(pose.cx, pose.cy, pose.r);
    }

    function dot(x: number, y: number, radius: number, fill: string) {
      if (!ctx) return;
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    function ring(x: number, y: number, radius: number, stroke: string, width: number) {
      if (!ctx) return;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.stroke();
    }

    function drawOverlay(w: Live, pose: Pose, rgb: RGB, a: number, time: number) {
      if (!ctx || a < 0.01) return;
      const { r } = pose;
      const state = getGlobeState(w.id);
      if (state.stamp !== w.stamp) {
        w.stamp = state.stamp;
        w.drawFrom = time;
      }
      const lineW = Math.max(1.1, Math.min(2.4, r / 240));
      const pinR = Math.max(2.2, Math.min(5, r / 110));
      const mode = w.def.mode;

      if (mode === "tour" || mode === "converge") {
        const cycle = mode === "tour" ? 5200 : 4200;
        let k = 0;
        w.arcs.forEach((pts) => {
          const phase = still ? 1 : (((time + k * 397) % cycle) / cycle) * 1.5;
          k++;
          const head = Math.min(1, phase);
          const tail = still ? 0 : Math.max(0, phase - 0.55);
          if (head <= tail) return;
          const fade = still ? 0.5 : phase > 1 ? Math.max(0, 1 - (phase - 1) * 2) : 1;
          ctx.lineWidth = lineW;
          ctx.strokeStyle = rgba(rgb, 0.6 * fade * a);
          strokeArc(pts, tail, head, pose);
          if (!still && phase < 1 && headOf(pts, head, pose)) dot(P[0], P[1], pinR * 0.8, rgba(rgb, a));
        });
      }

      if (mode === "focus" || mode === "network") {
        const focus = state.focus;
        const net = mode === "network";
        w.pins.forEach((p) => {
          project(p.v[0], p.v[1], p.v[2], pose.cx, pose.cy, pose.r);
          if (P[2] < 0.05) return;
          const on = p.id === focus;
          dot(P[0], P[1], on ? pinR * 1.25 : pinR * (net ? 1 : 0.8), rgba(rgb, (on ? 1 : net ? 0.85 : 0.55) * a));
          // The medical network names every stop (codes from the country list); focus names only its own.
          if (net && !on) {
            ctx.font = `700 ${Math.round(Math.max(10, Math.min(12, r / 30)))}px Roboto, system-ui, sans-serif`;
            ctx.fillStyle = rgba(rgb, (focus ? 0.45 : 0.75) * a);
            ctx.textBaseline = "middle";
            ctx.fillText(p.id.toUpperCase(), P[0] + pinR * 2, P[1] - pinR * 1.8);
          }
        });
        if (net) {
          let k = 0;
          w.arcs.forEach((pts, pid) => {
            const on = !focus || pid === focus;
            ctx.lineWidth = lineW * (pid === focus ? 1.5 : 1.15);
            ctx.strokeStyle = rgba(rgb, (on ? 0.8 : 0.2) * a);
            strokeArc(pts, 0, 1, pose);
            if (!still && on) {
              const t = ((time + k * 620) % 3100) / 3100;
              if (headOf(pts, easeInOut(t), pose)) dot(P[0], P[1], pinR * 0.75, rgba(rgb, a * (1 - t * 0.6)));
            }
            k++;
          });
        } else if (focus && w.arcs.has(focus)) {
          const pts = w.arcs.get(focus)!;
          const t = still ? 1 : easeInOut(clamp01((time - w.drawFrom) / 1100));
          ctx.lineWidth = lineW * 1.2;
          ctx.strokeStyle = rgba(rgb, 0.85 * a);
          strokeArc(pts, 0, t, pose);
          if (headOf(pts, t, pose)) dot(P[0], P[1], pinR, rgba(rgb, a));
        }
        if (focus) {
          const p = w.pins.find((x) => x.id === focus);
          if (p) {
            project(p.v[0], p.v[1], p.v[2], pose.cx, pose.cy, pose.r);
            if (P[2] > 0.05) {
              const pulse = still ? 0.4 : ((time - w.drawFrom) % 1800) / 1800;
              ring(P[0], P[1], pinR * (1.6 + pulse * 3.2), rgba(rgb, (1 - pulse) * 0.8 * a), 1.5);
              ctx.font = `700 ${Math.round(Math.max(11, Math.min(14, r / 26)))}px Roboto, system-ui, sans-serif`;
              ctx.fillStyle = rgba(rgb, a);
              ctx.textBaseline = "middle";
              ctx.fillText(p.id.toUpperCase(), P[0] + pinR * 2.6, P[1] - pinR * 2.2);
            }
          }
        }
      }

      if (mode === "hub") {
        const focus = state.focus;
        const hits: { id: string; x: number; y: number }[] = [];
        w.arcs.forEach((pts, pid) => {
          const on = focus === "IN" || pid === focus;
          ctx.lineWidth = lineW;
          ctx.strokeStyle = rgba(rgb, (on ? 0.7 : 0.2) * a);
          strokeArc(pts, 0, 1, pose);
          if (on && !still) {
            const t = ((time - w.drawFrom) % 2400) / 2400;
            if (headOf(pts, easeInOut(t), pose)) dot(P[0], P[1], pinR * 0.8, rgba(rgb, a));
          }
        });
        w.pins.forEach((p) => {
          project(p.v[0], p.v[1], p.v[2], pose.cx, pose.cy, pose.r);
          if (P[2] < 0.05) return;
          const on = p.id === focus;
          const isHub = p.id === "IN";
          hits.push({ id: p.id, x: P[0] + CANVAS_BOX.left, y: P[1] + CANVAS_BOX.top });
          dot(P[0], P[1], pinR * (isHub ? 1.3 : on ? 1.15 : 0.9), rgba(rgb, (on || isHub ? 1 : 0.7) * a));
          if (on) {
            const pulse = still ? 0.4 : ((time - w.drawFrom) % 1800) / 1800;
            ring(P[0], P[1], pinR * (1.8 + pulse * 3.4), rgba(rgb, (1 - pulse) * 0.85 * a), 1.6);
          }
          ctx.font = `800 ${Math.round(Math.max(12, Math.min(15, r / 80)))}px Roboto, system-ui, sans-serif`;
          ctx.textBaseline = "middle";
          ctx.textAlign = "center";
          const below = p.id === "BD" || p.id === "LK" || p.id === "MV";
          const ly = P[1] + (below ? pinR * 4.2 : -pinR * 3.8);
          // A halo in the map colour keeps the code legible over the dots.
          ctx.lineWidth = 4;
          ctx.lineJoin = "round";
          ctx.strokeStyle = rgba(MAP, 0.9 * a);
          ctx.strokeText(p.id, P[0], ly);
          ctx.fillStyle = on || isHub ? rgba(WHITE, a) : rgba(rgb, 0.85 * a);
          ctx.fillText(p.id, P[0], ly);
          ctx.textAlign = "start";
        });
        globeHits.set(w.id, hits);
      }

      // Home (Kolkata) beats in every window except the close-up, where India is the hub.
      if (mode !== "hub") {
        project(home[0], home[1], home[2], pose.cx, pose.cy, pose.r);
        if (P[2] > 0.05) {
          const pulse = still ? 0.5 : (time % 2200) / 2200;
          ring(P[0], P[1], pinR + pulse * Math.max(12, r / 16), rgba(rgb, (1 - pulse) * 0.75 * a), 1.5);
          dot(P[0], P[1], pinR * 1.1, rgba(rgb, a));
        }
      }
    }

    function drawGlobe(pose: Pose, rgb: RGB) {
      if (!ctx) return;
      const { cx, cy, r, alpha } = pose;
      if (cx + r * 1.3 < 0 || cx - r * 1.3 > W || cy + r * 1.3 < 0 || cy - r * 1.3 > H) return;
      const glow = ctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.22);
      glow.addColorStop(0, rgba(rgb, 0.1 * alpha));
      glow.addColorStop(1, rgba(rgb, 0));
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.22, 0, Math.PI * 2);
      ctx.fill();
      ring(cx, cy, r, rgba(rgb, 0.22 * alpha), 1);
      drawDots(land, landN, pose, rgb, alpha * (1 - pose.detail * 0.15), pose.detail);
      if (pose.detail > 0.02) drawDots(region, regionN, pose, rgb, alpha * pose.detail, 0);
    }

    // ---------------------------------------------------------------- frame
    const CANVAS_BOX = { left: 0, top: 0, width: 0, height: 0 };
    let lastTime = 0;
    let lastEnv = "";
    let running = false;

    const frame = (nowMs: number) => {
      const time = nowMs;
      const dt = lastTime ? Math.min(0.064, (time - lastTime) / 1000) : 0.016;
      lastTime = time;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const c = canvas.getBoundingClientRect();
      CANVAS_BOX.left = c.left;
      CANVAS_BOX.top = c.top;
      CANVAS_BOX.width = c.width;
      CANVAS_BOX.height = c.height;

      // Spin inertia and pointer easing.
      if (!globeSpin.dragging && Math.abs(globeSpin.velocity) > 0.01) {
        globeSpin.lon += globeSpin.velocity * dt;
        globeSpin.velocity *= Math.exp(-dt * 2.2);
      }
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3);

      // Weight of each visible window around the reading line.
      const focusY = vh * 0.55;
      const band = vh * 0.55;
      // The ground colour switches earlier and faster than the globe moves, so a
      // scene's text never sits on the other scene's colour for long.
      const envY = vh * 0.86;
      const envBand = vh * 0.3;
      const live: { w: Live; rect: Box; spec: PoseSpec; weight: number; envWeight: number; area: number }[] = [];
      for (const w of windows) {
        if (!w.visible) continue;
        const rr = w.el.getBoundingClientRect();
        const rect = { left: rr.left, top: rr.top, width: rr.width, height: rr.height };
        const sr = w.slot?.getBoundingClientRect();
        const slot = sr ? { left: sr.left, top: sr.top, width: sr.width, height: sr.height } : null;
        const state = getGlobeState(w.id);
        const focusAt = state.focus ? w.def.pins[state.focus] ?? null : null;
        const spec = w.def.pose({ vw, vh, rect, slot, time }, focusAt);
        const weight = smooth((focusY - rect.top) / band + 0.5) * smooth((rect.top + rect.height - focusY) / band + 0.5);
        const envWeight = smooth((envY - rect.top) / envBand + 0.5) * smooth((rect.top + rect.height - envY) / envBand + 0.5);
        const area = Math.max(0, Math.min(vh, rect.top + rect.height) - Math.max(0, rect.top));
        // Camera easing per window: drifting windows keep turning, focused ones glide to their pin.
        const drift = still ? 0 : (w.def.drift ?? 0);
        w.cam.drift += drift * dt;
        const spin = w.def.spin ? globeSpin.lon : 0;
        const targetLat = spec.view[0];
        const targetLon = spec.view[1] + w.cam.drift + spin;
        if (!w.cam.ready || still) {
          w.cam.lat = targetLat;
          w.cam.lon = targetLon;
          w.cam.ready = true;
        } else {
          const k = 1 - Math.exp(-dt / (w.def.spin ? 0.12 : 0.55));
          w.cam.lat += (targetLat - w.cam.lat) * k;
          w.cam.lon += dLon(w.cam.lon, targetLon) * k;
        }
        live.push({ w, rect, spec, weight, envWeight, area });
      }

      let total = live.reduce((s, l) => s + l.weight, 0);
      let envTotal = live.reduce((s, l) => s + l.envWeight, 0);
      if (live.length && (total < 0.001 || envTotal < 0.001)) {
        const best = live.reduce((a, b) => (b.area > a.area ? b : a));
        if (total < 0.001) {
          best.weight = 1;
          total = 1;
        }
        if (envTotal < 0.001) {
          best.envWeight = 1;
          envTotal = 1;
        }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (!live.length || total < 0.001) {
        running = false;
        return;
      }

      // Each window's ground is painted inside its own box, so a seam between two
      // windows is a crisp edge that moves with the page (like the opaque scenes)
      // and text never sits on the neighbour's colour. Sheets keep their shoulders.
      for (const l of live) {
        const x = l.rect.left - CANVAS_BOX.left;
        const y = l.rect.top - CANVAS_BOX.top;
        const bottom = Math.min(y + l.rect.height, H + 2);
        if (bottom <= Math.max(y, -2)) continue;
        ctx.fillStyle = `rgb(${l.spec.env[0]},${l.spec.env[1]},${l.spec.env[2]})`;
        let rad = 0;
        if (l.w.sheet && sheetRadius > 0) {
          const p = parseFloat(l.w.sheet.style.getPropertyValue("--sheet-p"));
          rad = sheetRadius * (Number.isFinite(p) ? p : 1);
        }
        if (rad > 0.5 && y > -rad && typeof ctx.roundRect === "function") {
          ctx.beginPath();
          ctx.roundRect(x, y, l.rect.width, bottom - y, [rad, rad, 0, 0]);
          ctx.fill();
        } else {
          const top = Math.max(y, -2);
          ctx.fillRect(x, top, l.rect.width, bottom - top);
        }
        const pn = l.spec.panel;
        if (pn) {
          ctx.fillStyle = rgba(MAP, 1);
          ctx.beginPath();
          if (typeof ctx.roundRect === "function") ctx.roundRect(pn.left - CANVAS_BOX.left, pn.top - CANVAS_BOX.top, pn.width, pn.height, pn.radius);
          else ctx.rect(pn.left - CANVAS_BOX.left, pn.top - CANVAS_BOX.top, pn.width, pn.height);
          ctx.fill();
        }
      }

      // Blend the poses (positions are scroll-locked; rotation is already eased per window).
      const primary = live.reduce((a, b) => (b.weight > a.weight ? b : a));
      const pose: Pose = { cx: 0, cy: 0, r: 0, lat: 0, lon: primary.w.cam.lon, env: [0, 0, 0], tone: 0, alpha: 0, clip: null, detail: 0 };
      let envR = 0;
      let envG = 0;
      let envB = 0;
      let clipW = 0;
      const clip = { left: 0, top: 0, width: 0, height: 0, radius: 0 };
      const full = { left: CANVAS_BOX.left, top: CANVAS_BOX.top, width: CANVAS_BOX.width, height: CANVAS_BOX.height, radius: 0 };
      for (const l of live) {
        const k = l.weight / total;
        pose.cx += l.spec.cx * k;
        pose.cy += l.spec.cy * k;
        pose.r += l.spec.r * k;
        pose.lat += l.w.cam.lat * k;
        if (l !== primary) pose.lon += dLon(primary.w.cam.lon, l.w.cam.lon) * k;
        const e = l.envWeight / envTotal;
        envR += l.spec.env[0] * e;
        envG += l.spec.env[1] * e;
        envB += l.spec.env[2] * e;
        pose.tone += l.spec.tone * e;
        pose.alpha += l.spec.alpha * k;
        pose.detail += l.spec.detail * k;
        const cb = l.spec.clip ?? full;
        clip.left += cb.left * k;
        clip.top += cb.top * k;
        clip.width += cb.width * k;
        clip.height += cb.height * k;
        clip.radius += (l.spec.clip ? l.spec.clip.radius : 0) * k;
        if (l.spec.clip) clipW += k;
      }
      if (fine && !still) {
        pose.lon += pointer.x * 5;
        pose.lat -= pointer.y * 3;
      }
      // Viewport px → canvas px (the sticky box can sit below the header at the very top).
      pose.cx -= CANVAS_BOX.left;
      pose.cy -= CANVAS_BOX.top;
      setCamera(pose.lat, pose.lon);

      const envColor = `rgb(${envR | 0},${envG | 0},${envB | 0})`;
      if (envColor !== lastEnv) {
        env.style.backgroundColor = envColor;
        lastEnv = envColor;
      }

      const rgb = mixRGB(TEAL, MINT, pose.tone);
      if (clipW > 0.001) {
        const x = clip.left - CANVAS_BOX.left;
        const y = clip.top - CANVAS_BOX.top;
        ctx.save();
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") ctx.roundRect(x, y, clip.width, clip.height, clip.radius);
        else ctx.rect(x, y, clip.width, clip.height);
        ctx.clip();
      }
      drawGlobe(pose, rgb);
      for (const l of live) drawOverlay(l.w, pose, rgb, pose.alpha * (l.weight / total), time);
      if (clipW > 0.001) ctx.restore();
    };

    const tick = () => {
      if (!running) return;
      frame(performance.now());
    };
    let queued = 0;
    const wake = () => {
      if (still) {
        // Without motion the globe is only redrawn when the page moves.
        if (!queued)
          queued = requestAnimationFrame(() => {
            queued = 0;
            frame(performance.now());
          });
        return;
      }
      if (running) return;
      running = true;
      lastTime = 0;
    };

    build();
    resize();
    if (!still) gsap.ticker.add(tick);
    const onScroll = () => {
      if (still) wake();
      else if (!running) wake();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const onRefresh = () => {
      build();
      wake();
    };
    ScrollTrigger.addEventListener("refresh", onRefresh);
    const onVisibility = () => {
      if (!document.hidden) wake();
    };
    document.addEventListener("visibilitychange", onVisibility);
    const offChange = onGlobeChange(wake);
    wake();

    return () => {
      cancelAnimationFrame(queued);
      gsap.ticker.remove(tick);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      document.removeEventListener("visibilitychange", onVisibility);
      offChange();
      globeHits.clear();
      globeSpin.lon = 0;
      globeSpin.velocity = 0;
      globeSpin.dragging = false;
    };
  }, []);

  return (
    <div ref={stageRef} aria-hidden className="ody-stage">
      <div className="ody-stage-sticky">
        <div ref={envRef} className="ody-stage-env" />
        <canvas ref={canvasRef} className="ody-stage-canvas" />
      </div>
    </div>
  );
}
