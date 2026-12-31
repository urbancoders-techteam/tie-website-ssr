"use client";

import { useEffect } from "react";
import { stageBus } from "./stageBus";

/**
 * Cinema stage: the homepage stops being a long page and plays like a film.
 *
 * `.hx-stage` (inside the tall `.hx-track`) sticks under the site header and
 * fills the screen. Every `[data-scene]` inside it is laid on top of the
 * others; native scrolling only moves a playhead along a timeline, and each
 * scene arrives with its own camera move (its `data-scene` value):
 *
 *   window  the old scene rushes into an aircraft window that opens onto it
 *   deck    rises from below, tilted, onto a scene that sinks back
 *   iris    opens as a growing circle from the centre of the screen
 *   doors   splits open from the centre line
 *   slide   pans in sideways (data-from="left" for the other side)
 *   fly     emerges from depth while the old scene flies past the camera
 *   wipe    sweeps up behind a slanted edge
 *
 * A scene taller than the screen pans through its content before the next
 * cut. The visuals ease after the native scroll position, which keeps
 * scrolling, the scrollbar, keyboard and assistive tech native while the
 * picture glides like video. Off for reduced motion and without JS (the page
 * is then the normal, fully readable flow).
 */

type Geo = {
  /** Scene width. */
  W: number;
  /** Stage (screen) height. */
  S: number;
  /** Scene height. */
  h: number;
  /** Top of the visible part, in the scene's own coordinates. */
  y0: number;
};
type Look = {
  transform?: string;
  clip?: string;
  opacity?: number;
  shade?: number;
  /** Paint above the scene that is arriving. */
  onTop?: boolean;
};
type Fx = {
  /** Length of the cut, in screen heights of scroll. */
  length: number;
  enter: (p: number, g: Geo) => Look;
  leave: (p: number, g: Geo) => Look;
};

const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const easeInOut = (p: number) =>
  p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);

/** inset() clip with every side kept inside the box. */
const insetClip = (
  top: number,
  right: number,
  bottom: number,
  left: number,
  radius = 0,
) =>
  `inset(${Math.max(0, top)}px ${Math.max(0, right)}px ${Math.max(0, bottom)}px ${Math.max(0, left)}px${radius > 0.5 ? ` round ${radius}px` : ""})`;

/** Clip to the visible part of a scene with rounded corners. */
const roundedView = (g: Geo, radius: number) =>
  radius < 0.5 ? "none" : insetClip(g.y0, 0, g.h - g.y0 - g.S, 0, radius);

/** Shared aircraft-window geometry (screen coordinates), used by the bezel. */
export function windowRect(p: number, W: number, S: number) {
  const w0 = Math.min(W * 0.2, 230);
  const h0 = Math.min(w0 * 1.45, S * 0.6);
  const w = lerp(w0, W, p);
  const h = lerp(h0, S, p);
  return {
    x: (W - w) / 2,
    y: (S - h) / 2,
    w,
    h,
    r: lerp(w0 / 2, 0, p),
  };
}

