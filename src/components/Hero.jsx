import "./Hero.css";
import { firm } from "../data/siteInfo.js";
import { IconPhone, IconArrow, IconCheck } from "./Icons.jsx";
import LegalEmblem from "./LegalEmblem.jsx";

const points = [
  "DDA & L&DO property matters",
  "Property documentation & registration",
  "Advised by the advocate directly",
];

/* Feed normalized pointer position to CSS as --hx/--hy for the 3D parallax. */
const trackPointer = (e) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--hx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
  el.style.setProperty("--hy", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
};

const Hero = () => {
  const [phoneA] = firm.phones;

  return (
    <section className="hero" id="home" onMouseMove={trackPointer}>
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__grid" />
      </div>

      <div className="hero__inner container">
        <div className="hero__top">
          <span className="hero__eyebrow hero__rise" style={{ "--i": 0 }}>
            {firm.tagline}
          </span>
          <h1 className="hero__title">
            <span className="hero__w" style={{ "--i": 1 }}>
              Property Law
            </span>{" "}
            <span className="hero__w hero__to" style={{ "--i": 2 }}>
              in
            </span>{" "}
            <span className="hero__w hero__accent" style={{ "--i": 3 }}>
              Delhi
            </span>
            <span className="hero__title-sub hero__rise" style={{ "--i": 4 }}>
              Property matters, handled with clarity.
            </span>
          </h1>
        </div>

        <div className="hero__visual hero__rise" style={{ "--i": 3 }}>
          <div className="hero__depth">
            <span className="hero__ring hero__ring--a" />
            <span className="hero__ring hero__ring--b" />
            <div className="hero__tilt">
              <LegalEmblem />
            </div>
          </div>
        </div>

        <div className="hero__body">
          <p className="hero__lead hero__rise" style={{ "--i": 5 }}>
            Considered counsel for property owners across Delhi on documentation,
            registration, title, succession and property-related matters, guided
            by <strong>27+ years</strong> at the bar.
          </p>

          <ul className="hero__points hero__rise" style={{ "--i": 6 }}>
            {points.map((p) => (
              <li key={p}>
                <IconCheck width={16} height={16} />
                {p}
              </li>
            ))}
          </ul>

          <div className="hero__actions hero__rise" style={{ "--i": 7 }}>
            <a href="#contact" className="btn btn--light">
              Contact the Office
              <IconArrow width={18} height={18} />
            </a>
            <a href={`tel:${phoneA.tel}`} className="btn btn--ghost-light">
              <IconPhone width={18} height={18} />
              {phoneA.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
