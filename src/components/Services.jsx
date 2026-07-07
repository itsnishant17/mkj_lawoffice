import { Link } from "react-router-dom";
import "./Services.css";
import ServicesGrid from "./ServicesGrid.jsx";
import { IconArrow } from "./Icons.jsx";

/* Home-page practice areas section, backed by the shared grid. */
const Services = () => {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="section-head--center">
          <span className="eyebrow center">Practice Areas</span>
          <h2 className="section-title">
            Areas of <span className="title-accent">Counsel</span>
          </h2>
          <p className="section-lead">
            From leasehold-to-freehold conversion to registration, mutation,
            deeds, succession and title, a single chamber for every stage of
            your property matter.
          </p>
        </div>

        <ServicesGrid />

        <div className="services__more-wrap">
          <Link to="/services" className="btn btn--ink">
            Explore All Services
            <IconArrow width={18} height={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
