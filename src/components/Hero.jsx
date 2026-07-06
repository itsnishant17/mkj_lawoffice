import "./Hero.css";
import { firm } from "../data/siteInfo.js";
import { IconPhone, IconArrow, IconCheck } from "./Icons.jsx";
import LegalEmblem from "./LegalEmblem.jsx";

const points = [
  "DDA & L&DO conversions",
  "Clear-title conveyancing",
  "Advised by the advocate directly",
];

const Hero = () => {
  const [phoneA] = firm.phones;

  return (
    <section className="hero" id="home">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__grid" />
      </div>

      <div className="hero__inner container">
        <div className="hero__top">
          <span className="hero__eyebrow">{firm.tagline}</span>
          <h1 className="hero__title">
            Leasehold <span className="hero__to">to</span>{" "}
            <span className="hero__accent">Freehold</span>
            <span className="hero__title-sub">Convert your property, legally.</span>
          </h1>
        </div>

        <div className="hero__visual">
          <LegalEmblem />
        </div>

        <div className="hero__body">
          <p className="hero__lead">
            Considered counsel for property owners across Delhi on conversion,
            deeds, title and inheritance, guided by{" "}
            <strong>{firm.experienceYears} years</strong> at the bar.
          </p>

          <ul className="hero__points">
            {points.map((p) => (
              <li key={p}>
                <IconCheck width={16} height={16} />
                {p}
              </li>
            ))}
          </ul>

          <div className="hero__actions">
            <a href="#contact" className="btn btn--light">
              Book a Consultation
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
