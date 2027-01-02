import { LAND_BITS, LAND_COLS, LAND_ROWS, LAND_STEP } from "../landMask";
import { REGION, REGION_BITS } from "../regionMask";

/** [latitude, longitude] in degrees. */
export type LatLon = readonly [number, number];

export const D2R = Math.PI / 180;

/** Kolkata: where every route on the homepage globe starts. */
export const HOME: LatLon = [22.57, 88.36];

/** Capitals of the study-abroad destinations, keyed by their id in constants/home. */
export const DESTINATION_AT: Record<string, LatLon> = {
  uk: [51.51, -0.13],
  ie: [53.35, -6.26],
  au: [-33.87, 151.21],
  fr: [48.86, 2.35],
  de: [52.52, 13.4],
  ca: [43.65, -79.38],
  hu: [47.5, 19.04],
  dk: [55.68, 12.57],
  it: [41.9, 12.5],
  mt: [35.9, 14.51],
  nl: [52.37, 4.9],
  se: [59.33, 18.07],
  be: [50.85, 4.35],
};

/** Capitals of the MBBS countries, keyed by their id in constants/home. */
export const MBBS_AT: Record<string, LatLon> = {
  ru: [55.76, 37.62],
  uz: [41.3, 69.24],
  ge: [41.72, 44.79],
  kz: [51.17, 71.45],
  kg: [42.87, 74.59],
};

/** Capitals of the SAARC countries, keyed by country code. */
export const SAARC_AT: Record<string, LatLon> = {
  AF: [34.53, 69.17],
  PK: [33.68, 73.05],
  IN: [28.61, 77.21],
  NP: [27.72, 85.32],
  BT: [27.47, 89.64],
  BD: [23.81, 90.41],
  LK: [6.93, 79.86],
  MV: [4.18, 73.51],
};

export const unit = (lat: number, lon: number): [number, number, number] => {
  const a = lat * D2R;
  const b = lon * D2R;
  return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)];
};

function decode(bits: string) {
  const raw = atob(bits);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

let landCache: Record<string, Float32Array> = {};
/** Land as unit vectors on an equal-area grid of 1.5° cells (every other row when sparse). */
export function landDots(sparse = false): Float32Array {
  const key = sparse ? "s" : "f";
  if (landCache[key]) return landCache[key];
  const bits = decode(LAND_BITS);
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
  landCache = { ...landCache, [key]: new Float32Array(out) };
  return landCache[key];
}

/** Bounds of the detailed South Asia grid, in degrees. */
export const REGION_BOX = {
  west: REGION.lon0,
  east: REGION.lon0 + REGION.cols * REGION.step,
  north: REGION.lat0,
  south: REGION.lat0 - REGION.rows * REGION.step,
} as const;

let regionCache: Float32Array | null = null;
/** South Asia at 0.5° (three times finer than the land grid), for close-ups. */
export function regionDots(): Float32Array {
  if (regionCache) return regionCache;
  const bits = decode(REGION_BITS);
  const out: number[] = [];
  for (let r = 0; r < REGION.rows; r++) {
    const lat = REGION.lat0 - (r + 0.5) * REGION.step;
    for (let c = 0; c < REGION.cols; c++) {
      const i = r * REGION.cols + c;
      if (bits[i >> 3] & (1 << (i & 7))) out.push(...unit(lat, REGION.lon0 + (c + 0.5) * REGION.step));
    }
  }
  regionCache = new Float32Array(out);
  return regionCache;
}

/** Great-circle arc between two places, lifted off the surface by its length. */
export function arcPoints(from: LatLon, to: LatLon, steps = 48): Float32Array {
  const a = unit(from[0], from[1]);
  const b = unit(to[0], to[1]);
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  const s = Math.sin(omega) || 1;
  const lift = 0.05 + omega * 0.11;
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
