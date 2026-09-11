import { Link } from "react-router-dom";
import "./guide/Guide.css";
import Reveal from "./Reveal.jsx";
import UpdateCard from "./UpdateCard.jsx";
import { governmentUpdates } from "../data/governmentUpdates.js";
import { IconArrow } from "./Icons.jsx";

/* Renders nothing until governmentUpdates.js has verified, sourced entries —
   see the project plan on why this section only ships with real content. */
const GovernmentUpdatesTeaser = () => {
  if (!governmentUpdates.length) return null;
  const featured = governmentUpdates.slice(0, 3);

  return (
    <section className="section services-index" id="government-updates">
      <div className="container">
        <div className="section-head--center">
          <span className="eyebrow center">Government Updates</span>
          <h2 className="section-title">
            Property procedure, <span className="title-accent">as it changes</span>
          </h2>
          <p className="section-lead">
            DDA, L&DO, Sub-Registrar and circle rate updates, tracked as they
            are notified, each linked to its official source.
          </p>
        </div>

        <Reveal className="guide-grid teaser-grid">
          {featured.map((update) => (
            <UpdateCard update={update} key={update.slug} />
          ))}
        </Reveal>

        <div className="services__more-wrap">
          <Link to="/government-updates" className="btn btn--outline">
            All Government Updates
            <IconArrow width={18} height={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GovernmentUpdatesTeaser;
