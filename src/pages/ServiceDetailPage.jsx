import { Link, Navigate, useParams } from "react-router-dom";
import "./ServicePages.css";
import Seo from "../components/Seo.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import { breadcrumbJsonLd } from "../data/schema.js";
import Reveal from "../components/Reveal.jsx";
import { services, getService } from "../data/services.js";
import { firm } from "../data/siteInfo.js";
import { IconArrow, IconPhone, IconCheck, IconClock } from "../components/Icons.jsx";

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <Navigate to="/services" replace />;

  const index = services.indexOf(service);
  const no = String(index + 1).padStart(2, "0");
  const prev = services[(index - 1 + services.length) % services.length];
  const next = services[(index + 1) % services.length];
  const related = [1, 2, 3].map((k) => services[(index + k) % services.length]);
  const { page } = service;
  const path = `/services/${service.slug}`;

  const origin =
    typeof window !== "undefined" && window.location
      ? window.location.origin
      : "";

  const crumbs = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: service.title },
  ];

  const legalServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: `${service.title} | ${firm.name}`,
    description: service.seo.description,
    url: origin + path,
    telephone: firm.phones[0].tel,
    areaServed: "Delhi NCR, India",
    address: {
      "@type": "PostalAddress",
      streetAddress: firm.address.line1,
      addressLocality: "New Delhi",
      postalCode: "110023",
      addressCountry: "IN",
    },
    openingHours: "Mo-Sa 10:00-19:00",
    provider: {
      "@type": "Attorney",
      name: firm.advocate,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const whats = `Enquiry: ${service.title}. I would like to discuss my matter.`;
  const waHref = `https://wa.me/${firm.phones[0].tel.replace("+", "")}?text=${encodeURIComponent(whats)}`;

  return (
    <>
      <Seo
        title={service.seo.title}
        description={service.seo.description}
        path={path}
        type="article"
        jsonLd={[breadcrumbJsonLd(crumbs), legalServiceJsonLd, faqJsonLd]}
      />

      <header className="page-head page-head--detail">
        <div className="container page-head__grid">
          <div>
            <Breadcrumbs items={crumbs} />
            <span className="eyebrow page-head__eyebrow">{service.tag}</span>
            <h1 className="page-head__title">{service.title}</h1>
            <p className="page-head__lead">{page.lead}</p>
          </div>
          <span className="page-head__no" aria-hidden="true">
            {no}
          </span>
        </div>
      </header>

      <div className="detail section">
        <div className="container detail__grid">
          <article className="detail__article">
            <Reveal>
              <h2 className="detail__h2">Overview</h2>
              {page.overview.map((p) => (
                <p className="detail__p" key={p.slice(0, 24)}>
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal>
              <h2 className="detail__h2">What we handle</h2>
              <ul className="detail__checks">
                {page.help.map((item) => (
                  <li key={item}>
                    <IconCheck width={17} height={17} />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="detail__h2">How the matter proceeds</h2>
              <ol className="detail__steps">
                {page.steps.map((step, i) => (
                  <li key={step.title}>
                    <span className="detail__step-no">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal>
              <h2 className="detail__h2">Documents typically required</h2>
              <ul className="detail__docs">
                {page.documents.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>
              <p className="detail__note">
                The exact list depends on the facts of your matter. Bring what
                you have; we will identify what is missing and how to obtain it.
              </p>
            </Reveal>

            <Reveal>
              <h2 className="detail__h2">Frequently asked questions</h2>
              <div className="detail__faqs">
                {page.faqs.map((f) => (
                  <details className="faq" key={f.q}>
                    <summary>
                      {f.q}
                      <span className="faq__mark" aria-hidden="true" />
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </article>

          <aside className="detail__aside">
            <div className="consult-card">
              <span className="consult-card__eyebrow">Discuss this matter</span>
              <h2 className="consult-card__title">
                Speak with {firm.advocate}
              </h2>
              <p className="consult-card__sub">
                Advocate, {firm.experienceYears} years in property law.
                Chambers at DDA Vikas Sadan, INA.
              </p>
              <div className="consult-card__actions">
                <a href={`tel:${firm.phones[0].tel}`} className="btn btn--light">
                  <IconPhone width={17} height={17} />
                  {firm.phones[0].display}
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost-light"
                >
                  WhatsApp the Chamber
                </a>
              </div>
              <p className="consult-card__hours">
                <IconClock width={15} height={15} />
                {firm.hours}
              </p>
            </div>

            <div className="related">
              <h2 className="related__title">Related services</h2>
              <ul>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link to={`/services/${r.slug}`}>
                      {r.title}
                      <IconArrow width={15} height={15} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div className="container">
          <nav className="detail__pager" aria-label="More services">
            <Link to={`/services/${prev.slug}`} className="detail__pager-link">
              <span>Previous</span>
              {prev.title}
            </Link>
            <Link to="/services" className="detail__pager-all">
              All services
            </Link>
            <Link
              to={`/services/${next.slug}`}
              className="detail__pager-link detail__pager-link--next"
            >
              <span>Next</span>
              {next.title}
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
};

export default ServiceDetailPage;
