/**
 * Pointer-tracking 3D tilt + shine helpers. Attach directly as
 * `onMouseMove={tiltMove}` / `onMouseLeave={tiltReset}` — they read
 * `e.currentTarget`, so no refs are needed. The element's CSS decides how the
 * variables (--rx, --ry, --mx, --my) are used. No-ops on touch devices and
 * for users who prefer reduced motion.
 */
const fancy =
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function tiltMove(e) {
  if (!fancy) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;
  const py = (e.clientY - r.top) / r.height;
  el.style.setProperty("--rx", `${((0.5 - py) * 6).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((px - 0.5) * 6).toFixed(2)}deg`);
  el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
  el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
}

export function tiltReset(e) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}