const FX: Record<string, Fx> = {
  window: {
    length: 1.1,
    enter(p, g) {
      const s = lerp(1.3, 1, p);
      const rect = windowRect(p, g.W, g.S);
      // The clip is drawn in the scene's own (pre-scale) coordinates.
      const w = rect.w / s;
      const h = rect.h / s;
      const left = (g.W - w) / 2;
      const top = g.y0 + (g.S - h) / 2;
      return {
        transform: `scale(${s})`,
        clip:
          p >= 0.999
            ? "none"
            : insetClip(top, left, g.h - top - h, left, rect.r / s),
      };
    },
    leave(p) {
      return { transform: `scale(${1 + easeInOut(p) * 2.1})`, shade: p * 0.3 };
    },
  },
  deck: {
    length: 0.8,
    enter(p, g) {
      return {
        transform: `perspective(1600px) translate3d(0, ${(1 - p) * g.S}px, 0) rotateX(${(1 - p) * 22}deg)`,
        clip: roundedView(g, (1 - p) * 40),
      };
    },
    leave(p, g) {
      return {
        transform: `translate3d(0, ${-p * 40}px, 0) scale(${1 - p * 0.12})`,
        clip: roundedView(g, p * 32),
        shade: p * 0.7,
      };
    },
  },
  iris: {
    length: 0.9,
    enter(p, g) {
      const s = lerp(1.25, 1, p);
      const radius = (Math.hypot(g.W, g.S) / 2) * p * 1.02;
      return {
        transform: `scale(${s})`,
        clip:
          p >= 0.999
            ? "none"
            : `circle(${radius / s}px at ${g.W / 2}px ${g.y0 + g.S / 2}px)`,
      };
    },
    leave(p) {
      return { transform: `scale(${1 - p * 0.08})`, shade: p * 0.75 };
    },
  },
  doors: {
    length: 0.8,
    enter(p, g) {
      const s = lerp(1.12, 1, p);
      const side = ((1 - p) * g.W) / 2 / s;
      return {
        transform: `scale(${s})`,
        clip:
          p >= 0.999 ? "none" : insetClip(g.y0, side, g.h - g.y0 - g.S, side),
      };
    },
    leave(p) {
      return { transform: `scale(${1 - p * 0.06})`, shade: p * 0.7 };
    },
  },
  slide: {
    length: 0.8,
    enter(p, g) {
      return {
        transform: `perspective(1800px) translate3d(${(1 - p) * g.W}px, 0, 0) rotateY(${(1 - p) * -14}deg)`,
        clip: roundedView(g, (1 - p) * 36),
      };
    },
    leave(p, g) {
      return {
        transform: `translate3d(${-p * g.W * 0.3}px, 0, 0) scale(${1 - p * 0.06})`,
        shade: p * 0.65,
      };
    },
  },
  "slide-left": {
    length: 0.8,
    enter(p, g) {
      return {
        transform: `perspective(1800px) translate3d(${-(1 - p) * g.W}px, 0, 0) rotateY(${(1 - p) * 14}deg)`,
        clip: roundedView(g, (1 - p) * 36),
      };
    },
    leave(p, g) {
      return {
        transform: `translate3d(${p * g.W * 0.3}px, 0, 0) scale(${1 - p * 0.06})`,
        shade: p * 0.65,
      };
    },
  },
  fly: {
    length: 0.8,
    enter(p, g) {
      return {
        transform: `scale(${lerp(0.55, 1, p)})`,
        opacity: clamp(p * 1.8),
        clip: roundedView(g, (1 - p) * 44),
      };
    },
    leave(p) {
      return {
        transform: `scale(${1 + p * 0.75})`,
        opacity: 1 - easeOut(p),
        onTop: true,
      };
    },
  },
  wipe: {
    length: 0.8,
    enter(p, g) {
      const edge = g.y0 + lerp(g.S * 1.35, 0, p);
      const slant = lerp(g.S * 0.35, 0, p);
      return {
        transform: `translate3d(0, ${(1 - p) * 120}px, 0)`,
        clip:
          p >= 0.999
            ? "none"
            : `polygon(0 ${edge}px, ${g.W}px ${edge - slant}px, ${g.W}px ${g.h + 200}px, 0 ${g.h + 200}px)`,
      };
    },
    leave(p, g) {
      return {
        transform: `translate3d(0, ${-p * g.S * 0.3}px, 0)`,
        shade: p * 0.7,
      };
    },
  },
};

/** Cheaper cuts for low-power devices: transforms only, no animated clips. */
const LITE_SWAP: Record<string, string> = {
  window: "fly",
  iris: "fly",
  doors: "deck",
  wipe: "deck",
};

