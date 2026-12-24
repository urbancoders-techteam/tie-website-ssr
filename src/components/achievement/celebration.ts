/**
 * Canvas particle show (party poppers, fireworks, sparkles) and a small
 * synthesised fanfare for the page-completion achievement. No assets.
 */

const COLORS = [
  "#ffd166", // gold
  "#ffb703",
  "#00d1d6", // neon teal
  "#57f2e8",
  "#8ce3d9",
  "#ff7ab6", // pink
  "#a78bfa", // violet
  "#ffffff",
];
const SPARK_COLORS = ["#ffd166", "#fff3c4", "#57f2e8", "#ffffff", "#ff9ecf"];

type Particle = {
  kind: "confetti" | "spark" | "star";
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  gravity: number;
  drag: number;
  life: number;
  max: number;
  size: number;
  color: string;
  rot: number;
  vr: number;
  wobble: number;
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];

/** Runs the particle show on `canvas`; returns a stop function. */
export function runCelebration(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0;
  let h = 0;
  const resize = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const small = w < 640;
  const scale = small ? 0.6 : 1;
  const particles: Particle[] = [];

  const add = (p: Partial<Particle> & Pick<Particle, "x" | "y">) =>
    particles.push({
      kind: "confetti",
      px: p.x,
      py: p.y,
      vx: 0,
      vy: 0,
      gravity: 0.18,
      drag: 0.985,
      life: 0,
      max: 160,
      size: 6,
      color: pick(COLORS),
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.25, 0.25),
      wobble: rand(0, Math.PI * 2),
      ...p,
    });

  const popper = (fromLeft: boolean) => {
    const x = fromLeft ? -10 : w + 10;
    const y = h + 10;
    const count = Math.round(90 * scale);
    for (let i = 0; i < count; i++) {
      const angle = fromLeft ? rand(-1.35, -0.75) : rand(-2.4, -1.8);
      const speed = rand(11, 21) * (small ? 0.85 : 1);
      add({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: rand(0.2, 0.32),
        drag: 0.978,
        max: rand(150, 220),
        size: rand(5, 10),
      });
    }
  };

  const firework = (x: number, y: number) => {
    const count = Math.round(70 * scale);
    const color = pick(SPARK_COLORS);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + rand(-0.05, 0.05);
      const speed = rand(2.5, 6.5) * (small ? 0.8 : 1);
      add({
        kind: "spark",
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.06,
        drag: 0.965,
        max: rand(55, 85),
        size: rand(1.4, 2.6),
        color: Math.random() < 0.7 ? color : pick(SPARK_COLORS),
      });
    }
  };

  const sparkle = () => {
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) * rand(0.22, 0.48);
    const a = rand(0, Math.PI * 2);
    add({
      kind: "star",
      x: cx + Math.cos(a) * r,
      y: cy + Math.sin(a) * r * 0.8,
      gravity: -0.01,
      drag: 1,
      max: rand(40, 70),
      size: rand(5, 11),
      color: pick(["#ffd166", "#ffffff", "#57f2e8"]),
    });
  };

  // Timeline (ms): poppers, then fireworks around the popup.
  const cues: [number, () => void][] = [
    [0, () => popper(true)],
    [80, () => popper(false)],
  ];
  const spots = [
    [0.2, 0.25],
    [0.8, 0.22],
    [0.12, 0.6],
    [0.88, 0.58],
    [0.32, 0.12],
    [0.68, 0.14],
    [0.5, 0.08],
  ];
  spots.forEach(([fx, fy], i) =>
    cues.push([350 + i * 420, () => firework(fx * w, fy * h)]),
  );
  cues.push([1500, () => popper(true)], [1580, () => popper(false)]);

  const start = performance.now();
  let raf = 0;
  let fired = 0;
  const DURATION = 6500;

  const drawStar = (p: Particle, alpha: number) => {
    const s = p.size * (1 - Math.abs(p.life / p.max - 0.5) * 1.6);
    if (s <= 0) return;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.quadraticCurveTo(0, 0, 0, -s);
      ctx.quadraticCurveTo(0, 0, s * 0.18, -s * 0.18);
    }
    ctx.fill();
    ctx.restore();
  };

  const frame = (now: number) => {
    const t = now - start;
    while (fired < cues.length && cues[fired][0] <= t) cues[fired++][1]();
    if (t < DURATION - 1200 && Math.random() < 0.35) sparkle();

    ctx.clearRect(0, 0, w, h);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.px = p.x;
      p.py = p.y;
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.wobble += 0.12;
      p.x += p.vx + (p.kind === "confetti" ? Math.sin(p.wobble) * 0.6 : 0);
      p.y += p.vy;
      p.rot += p.vr;
      p.life += 1;
      const alpha = Math.max(0, 1 - p.life / p.max);
      if (p.life >= p.max || p.y > h + 40) {
        particles.splice(i, 1);
        continue;
      }
      if (p.kind === "confetti") {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.min(1, alpha * 1.6);
        ctx.fillStyle = p.color;
        const flip = Math.abs(Math.cos(p.wobble));
        ctx.fillRect(
          -p.size / 2,
          (-p.size / 2) * flip,
          p.size,
          p.size * 0.6 * flip + 1,
        );
        ctx.restore();
      } else if (p.kind === "spark") {
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.px - p.vx * 2, p.py - p.vy * 2);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.globalCompositeOperation = "source-over";
      } else {
        drawStar(p, alpha);
      }
    }
    ctx.globalAlpha = 1;
    if (t < DURATION || particles.length) raf = requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, w, h);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    ctx.clearRect(0, 0, w, h);
  };
}

let audio: AudioContext | null = null;

/** Short "level complete" fanfare. Resolves false if audio is blocked. */
export async function playFanfare(): Promise<boolean> {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return false;
    audio ??= new Ctx();
    if (audio.state === "suspended") await audio.resume();
    if (audio.state !== "running") return false;
    const ac = audio;
    const t0 = ac.currentTime + 0.02;
    const master = ac.createGain();
    master.gain.value = 0.22;
    master.connect(ac.destination);

    const tone = (
      freq: number,
      at: number,
      dur: number,
      type: OscillatorType,
      peak = 0.5,
    ) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0 + at);
      gain.gain.setValueAtTime(0.0001, t0 + at);
      gain.gain.exponentialRampToValueAtTime(peak, t0 + at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + at + dur);
      osc.connect(gain).connect(master);
      osc.start(t0 + at);
      osc.stop(t0 + at + dur + 0.05);
    };

    // Whoosh / impact
    const boom = ac.createOscillator();
    const boomGain = ac.createGain();
    boom.type = "sine";
    boom.frequency.setValueAtTime(180, t0);
    boom.frequency.exponentialRampToValueAtTime(45, t0 + 0.35);
    boomGain.gain.setValueAtTime(0.6, t0);
    boomGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.4);
    boom.connect(boomGain).connect(master);
    boom.start(t0);
    boom.stop(t0 + 0.45);

    // Rising arpeggio C5 E5 G5 C6
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
      tone(f, 0.12 + i * 0.09, 0.22, "triangle", 0.45),
    );
    // Final chord + sparkle
    [1046.5, 1318.5, 1568].forEach((f) => tone(f, 0.5, 0.9, "sine", 0.28));
    [2093, 2637, 3136, 2637, 3520].forEach((f, i) =>
      tone(f, 0.55 + i * 0.06, 0.18, "sine", 0.08),
    );
    return true;
  } catch {
    return false;
  }
}
