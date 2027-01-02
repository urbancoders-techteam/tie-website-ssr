/**
 * One animation frame loop for the whole homepage.
 *
 * Every scroll-linked effect subscribes here instead of adding its own
 * listeners: there is one passive scroll listener, one resize listener and at
 * most one requestAnimationFrame per frame. Each frame runs every `read`
 * (layout reads) before any `write` (style writes), so effects never force
 * layout on each other. The loop stops while the tab is hidden and unbinds
 * itself when the last subscriber leaves (for example on route change).
 */
export type FrameTask = {
  /** Measure the page. Runs before every write of the same frame. */
  read?: () => void;
  /** Apply styles. Return `true` to ask for another frame (springs). */
  write?: () => boolean | void;
};

const tasks = new Set<FrameTask>();
let frame = 0;
let bound = false;

function run() {
  frame = 0;
  tasks.forEach((task) => task.read?.());
  let again = false;
  tasks.forEach((task) => {
    if (task.write?.()) again = true;
  });
  if (again) requestTick();
}

/** Ask for a frame (coalesced). Does nothing while the tab is hidden. */
export function requestTick() {
  if (frame || typeof document === "undefined" || document.hidden) return;
  frame = requestAnimationFrame(run);
}

function onVisibility() {
  if (document.hidden) {
    cancelAnimationFrame(frame);
    frame = 0;
  } else requestTick();
}

function bind() {
  bound = true;
  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", requestTick, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
}

function unbind() {
  bound = false;
  cancelAnimationFrame(frame);
  frame = 0;
  window.removeEventListener("scroll", requestTick);
  window.removeEventListener("resize", requestTick);
  document.removeEventListener("visibilitychange", onVisibility);
}

/** Run `task` on every frame that follows a scroll, resize or tick request. */
export function subscribe(task: FrameTask) {
  tasks.add(task);
  if (!bound) bind();
  requestTick();
  return () => {
    tasks.delete(task);
    if (tasks.size === 0 && bound) unbind();
  };
}

const written = new WeakMap<HTMLElement, Record<string, string>>();

/** Sets a custom property only when its value changed (avoids style work). */
export function setVar(el: HTMLElement, name: string, value: string) {
  let cache = written.get(el);
  if (!cache) written.set(el, (cache = {}));
  if (cache[name] === value) return;
  cache[name] = value;
  el.style.setProperty(name, value);
}

export const clamp01 = (value: number) =>
  value < 0 ? 0 : value > 1 ? 1 : value;
