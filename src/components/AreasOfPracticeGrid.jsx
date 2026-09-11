import { Link } from "react-router-dom";
import { areasOfPractice } from "../data/areasOfPractice.js";
import Reveal from "./Reveal.jsx";
import { tiltMove, tiltReset } from "../hooks/tilt.js";
import { IconArrow } from "./Icons.jsx";
import "./Services.css";

/* The editorial card grid, shared by the home section and /areas-of-practice.
   The "property-law" pillar page is excluded from the grid (it's linked
   separately as the overview); the 8 specific clusters get a card each. */
const AreasOfPracticeGrid = () => {
  const cards = areasOfPractice.filter((area) => area.slug !== "property-law");

  return (
    <div className="services__grid">
      {cards.map((area, i) => {
        const Icon = area.icon;
        const no = String(i + 1).padStart(2, "0");
        return (
          <Reveal
            key={area.slug}
            delay={(i % 4) * 60}
            className="service-card"
            onMouseMove={tiltMove}
            onMouseLeave={tiltReset}
          >
            <div className="service-card__head">
              <div className="service-card__icon">
                <Icon width={24} height={24} />
              </div>
              <span className="service-card__no">{no}</span>
            </div>
            <span className="service-card__tag">{area.tag}</span>
            <h3 className="service-card__title">{area.title}</h3>
            <p className="service-card__desc">{area.desc}</p>
            <span className="service-card__more" aria-hidden="true">
              Read more
              <IconArrow width={15} height={15} />
            </span>
            <Link
              to={`/areas-of-practice/${area.slug}`}
              className="service-card__link"
              aria-label={`${area.title}: read more`}
            />
          </Reveal>
        );
      })}
    </div>
  );
};

export default AreasOfPracticeGrid;
