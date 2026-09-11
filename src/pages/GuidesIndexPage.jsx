import Seo from "../components/Seo.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import GuideCard from "../components/guide/GuideCard.jsx";
import "./ServicePages.css";
import "../components/guide/Guide.css";
import { guides } from "../data/guides.js";
import { pageSeo } from "../seo/index.js";

const GuidesIndexPage = () => {
  const { crumbs, ...seo } = pageSeo.propertyGuides;

  return (
    <>
      <Seo {...seo} />

      <header className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="eyebrow page-head__eyebrow">Property Guides</span>
          <h1 className="page-head__title">
            Delhi Property Law, <span className="title-accent">Explained</span>
          </h1>
          <p className="page-head__lead">
            Practical guides to the property problems that actually come up,
            succession, mutation, deeds and DDA/L&DO procedure, written from
            the chamber's own practice at DDA Vikas Sadan, INA.
          </p>
        </div>
      </header>

      <section className="section services-index">
        <div className="container">
          {guides.length > 0 ? (
            <div className="guide-grid">
              {guides.map((guide) => (
                <GuideCard guide={guide} key={guide.slug} />
              ))}
            </div>
          ) : (
            <p className="detail__p">
              Guides are being added. Check back shortly, or contact the
              office directly with your question.
            </p>
          )}
        </div>
      </section>
    </>
  );
};

export default GuidesIndexPage;
