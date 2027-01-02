"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { requestTick, setVar, subscribe } from "./loop";

/**
 * The signature of the homepage: one continuous flight route.
 *
 * It takes off from the hero window (`[data-route-origin]`), runs down the
 * page margins, swoops across every seam between sections (`[data-leg]`),
 * checks in at a waypoint for each section and lands on the final call to
 * action (`[data-route-land]`). The flown part is drawn by scroll (and undrawn
 * when scrolling back); a small plane sits at its head, banks along the curve
 * and eases after fast scrolls. The faint dotted route ahead shows the journey
 * still to come.
 *
 * The geometry is computed from the live layout (re-measured on resize and
 * when late content loads), evaluated analytically, and applied in the shared
 * frame loop: no React state changes while scrolling. The route is decorative
 * (aria-hidden, no pointer events); the compact "flight strip" at the bottom
 * left is real navigation between the sections.
 */

type Pt = { x: number; y: number };
type Seg = {
  kind: "L" | "C";
  p0: Pt;
  c1: Pt;
  c2: Pt;
  p1: Pt;
  /** Range of the driving value (page y of the reading line) for this piece. */
  d0: number;
  d1: number;
  len: number;
  /** Cumulative arc length at evenly spaced t, for cubic pieces. */
  arc: number[];
};
type Waypoint = {
  id: string;
  label: string;
  x: number;
  y: number;
  side: "L" | "R";
};
type Geometry = {
  w: number;
  h: number;
  segs: Seg[];
  nodes: Waypoint[];
  plan: string;
};

const ARC_STEPS = 24;
/** Extra scroll distance spent rolling down the runway after touchdown. */
const RUNWAY_DRIVE = 170;
/** The plane follows the point of the route at this height of the viewport. */
const READ_LINE = 0.56;

function cubicAt(s: Seg, t: number): Pt {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return {
    x: a * s.p0.x + b * s.c1.x + c * s.c2.x + d * s.p1.x,
    y: a * s.p0.y + b * s.c1.y + c * s.c2.y + d * s.p1.y,
  };
}

function cubicTangent(s: Seg, t: number): Pt {
  const u = 1 - t;
  return {
    x:
      3 * u * u * (s.c1.x - s.p0.x) +
      6 * u * t * (s.c2.x - s.c1.x) +
      3 * t * t * (s.p1.x - s.c2.x),
    y:
      3 * u * u * (s.c1.y - s.p0.y) +
      6 * u * t * (s.c2.y - s.c1.y) +
      3 * t * t * (s.p1.y - s.c2.y),
  };
}

function line(p0: Pt, p1: Pt, d0 = p0.y, d1 = p1.y): Seg {
  return {
    kind: "L",
    p0,
    c1: p0,
    c2: p1,
    p1,
    d0,
    d1,
    len: Math.hypot(p1.x - p0.x, p1.y - p0.y),
    arc: [],
  };
}

function cubic(p0: Pt, c1: Pt, c2: Pt, p1: Pt): Seg {
  const seg: Seg = { kind: "C", p0, c1, c2, p1, d0: p0.y, d1: p1.y, len: 0, arc: [0] };
  let prev = p0;
  let total = 0;
  for (let i = 1; i <= ARC_STEPS; i += 1) {
    const pt = cubicAt(seg, i / ARC_STEPS);
    total += Math.hypot(pt.x - prev.x, pt.y - prev.y);
    seg.arc.push(total);
    prev = pt;
  }
  seg.len = total;
  return seg;
}

const pathOf = (s: Seg) =>
  s.kind === "L"
    ? `M${s.p0.x.toFixed(1)} ${s.p0.y.toFixed(1)}L${s.p1.x.toFixed(1)} ${s.p1.y.toFixed(1)}`
    : `M${s.p0.x.toFixed(1)} ${s.p0.y.toFixed(1)}C${s.c1.x.toFixed(1)} ${s.c1.y.toFixed(1)} ${s.c2.x.toFixed(1)} ${s.c2.y.toFixed(1)} ${s.p1.x.toFixed(1)} ${s.p1.y.toFixed(1)}`;

