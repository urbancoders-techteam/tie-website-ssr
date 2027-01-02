/**
 * Reward-style particle burst in brand colours. Creates a few absolutely
 * positioned dots at a viewport point, animates them with CSS (see
 * `.hx-burst` in home-motion.css) and removes them afterwards.
 */
const COLOURS = ["#00999e", "#8ce3d9", "#007c80", "#0b1f33"];

export function burst(
  x: number,
  y: number,
  { count = 14, spread = 70 }: { count?: number; spread?: number } = {},
) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const host = document.createElement("span");
  host.className = "hx-burst";
  host.setAttribute("aria-hidden", "true");
  host.style.left = `${x}px`;
  host.style.top = `${y}px`;

  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("i");
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const distance = spread * (0.55 + Math.random() * 0.6);
    dot.style.setProperty(
      "--dx",
      `${(Math.cos(angle) * distance).toFixed(1)}px`,
    );
    dot.style.setProperty(
      "--dy",
      `${(Math.sin(angle) * distance).toFixed(1)}px`,
    );
    dot.style.setProperty("--c", COLOURS[i % COLOURS.length]);
    dot.style.setProperty("--s", `${(4 + Math.random() * 4).toFixed(1)}px`);
    host.appendChild(dot);
  }

  document.body.appendChild(host);
  window.setTimeout(() => host.remove(), 950);
}

/** Burst from the centre of an element. */
export function burstFrom(
  el: Element | null,
  options?: Parameters<typeof burst>[2],
) {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  burst(rect.left + rect.width / 2, rect.top + rect.height / 2, options);
}
