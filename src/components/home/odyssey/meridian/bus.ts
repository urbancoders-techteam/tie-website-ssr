/**
 * Tiny shared state between the homepage scenes and the Meridian globe.
 * Scenes write what they are showing (which pin is in focus); the stage reads
 * it every frame. Plain mutable data: writing never re-renders React.
 */
export type GlobeWindowId = "hero" | "voices" | "destinations" | "letter" | "mbbs" | "saarc" | "ticket" | "finale";

type WindowState = {
  /** Pin in focus (its id in the window's pin set), or null. */
  focus: string | null;
  /** Bumped whenever focus changes, so the route to it can redraw. */
  stamp: number;
};

const states = new Map<GlobeWindowId, WindowState>();
const listeners = new Set<() => void>();

/** The stage listens so it can redraw at once (it idles when nothing moves). */
export function onGlobeChange(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function getGlobeState(id: GlobeWindowId): WindowState {
  let s = states.get(id);
  if (!s) {
    s = { focus: null, stamp: 0 };
    states.set(id, s);
  }
  return s;
}

/** Point the globe at one pin of a window (null clears the focus). */
export function focusGlobe(id: GlobeWindowId, focus: string | null) {
  const s = getGlobeState(id);
  if (s.focus === focus) return;
  s.focus = focus;
  s.stamp += 1;
  listeners.forEach((cb) => cb());
}

/** Where each pin of a window was last drawn (viewport px), so a scene can hit-test clicks on the globe. */
export const globeHits = new Map<GlobeWindowId, { id: string; x: number; y: number }[]>();

/** Spin added by dragging the hero globe, in degrees (the stage eases it back to rest). */
export const globeSpin = { lon: 0, velocity: 0, dragging: false };
