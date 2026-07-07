import { Link } from "react-router-dom";
import "./ServicePages.css";
import Seo from "../components/Seo.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import { breadcrumbJsonLd } from "../data/schema.js";
import ServicesGrid from "../components/ServicesGrid.jsx";
import Reveal from "../components/Reveal.jsx";
import { services } from "../data/services.js";
import { firm } from "../data/siteInfo.js";
import { IconArrow, IconPhone } from "../components/Icons.jsx";

const crumbs = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
];

const ServicesPage = () => {
  const origin =
    typeof window !== "undefined" && window.location
      ? window.location.origin
      : "";

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Property Law Services in New Delhi",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.title,
      url: `${origin}/services/${s.slug}`,
    })),
  };

  return (
    <>
      <Seo
        title="Property Law Services in Delhi | Mukesh Kumar Jha & Advocates"
        description="Eleven property law services under one chamber in New Delhi: leasehold to freehold conversion, registration, mutation, deeds, wills, title search and DDA matters."
        path="/services"
        jsonLd={[breadcrumbJsonLd(crumbs), itemListJsonLd]}
      />

      <header className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="eyebrow page-head__eyebrow">Practice Areas</span>
          <h1 className="page-head__title">
            Services of the <span className="title-accent">Chamber</span>
          </h1>
          <p className="page-head__lead">
            Every service below is handled by the advocate personally, from the
            first reading of your papers to the final entry in the record, at{" "}
            {firm.address.line1}, {firm.address.line2}.
          </p>
        </div>
      </header>

      <section className="section services-index">
        <div className="container">
          <ServicesGrid />
        </div>
      </section>

      <section className="page-cta">
        <div className="container">
          <Reveal className="page-cta__inner">
            <div>
              <h2 className="page-cta__title">
                Not sure which service your matter needs?
              </h2>
              <p className="page-cta__sub">
                Describe the property and the problem. The advocate will point
                you to the right path.
              </p>
            </div>
            <div className="page-cta__actions">
              <Link to="/#contact" className="btn btn--light">
                Request a Consultation
                <IconArrow width={18} height={18} />
              </Link>
              <a href={`tel:${firm.phones[0].tel}`} className="btn btn--ghost-light">
                <IconPhone width={18} height={18} />
                {firm.phones[0].display}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
