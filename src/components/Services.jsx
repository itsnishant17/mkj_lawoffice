import "./Services.css";
import { services } from "../data/services.js";
import Reveal from "./Reveal.jsx";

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

        <div className="services__grid">
          {services.map((service, i) => {
            const Icon = service.icon;
            const no = String(i + 1).padStart(2, "0");
            return (
              <Reveal
                key={service.title}
                delay={(i % 4) * 60}
                className={`service-card ${service.featured ? "service-card--featured" : ""}`}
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
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
