import { Link } from "react-router-dom";
import { services } from "../data/services.js";
import Reveal from "./Reveal.jsx";
import { tiltMove, tiltReset } from "../hooks/tilt.js";
import { IconArrow } from "./Icons.jsx";
import "./Services.css";

/* The editorial card grid, shared by the home section and /services. Each
   card links to its dedicated service page. */
const ServicesGrid = () => (
  <div className="services__grid">
    {services.map((service, i) => {
      const Icon = service.icon;
      const no = String(i + 1).padStart(2, "0");
      return (
        <Reveal
          key={service.slug}
          delay={(i % 4) * 60}
          className={`service-card ${service.featured ? "service-card--featured" : ""}`}
          onMouseMove={tiltMove}
          onMouseLeave={tiltReset}
        >
          <div className="service-card__head">
            <div className="service-card__icon">
              <Icon width={24} height={24} />
            </div>
            <span className="service-card__no">{no}</span>
          </div>
          <span className="service-card__tag">{service.tag}</span>
          <h3 className="service-card__title">{service.title}</h3>
          <p className="service-card__desc">{service.desc}</p>
          <span className="service-card__more" aria-hidden="true">
            Read more
            <IconArrow width={15} height={15} />
          </span>
          <Link
            to={`/services/${service.slug}`}
            className="service-card__link"
            aria-label={`${service.title}: read more`}
          />
        </Reveal>
      );
    })}
  </div>
);

export default ServicesGrid;
