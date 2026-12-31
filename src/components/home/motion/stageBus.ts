/**
 * Tiny channel between the homepage cinema stage and the UI that follows it
 * (the journey rail). While the stage runs, the page no longer scrolls in the
 * usual sense, so element positions say nothing about progress: the stage
 * publishes where the story is instead, and takes "go to" requests.
 */
export type StageState = {
  /** Playhead, in scroll pixels along the film. */
  t: number;
  /** Length of the film, in scroll pixels. */
  total: number;
  /** Where scene `index` counts as arrived, in scroll pixels. */
  arrival: (index: number) => number;
  /** Index of the scene that is on screen. */
  active: number;
  /** Scene index that contains each element id the rail asks about. */
  sceneOf: (id: string) => number;
};

type Listener = (state: StageState | null) => void;

let state: StageState | null = null;
let goTo: ((id: string, smooth: boolean) => boolean) | null = null;
const listeners = new Set<Listener>();

export const stageBus = {
  get: () => state,
  publish(next: StageState | null) {
    state = next;
    listeners.forEach((listener) => listener(next));
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  /** Registered by the stage; returns false when the stage is not running. */
  setGoTo(fn: typeof goTo) {
    goTo = fn;
  },
  goTo(id: string, smooth: boolean) {
    return goTo ? goTo(id, smooth) : false;
  },
};
