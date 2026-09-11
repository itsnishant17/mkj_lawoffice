import { Link } from "react-router-dom";
import "./Services.css";
import "./guide/Guide.css";
import Reveal from "./Reveal.jsx";
import GuideCard from "./guide/GuideCard.jsx";
import { guides } from "../data/guides.js";
import { IconArrow } from "./Icons.jsx";

/* Renders nothing until guides.js has content — avoids shipping an empty
   homepage section while the guide content lands in batches. */
const PropertyGuidesTeaser = () => {
  if (!guides.length) return null;
  const featured = guides.slice(0, 6);

  return (
    <section className="section" id="property-guides">
      <div className="container">
        <div className="section-head--center">
          <span className="eyebrow center">Property Guides</span>
          <h2 className="section-title">
            Delhi property law, <span className="title-accent">explained</span>
          </h2>
          <p className="section-lead">
            Practical answers to the property problems that actually come up,
            written from the chamber's own practice.
          </p>
        </div>

        <Reveal className="guide-grid teaser-grid">
          {featured.map((guide) => (
            <GuideCard guide={guide} key={guide.slug} />
          ))}
        </Reveal>

        <div className="services__more-wrap">
          <Link to="/property-guides" className="btn btn--outline">
            All Property Guides
            <IconArrow width={18} height={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PropertyGuidesTeaser;
