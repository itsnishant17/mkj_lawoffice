import { Link, Navigate, useParams } from "react-router-dom";
import "./ServicePages.css";
import Seo from "../components/Seo.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import Reveal from "../components/Reveal.jsx";
import { areasOfPractice, getArea } from "../data/areasOfPractice.js";
import { firm } from "../data/siteInfo.js";
import { buildAreaSeo } from "../seo/index.js";
import { IconArrow, IconPhone, IconCheck, IconClock } from "../components/Icons.jsx";

const AreaDetailPage = () => {
  const { slug } = useParams();
  const area = getArea(slug);

  if (!area) return <Navigate to="/areas-of-practice" replace />;

  const isPillar = area.slug === "property-law";
  /* The 8 specific clusters cycle among themselves for prev/next/related;
     the "property-law" overview page isn't a peer, so it sits outside that
     cycle and instead links out to all 8 from its own aside. */
  const clusters = areasOfPractice.filter((a) => a.slug !== "property-law");
  const index = clusters.indexOf(area);
  const no = isPillar ? "00" : String(index + 1).padStart(2, "0");
  const prev = !isPillar ? clusters[(index - 1 + clusters.length) % clusters.length] : null;
  const next = !isPillar ? clusters[(index + 1) % clusters.length] : null;
  const related = isPillar ? clusters : [1, 2, 3].map((k) => clusters[(index + k) % clusters.length]);
  const { page } = area;

  const { crumbs, ...seo } = buildAreaSeo(area);

  const whats = `Enquiry: ${area.title}. I would like to discuss my matter.`;
  const waHref = `https://wa.me/${firm.phones[0].tel.replace("+", "")}?text=${encodeURIComponent(whats)}`;

  return (
    <>
      <Seo {...seo} />

      <header className="page-head page-head--detail">
        <div className="container page-head__grid">
          <div>
            <Breadcrumbs items={crumbs} />
            <span className="eyebrow page-head__eyebrow">{area.tag}</span>
            <h1 className="page-head__title">{area.title}</h1>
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
              <h2 className="related__title">
                {isPillar ? "Explore each area" : "Related areas"}
              </h2>
              <ul>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link to={`/areas-of-practice/${r.slug}`}>
                      {r.title}
                      <IconArrow width={15} height={15} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {!isPillar && (
          <div className="container">
            <nav className="detail__pager" aria-label="More areas of practice">
              <Link to={`/areas-of-practice/${prev.slug}`} className="detail__pager-link">
                <span>Previous</span>
                {prev.title}
              </Link>
              <Link to="/areas-of-practice" className="detail__pager-all">
                All areas of practice
              </Link>
              <Link
                to={`/areas-of-practice/${next.slug}`}
                className="detail__pager-link detail__pager-link--next"
              >
                <span>Next</span>
                {next.title}
              </Link>
            </nav>
          </div>
        )}
      </div>
    </>
  );
};

export default AreaDetailPage;
