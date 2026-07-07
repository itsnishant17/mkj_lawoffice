import { useEffect, useState } from "react";
import "./Preloader.css";

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Brand curtain shown for ~1.4s on load, then lifted. Adds `.app-loaded` to
 * <html> as it exits so the hero's entrance animations start underneath it.
 * Skipped entirely for reduced-motion users.
 */
const Preloader = () => {
  const [gone, setGone] = useState(prefersReduced);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (gone) {
      document.documentElement.classList.add("app-loaded");
      return;
    }
    const t1 = setTimeout(() => {
      setExiting(true);
      document.documentElement.classList.add("app-loaded");
    }, 1400);
    const t2 = setTimeout(() => setGone(true), 2300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <div
      className={`preloader ${exiting ? "preloader--exit" : ""}`}
      aria-hidden="true"
    >
      <div className="preloader__inner">
        <svg className="preloader__mark" viewBox="0 0 66 72">
          <path d="M21 27c-7 0-11-3-11-8s3-8 8-8 7 3 7 8" />
          <path d="M45 27c7 0 11-3 11-8s-3-8-8-8-7 3-7 8" />
          <path d="M12 27h42" />
          <path d="M19 31v29M27 31v29M33 31v29M39 31v29M47 31v29" />
          <path d="M16 31h34" />
          <path d="M19 60h28M14 66h38" />
        </svg>
        <span className="preloader__name">Mukesh Kumar Jha</span>
        <span className="preloader__sub">&amp; Advocates</span>
        <span className="preloader__bar">
          <span />
        </span>
      </div>
    </div>
  );
};

export default Preloader;