/** Where a segment is for driving value `d`: parameter t and drawn fraction. */
function locate(s: Seg, d: number) {
  const span = s.d1 - s.d0;
  if (s.kind === "L") {
    const t = span <= 0 ? 1 : Math.min(1, Math.max(0, (d - s.d0) / span));
    return { t, f: t };
  }
  // Cubic pieces are monotonic in y: bisect y(t) = d.
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 18; i += 1) {
    const mid = (lo + hi) / 2;
    if (cubicAt(s, mid).y < d) lo = mid;
    else hi = mid;
  }
  const t = (lo + hi) / 2;
  const at = t * ARC_STEPS;
  const i = Math.min(ARC_STEPS - 1, Math.floor(at));
  const arc = s.arc[i] + (s.arc[i + 1] - s.arc[i]) * (at - i);
  return { t, f: s.len > 0 ? arc / s.len : 1 };
}

function paddingTop(el: Element | null) {
  return el ? parseFloat(getComputedStyle(el).paddingTop) || 0 : 0;
}

function measure(root: HTMLElement): Geometry | null {
  const rootRect = root.getBoundingClientRect();
  const w = root.clientWidth;
  const h = root.offsetHeight;
  const legs = Array.from(root.querySelectorAll<HTMLElement>("[data-leg]"));
  if (!legs.length || w === 0) return null;

  // The route runs in the page margins, just outside the content column
  // (ContainerWrapper: max 1280px, 16/40/32px side padding).
  const edge = Math.max(0, (w - 1280) / 2);
  const pad = w >= 768 ? 32 : w >= 640 ? 40 : 16;
  const inset = w >= 1024 ? 30 : w >= 640 ? 14 : 9;
  const gx = Math.max(w >= 1024 ? 14 : 7, edge + pad - inset);
  const laneX = { L: gx, R: w - gx };
  const rel = (r: DOMRect) => ({
    top: r.top - rootRect.top,
    bottom: r.bottom - rootRect.top,
    left: r.left - rootRect.left,
    right: r.right - rootRect.left,
  });

  const sideOf = (leg: HTMLElement, i: number): "L" | "R" =>
    leg.dataset.legSide === "L" || leg.dataset.legSide === "R"
      ? leg.dataset.legSide
      : i % 2 === 0
        ? "R"
        : "L";

  const segs: Seg[] = [];
  const nodes: Waypoint[] = [];

  // Take-off: from the hero window out to the first lane.
  const firstSide = sideOf(legs[0], 0);
  const heroBox = rel(legs[0].getBoundingClientRect());
  const originEl = root.querySelector<HTMLElement>("[data-route-origin]");
  const originBox = originEl ? rel(originEl.getBoundingClientRect()) : null;
  const origin: Pt = originBox
    ? { x: (originBox.left + originBox.right) / 2, y: (originBox.top + originBox.bottom) / 2 }
    : { x: laneX[firstSide], y: heroBox.top + 80 };
  const footEl = legs[0].querySelector<HTMLElement>("[data-leg-foot]");
  const footTop = footEl ? rel(footEl.getBoundingClientRect()).top : heroBox.bottom;
  const joinY = Math.max(origin.y + 40, footTop - 14);
  let cur: Pt = { x: laneX[firstSide], y: joinY };
  segs.push(
    cubic(
      origin,
      { x: origin.x + (cur.x - origin.x) * 0.6, y: origin.y },
      { x: cur.x, y: origin.y + (joinY - origin.y) * 0.35 },
      cur,
    ),
  );
  let side = firstSide;

  legs.forEach((leg, i) => {
    if (i === 0) return;
    const box = rel(leg.getBoundingClientRect());
    const gap = Math.max(paddingTop(leg), paddingTop(leg.firstElementChild));
    const next = sideOf(leg, i);
    const zoneTop = box.top + 6;
    const zoneBottom = box.top + Math.max(34, Math.min(gap - 18, 150));
    if (zoneTop > cur.y) {
      segs.push(line(cur, { x: cur.x, y: zoneTop }));
      cur = { x: cur.x, y: zoneTop };
    }
    const end: Pt = { x: laneX[next], y: zoneBottom };
    if (next !== side) {
      const mid = (cur.y + end.y) / 2;
      segs.push(cubic(cur, { x: cur.x, y: mid }, { x: end.x, y: mid }, end));
    } else segs.push(line(cur, end));
    cur = end;
    side = next;
    const label = leg.dataset.legLabel;
    if (label && leg.id) nodes.push({ id: leg.id, label, x: cur.x, y: cur.y + 22, side });
  });

  // Touchdown: turn in toward the landing mark and roll down the runway.
  const landEl = root.querySelector<HTMLElement>("[data-route-land]");
  if (landEl) {
    const box = rel(landEl.getBoundingClientRect());
    // A marked runway (`[data-route-runway]`) is rolled along to its far end,
    // whichever way the layout puts it (beside the gate, or stacked below it).
    const strip = root.querySelector<HTMLElement>("[data-route-runway]");
    const rw = strip ? rel(strip.getBoundingClientRect()) : null;
    const dir = (box.left + box.right) / 2 >= cur.x ? 1 : -1;
    const ly = rw ? (rw.top + rw.bottom) / 2 : (box.top + box.bottom) / 2;
    const lx = rw
      ? dir > 0 ? rw.right - 18 : rw.left + 18
      : dir > 0 ? box.left - 6 : box.right + 6;
    const room = Math.abs(lx - cur.x);
    // Keep the turn-in tight enough to stay clear of what sits above the runway.
    const near = rw ? Math.max(0, dir > 0 ? rw.left - cur.x : cur.x - rw.right) : room;
    const r = Math.max(16, Math.min(140, room * 0.45, room, near + 48));
    if (ly - r > cur.y) {
      segs.push(line(cur, { x: cur.x, y: ly - r }));
      cur = { x: cur.x, y: ly - r };
    }
    const turnEnd = { x: cur.x + dir * r, y: ly };
    segs.push(
      cubic(cur, { x: cur.x, y: cur.y + r * 0.55 }, { x: turnEnd.x - dir * r * 0.55, y: ly }, turnEnd),
    );
    // Roll down the runway (only when there is runway to roll on).
    if (Math.abs(lx - turnEnd.x) > 8)
      segs.push(line(turnEnd, { x: lx, y: ly }, ly, ly + RUNWAY_DRIVE));
  } else {
    segs.push(line(cur, { x: cur.x, y: h - 40 }));
  }

  const plan = segs
    .map((s, i) => {
      const d = pathOf(s);
      return i === 0 ? d : d.replace(/^M[^LC]+/, "");
    })
    .join("");
  return { w, h, segs, nodes, plan };
}

function PlaneGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false">
      <path
        d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function FlightPath() {
  const hostRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const flownRefs = useRef<(SVGPathElement | null)[]>([]);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hudRef = useRef<HTMLElement>(null);
  const hudNumRef = useRef<HTMLElement>(null);
  const hudLabelRef = useRef<HTMLElement>(null);
  const geoRef = useRef<Geometry | null>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);
  const [open, setOpen] = useState(false);

  // Measure the route from the live layout, and again whenever it changes.
  useEffect(() => {
    const host = hostRef.current;
    const root = host?.closest<HTMLElement>(".home-xp");
    if (!host || !root) return;
    let frame = 0;
    let lastKey = "";
    const remeasure = () => {
      frame = 0;
      const next = measure(root);
      if (!next) return;
      const key = `${next.w}|${next.h}|${next.plan.length}|${next.plan.slice(-40)}|${next.nodes.map((n) => n.y | 0).join(",")}`;
      if (key === lastKey) return;
      lastKey = key;
      geoRef.current = next;
      setGeo(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(remeasure);
    };
    const ro = new ResizeObserver(schedule);
    ro.observe(root);
    root.querySelectorAll("[data-leg]").forEach((leg) => ro.observe(leg));
    const mo = new MutationObserver(schedule);
    mo.observe(root, { childList: true, subtree: true });
    window.addEventListener("load", schedule);
    document.fonts?.ready.then(schedule).catch(() => {});
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("load", schedule);
    };
  }, []);

  // Fly: draw the route up to the reading line and move the plane there.
  useEffect(() => {
    const host = hostRef.current;
    const root = host?.closest<HTMLElement>(".home-xp");
    if (!host || !root || !geo) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applied = new Float32Array(geo.segs.length).fill(-1);
    const passed = new Uint8Array(geo.nodes.length);
    const legs = geo.nodes.map((n) => document.getElementById(n.id));
    let rootTop = 0;
    let target = 0;
    let head = -1;
    let angle = 90;
    let current = -2;

    const pointer = { x: -1e4, y: -1e4 };
    let nearNode = -1;
    let nearPlane = false;

    const unsubscribe = subscribe({
      read() {
        rootTop = root.getBoundingClientRect().top + window.scrollY;
        target = window.scrollY + window.innerHeight * READ_LINE - rootTop;
      },
      write() {
        const segs = geo.segs;
        const first = segs[0];
        const last = segs[segs.length - 1];
        const lo = first.d0;
        const hi = last.d1;
        const goal = Math.min(hi, Math.max(lo, target));
        const still = reduced.matches;
        if (head < 0 || still) head = still ? hi : goal;
        else head += (goal - head) * 0.18;
        if (Math.abs(goal - head) < 0.4) head = goal;
        const moving = head !== goal;
        const d = head;

        // Drawn state of every piece; only changed pieces are touched.
        let at = segs.length - 1;
        for (let i = 0; i < segs.length; i += 1) {
          const s = segs[i];
          let f: number;
          if (d >= s.d1) f = 1;
          else if (d <= s.d0) f = 0;
          else f = locate(s, d).f;
          if (d >= s.d0 && d < s.d1) at = i;
          if (Math.abs(applied[i] - f) > 0.0005) {
            applied[i] = f;
            const path = flownRefs.current[i];
            if (path) path.style.strokeDashoffset = `${(s.len * (1 - f)).toFixed(1)}`;
          }
        }

        // Plane at the head, pointing along the route.
        const plane = planeRef.current;
        if (plane) {
          const s = segs[at];
          const { t } = locate(s, Math.min(s.d1, Math.max(s.d0, d)));
          const pt =
            s.kind === "L"
              ? { x: s.p0.x + (s.p1.x - s.p0.x) * t, y: s.p0.y + (s.p1.y - s.p0.y) * t }
              : cubicAt(s, t);
          const tan = s.kind === "L" ? { x: s.p1.x - s.p0.x, y: s.p1.y - s.p0.y } : cubicTangent(s, t);
          if (Math.hypot(tan.x, tan.y) > 0.01) {
            const want = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
            let delta = want - angle;
            while (delta > 180) delta -= 360;
            while (delta < -180) delta += 360;
            angle += delta * (still ? 1 : 0.25);
          }
          plane.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0) rotate(${(angle + 90).toFixed(1)}deg)`;
          plane.dataset.landed = d >= last.d0 ? "true" : "false";
          plane.dataset.idle = d <= lo + 1 ? "true" : "false";
          // Pointer close to the plane: it wobbles its wings.
          const py = pt.y + rootTop - window.scrollY;
          const near = Math.hypot(pointer.x - pt.x, pointer.y - py) < 70;
          if (near !== nearPlane) {
            nearPlane = near;
            plane.toggleAttribute("data-near", near);
          }
        }

        // Check in at each waypoint the plane has passed (and undo on the way back).
        let reachedIndex = -1;
        geo.nodes.forEach((node, i) => {
          const isPast = d >= node.y - 6 ? 1 : 0;
          if (isPast) reachedIndex = i;
          if (passed[i] === isPast) return;
          passed[i] = isPast;
          nodeRefs.current[i]?.toggleAttribute("data-passed", Boolean(isPast));
          legs[i]?.toggleAttribute("data-checked", Boolean(isPast));
        });

        // Flight strip: current leg and overall progress.
        const hud = hudRef.current;
        if (hud) {
          setVar(hud, "--route-p", ((d - lo) / Math.max(1, hi - lo)).toFixed(4));
          hud.dataset.show = target > lo + window.innerHeight * 0.35 ? "true" : "false";
          if (reachedIndex !== current) {
            current = reachedIndex;
            const node = geo.nodes[Math.max(0, reachedIndex)];
            if (hudNumRef.current)
              hudNumRef.current.textContent = String(Math.max(1, reachedIndex + 1)).padStart(2, "0");
            if (hudLabelRef.current && node) hudLabelRef.current.textContent = node.label;
          }
        }
        return moving;
      },
    });

    // Fine pointers: waypoints near the cursor peek their label early.
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX - root.getBoundingClientRect().left;
      pointer.y = event.clientY;
      const docY = event.clientY + window.scrollY - rootTop;
      let best = -1;
      geo.nodes.forEach((node, i) => {
        if (Math.abs(node.y - docY) < 80 && Math.abs(node.x - pointer.x) < 90) best = i;
      });
      if (best !== nearNode) {
        if (nearNode >= 0) nodeRefs.current[nearNode]?.removeAttribute("data-near");
        if (best >= 0) nodeRefs.current[best]?.setAttribute("data-near", "");
        nearNode = best;
      }
      requestTick();
    };
    if (fine.matches && !reduced.matches)
      window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      unsubscribe();
      window.removeEventListener("pointermove", onMove);
    };
  }, [geo]);

  // Close the section list with Escape or a click elsewhere.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        hudRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    const onDown = (event: PointerEvent) => {
      if (!hudRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const goTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    setOpen(false);
  }, []);

  return (
    <>
      <div ref={hostRef} className="fx-route" aria-hidden="true">
        {geo && (
          <>
            <svg
              className="fx-route-svg"
              width={geo.w}
              height={geo.h}
              viewBox={`0 0 ${geo.w} ${geo.h}`}
            >
              <path className="fx-route-plan" d={geo.plan} />
              {geo.segs.map((s, i) => (
                <path
                  key={i}
                  ref={(el) => {
                    flownRefs.current[i] = el;
                  }}
                  className="fx-route-flown"
                  d={pathOf(s)}
                  style={{
                    strokeDasharray: `${s.len.toFixed(1)} ${(s.len + 2).toFixed(1)}`,
                    strokeDashoffset: s.len.toFixed(1),
                  }}
                />
              ))}
            </svg>
            {geo.nodes.map((node, i) => (
              <div
                key={node.id}
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
                className="fx-node"
                data-side={node.side}
                style={{ transform: `translate3d(${node.x}px, ${node.y}px, 0)` }}
              >
                <i className="fx-node-ring" />
                <span className="fx-node-label">
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  {node.label}
                </span>
              </div>
            ))}
            <div ref={planeRef} className="fx-plane" data-idle="true">
              <span className="fx-plane-disc">
                <PlaneGlyph />
              </span>
            </div>
          </>
        )}
      </div>

      {geo && geo.nodes.length > 0 && (
        <nav ref={hudRef} className="fx-hud" aria-label="Homepage sections" data-open={open || undefined}>
          <button
            type="button"
            className="fx-hud-btn"
            aria-expanded={open}
            aria-controls="fx-hud-list"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="fx-hud-icon" aria-hidden>
              <PlaneGlyph />
            </span>
            <span className="fx-hud-count">
              <b ref={hudNumRef}>01</b>
              <span aria-hidden>/</span>
              {String(geo.nodes.length).padStart(2, "0")}
            </span>
            <span className="fx-hud-label" ref={hudLabelRef}>
              {geo.nodes[0].label}
            </span>
            <span className="fx-hud-bar" aria-hidden>
              <i />
            </span>
            <span className="sr-only">: show all sections</span>
          </button>
          <ol id="fx-hud-list" className="fx-hud-list" hidden={!open}>
            {geo.nodes.map((node, i) => (
              <li key={node.id}>
                <a
                  href={`#${node.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    goTo(node.id);
                  }}
                >
                  <b aria-hidden>{String(i + 1).padStart(2, "0")}</b>
                  {node.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </>
  );
}