type Scene = {
  el: HTMLElement;
  fx: Fx;
  scrollers: HTMLElement[];
  /** Wide rows that pan sideways ([data-pan-x]), and how far. */
  rows: HTMLElement[];
  xRoom: number;
  /** Scroll spent on the sideways pan (it moves faster than the scroll). */
  xLen: number;
  /** Vertical pan reached before the sideways pan (centres the row). */
  xAt: number;
  /** Content height, the padding the engine adds excluded. */
  content: number;
  mode: "pan" | "fill" | "card" | null;
  pad: number;
  h: number;
  pan: number;
  inStart: number;
  inLen: number;
  /** Where its pan starts (after the cut settles). */
  panStart: number;
  /** When the next scene's cut begins. */
  end: number;
  state: "live" | "below" | "above" | null;
};

const SETTLE = 0.08; // screen heights of stillness after a cut
const HOLD = 0.3; // screen heights before the next cut
const CARD_BELOW = 0.62; // shorter scenes float as a card

export default function CinemaStage() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".home-xp");
    const track = root?.querySelector<HTMLElement>(".hx-track");
    const stage = track?.querySelector<HTMLElement>(".hx-stage");
    if (!root || !track || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lite = root.dataset.lite === "true";
    const chrome = document.querySelector<HTMLElement>(
      "[data-site-sticky-chrome]",
    );
    const bezel = stage.querySelector<HTMLElement>(".hx-porthole");

    // Which scene is on screen in the normal flow, so the film can open there.
    const flowScenes = Array.from(
      stage.querySelectorAll<HTMLElement>(":scope > [data-scene]"),
    );
    const headerNow = chrome?.getBoundingClientRect().height ?? 0;
    let resumeIndex = 0;
    flowScenes.forEach((el, index) => {
      if (el.getBoundingClientRect().top <= headerNow + 40) resumeIndex = index;
    });

    const scenes: Scene[] = flowScenes.map((el) => {
      const type = el.dataset.scene || "deck";
      const fxName = lite ? (LITE_SWAP[type] ?? type) : type;
      return {
        el,
        fx: FX[fxName] ?? FX.deck,
        scrollers: Array.from(
          el.querySelectorAll<HTMLElement>("[data-scroll]"),
        ).concat(el.hasAttribute("data-scroll") ? [el] : []),
        rows: Array.from(el.querySelectorAll<HTMLElement>("[data-pan-x]")),
        xRoom: 0,
        xLen: 0,
        xAt: 0,
        content: 0,
        mode: null,
        pad: 0,
        h: 0,
        pan: 0,
        inStart: 0,
        inLen: 0,
        panStart: 0,
        end: 0,
        state: null,
      };
    });
    if (!scenes.length) return;

    const prevRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    root.setAttribute("data-cinema", "");

    /* ---------------- Layout: the timeline ---------------- */
    let W = 0;
    let S = 0;
    let header = 0;
    let trackStart = 0;
    let total = 0;

    const sceneBackground = (el: HTMLElement) => {
      let node: Element | null = el;
      for (let depth = 0; node && depth < 3; depth++) {
        const color = getComputedStyle(node).backgroundColor;
        if (color && color !== "transparent" && !color.endsWith(", 0)"))
          return color;
        node = node.firstElementChild;
      }
      return "#ffffff";
    };

    const layout = () => {
      header = chrome?.getBoundingClientRect().height ?? 0;
      root.style.setProperty("--hx-header", `${header}px`);
      W = stage.clientWidth;
      S = stage.clientHeight;
      if (!S) return;

      // Keep the same moment of the same scene across a re-layout, but only
      // while the film is playing (not once the visitor is in the footer).
      const playhead = window.scrollY - trackStart;
      const before =
        total > 0 && playhead >= 0 && playhead < total - 1
          ? position(playhead)
          : null;

      let t = 0;
      scenes.forEach((scene, index) => {
        const { el } = scene;
        scene.content = Math.max(0, el.offsetHeight - scene.pad * 2);
        const ratio = scene.content / S;
        const mode: Scene["mode"] =
          ratio >= 1 ? "pan" : ratio >= CARD_BELOW ? "fill" : "card";
        if (mode !== scene.mode) {
          scene.mode = mode;
          el.dataset.mode = mode;
        }
        const pad = mode === "fill" ? Math.floor((S - scene.content) / 2) : 0;
        if (pad !== scene.pad) {
          scene.pad = pad;
          el.style.paddingTop = el.style.paddingBottom = pad ? `${pad}px` : "";
        }
        if (!el.style.background) el.style.background = sceneBackground(el);
        scene.h = scene.content + pad * 2;
        scene.pan = Math.max(0, scene.h - S);
        scene.inStart = t;
        scene.inLen = index === 0 ? 0 : scene.fx.length * S;
        scene.panStart = t + scene.inLen + SETTLE * S;
        scene.xRoom = 0;
        scene.xAt = 0;
        scene.rows.forEach((row) => {
          scene.xRoom = Math.max(
            scene.xRoom,
            row.scrollWidth - row.clientWidth,
          );
          let offset = 0;
          for (
            let node: HTMLElement | null = row;
            node && node !== el;
            node = node.offsetParent as HTMLElement | null
          )
            offset += node.offsetTop;
          scene.xAt = clamp(
            offset + row.offsetHeight / 2 - S / 2,
            0,
            scene.pan,
          );
        });
        scene.xLen = scene.xRoom * 0.55;
        scene.end = scene.panStart + scene.pan + scene.xLen + HOLD * S;
        t = scene.end;
      });
      total = t;
      track.style.height = `${total + S}px`;
      trackStart = track.getBoundingClientRect().top + window.scrollY - header;

      if (before) {
        const scene = scenes[before.index];
        const t2 = scene.inStart + before.offset;
        const shift = t2 - playhead;
        if (Math.abs(shift) > 1) {
          current += shift;
          target = t2;
          window.scrollTo({ top: trackStart + t2, behavior: "instant" });
        }
      }
      render(current);
      publish(true);
    };

    /** Scene index and offset into it at playhead t. */
    function position(t: number) {
      if (!total) return null;
      let index = 0;
      scenes.forEach((scene, i) => {
        if (t >= scene.inStart) index = i;
      });
      return { index, offset: t - scenes[index].inStart };
    }

    /* ---------------- Rendering one frame ---------------- */
    const hide = (scene: Scene, below: boolean) => {
      const state = below ? "below" : "above";
      if (scene.state === state) return;
      scene.state = state;
      delete scene.el.dataset.live;
      // Parked just below the stage: out of view (so reveals wait for the
      // cut) but near enough for lazy images to be ready.
      scene.el.style.transform = below
        ? `translate3d(0, ${S + 60}px, 0)`
        : "translate3d(0, -100%, 0)";
      scene.el.style.clipPath = "";
      scene.el.style.opacity = "";
    };

    let bezelOn = false;
    const render = (t: number) => {
      stage.style.setProperty("--t", (total ? t / total : 0).toFixed(4));
      let bezelP = -1;

      scenes.forEach((scene, i) => {
        const next = scenes[i + 1];
        const enter =
          i === 0 ? 1 : clamp((t - scene.inStart) / (scene.inLen || 1));
        const leave = next ? clamp((t - next.inStart) / next.inLen) : 0;
        if ((i > 0 && t <= scene.inStart) || leave >= 1) {
          hide(scene, i > 0 && t <= scene.inStart);
          return;
        }

        // Vertical pan to the wide row, sideways along it, then the rest.
        const local = t - scene.panStart;
        const pan =
          local <= scene.xAt
            ? clamp(local, 0, scene.xAt)
            : local <= scene.xAt + scene.xLen
              ? scene.xAt
              : clamp(local - scene.xLen, scene.xAt, scene.pan);
        const xP = scene.xLen ? clamp((local - scene.xAt) / scene.xLen) : 0;
        // Floating cards drift gently so the shot never freezes.
        const drift =
          scene.mode === "card"
            ? lerp(
                16,
                -16,
                clamp(
                  (t - scene.inStart - scene.inLen) /
                    (scene.end - scene.inStart - scene.inLen || 1),
                ),
              )
            : 0;
        const cardY = scene.mode === "card" ? (S - scene.h) / 2 : 0;
        const y0 = pan - cardY;
        const g: Geo = { W: scene.el.offsetWidth || W, S, h: scene.h, y0 };

        let look: Look = {};
        if (enter < 1) look = scene.fx.enter(easeInOut(enter), g);
        else if (leave > 0) look = next.fx.leave(easeInOut(leave), g);
        if (enter < 1 && scene.fx === FX.window) bezelP = easeInOut(enter);

        const el = scene.el;
        if (scene.state !== "live") {
          scene.state = "live";
          el.dataset.live = "";
        }
        el.style.transformOrigin = `50% ${Math.round(y0 + S / 2)}px`;
        el.style.transform = `translate3d(0, ${(-y0 + drift).toFixed(1)}px, 0) ${look.transform ?? ""}`;
        el.style.clipPath = look.clip && look.clip !== "none" ? look.clip : "";
        el.style.opacity =
          look.opacity === undefined ? "" : String(look.opacity);
        el.style.zIndex = String(look.onTop ? 50 : i + 1);
        el.style.setProperty("--shade", (look.shade ?? 0).toFixed(3));

        // Existing scroll-driven details follow the scene instead of the page.
        const life = clamp(
          (t - scene.inStart) /
            ((next ? next.inStart + next.inLen : scene.end) - scene.inStart ||
              1),
        );
        scene.scrollers.forEach((node) => {
          node.style.setProperty("--p", life.toFixed(4));
          node.style.setProperty("--enter", enter.toFixed(4));
          node.style.setProperty("--exit", leave.toFixed(4));
        });

        // Wide rows inside the scene (destination cards) pan sideways.
        if (scene.xRoom)
          scene.rows.forEach((row) => {
            row.scrollLeft = Math.round(
              (row.scrollWidth - row.clientWidth) * easeInOut(xP),
            );
          });
      });

      // The aircraft window bezel around the "window" cut.
      if (bezel) {
        if (bezelP >= 0 && bezelP < 0.995) {
          const rect = windowRect(bezelP, W, S);
          bezel.style.display = "block";
          bezel.style.transform = `translate3d(${rect.x}px, ${rect.y}px, 0)`;
          bezel.style.width = `${rect.w}px`;
          bezel.style.height = `${rect.h}px`;
          bezel.style.borderRadius = `${rect.r}px`;
          bezel.style.setProperty("--bz", bezelP.toFixed(3));
          bezelOn = true;
        } else if (bezelOn) {
          bezel.style.display = "none";
          bezelOn = false;
        }
      }
    };

    /* ---------------- Playhead: eases after the native scroll ---------------- */
    let current = Math.max(0, window.scrollY - trackStart);
    let target = current;
    let frame = 0;
    let last = 0;
    const frozen = () => document.body.style.position === "fixed";

    const tick = (now: number) => {
      frame = 0;
      if (frozen()) return;
      target = clamp(window.scrollY - trackStart, 0, total);
      const dt = last ? Math.min(64, now - last) : 16.7;
      last = now;
      const k = 1 - Math.pow(1 - 0.1, dt / 16.7);
      const gap = target - current;
      current = Math.abs(gap) < 0.4 ? target : current + gap * k;
      render(current);
      publish(false);
      if (current !== target) frame = requestAnimationFrame(tick);
      else last = 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    /* ---------------- Talking to the rail ---------------- */
    let sentActive = -1;
    let sentProgress = -1;
    const activeIndex = (t: number) => {
      let index = 0;
      scenes.forEach((scene, i) => {
        if (i === 0 || t >= scene.inStart + scene.inLen * 0.5) index = i;
      });
      return index;
    };
    const sceneOf = (id: string) => {
      const owner = document.getElementById(id)?.closest("[data-scene]");
      return scenes.findIndex((scene) => scene.el === owner);
    };
    const publish = (force: boolean) => {
      const active = activeIndex(current);
      const progress = total ? Math.round((current / total) * 1000) / 1000 : 0;
      if (!force && active === sentActive && progress === sentProgress) return;
      sentActive = active;
      sentProgress = progress;
      stageBus.publish({
        t: current,
        total,
        active,
        sceneOf,
        arrival: (index) => {
          const scene = scenes[index];
          return scene ? scene.inStart + scene.inLen * 0.5 : 0;
        },
      });
    };

    const playheadFor = (index: number, within = 0) => {
      const scene = scenes[index];
      return trackStart + scene.inStart + scene.inLen + within;
    };
    stageBus.setGoTo((id, smooth) => {
      const index = sceneOf(id);
      if (index < 0) return false;
      window.scrollTo({
        top: playheadFor(index, 1),
        behavior: smooth ? "smooth" : "instant",
      });
      return true;
    });

    // Keyboard focus inside a scene that is not on screen: cut to it, and
    // pan a tall scene to the focused element.
    const onFocus = (event: FocusEvent) => {
      const el = event.target as HTMLElement | null;
      if (!el?.matches?.(":focus-visible")) return;
      const owner = el.closest<HTMLElement>("[data-scene]");
      const index = scenes.findIndex((scene) => scene.el === owner);
      if (index < 0) return;
      const scene = scenes[index];
      let offset = 0;
      for (
        let node: HTMLElement | null = el;
        node && node !== owner;
        node = node.offsetParent as HTMLElement | null
      )
        offset += node.offsetTop;
      const pan = clamp(offset - S * 0.35, 0, scene.pan);
      const top = playheadFor(index) + SETTLE * S + pan;
      const shown =
        activeIndex(current) === index &&
        Math.abs(current - (top - trackStart)) < S * 0.4;
      // After the browser's own scroll-into-view, which knows nothing of
      // the film.
      if (!shown)
        requestAnimationFrame(() =>
          window.scrollTo({ top, behavior: "instant" }),
        );
    };
    stage.addEventListener("focusin", onFocus);

    /* ---------------- Start ---------------- */
    const relayout = () => {
      if (!frozen()) layout();
    };
    let layoutFrame = 0;
    const scheduleLayout = () => {
      if (!layoutFrame)
        layoutFrame = requestAnimationFrame(() => {
          layoutFrame = 0;
          relayout();
        });
    };
    const resizeObserver = new ResizeObserver(scheduleLayout);
    scenes.forEach((scene) => resizeObserver.observe(scene.el));
    if (chrome) resizeObserver.observe(chrome);
    window.addEventListener("resize", scheduleLayout);
    window.addEventListener("scroll", wake, { passive: true });

    layout();
    // Open on the scene that was on screen (or the #hash it was asked for).
    const hashIndex = location.hash ? sceneOf(location.hash.slice(1)) : -1;
    const openAt = hashIndex >= 0 ? hashIndex : resumeIndex;
    current = target = openAt > 0 ? playheadFor(openAt, 1) - trackStart : 0;
    window.scrollTo({ top: trackStart + current, behavior: "instant" });
    render(current);
    publish(true);
    root.setAttribute("data-cinema-ready", "");

    // Warm up images in scenes that have not been shown yet.
    const warm = window.setTimeout(() => {
      stage
        .querySelectorAll<HTMLImageElement>('img[loading="lazy"]')
        .forEach((img) => {
          img.loading = "eager";
        });
    }, 2500);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(layoutFrame);
      window.clearTimeout(warm);
      resizeObserver.disconnect();
      window.removeEventListener("resize", scheduleLayout);
      window.removeEventListener("scroll", wake);
      stage.removeEventListener("focusin", onFocus);
      stageBus.setGoTo(null);
      stageBus.publish(null);
      history.scrollRestoration = prevRestoration;
      root.removeAttribute("data-cinema");
      root.removeAttribute("data-cinema-ready");
      track.style.height = "";
      scenes.forEach(({ el }) => {
        el.removeAttribute("data-live");
        el.removeAttribute("data-mode");
        [
          "transform",
          "transform-origin",
          "clip-path",
          "opacity",
          "z-index",
          "padding-top",
          "padding-bottom",
          "background",
        ].forEach((property) => el.style.removeProperty(property));
      });
    };
  }, []);

  return null;
}
