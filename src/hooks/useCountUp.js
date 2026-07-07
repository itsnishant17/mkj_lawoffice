import { useEffect, useRef, useState } from "react";

/**
 * Counts from 0 to `target` (ease-out) once the returned ref scrolls into
 * view. Falls back to the final value where IntersectionObserver is missing.
 */
export default function useCountUp(target, duration = 1300) {
  const ref = useRef(null);
  const [value, setValue] = useState(() =>
    typeof IntersectionObserver === "undefined" ? target : 0
  );

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min((t - t0) / duration, 1);
          setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return [ref, value];
}
