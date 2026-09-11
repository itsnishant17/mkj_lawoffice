import { Link } from "react-router-dom";
import "./ServicePages.css";
import Seo from "../components/Seo.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import AreasOfPracticeGrid from "../components/AreasOfPracticeGrid.jsx";
import Reveal from "../components/Reveal.jsx";
import { firm } from "../data/siteInfo.js";
import { pageSeo } from "../seo/index.js";
import { IconArrow, IconPhone } from "../components/Icons.jsx";

const AreasOfPracticePage = () => {
  const { crumbs, ...seo } = pageSeo.areasOfPractice;

  return (
    <>
      <Seo {...seo} />

      <header className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="eyebrow page-head__eyebrow">Areas of Practice</span>
          <h1 className="page-head__title">
            Property Law, <span className="title-accent">Area by Area</span>
          </h1>
          <p className="page-head__lead">
            Every area below is handled by the advocate personally, from the
            first reading of your papers to the final entry in the record, at{" "}
            {firm.address.line1}, {firm.address.line2}. Not sure which one
            applies to you? Start with the{" "}
            <Link to="/areas-of-practice/property-law">
              Property Law overview
            </Link>
            .
          </p>
        </div>
      </header>

      <section className="section services-index">
        <div className="container">
          <AreasOfPracticeGrid />
        </div>
      </section>

      <section className="page-cta">
        <div className="container">
          <Reveal className="page-cta__inner">
            <div>
              <h2 className="page-cta__title">
                Not sure which area your matter needs?
              </h2>
              <p className="page-cta__sub">
                Describe the property and the problem. The advocate will point
                you to the right path.
              </p>
            </div>
            <div className="page-cta__actions">
              <Link to="/contact" className="btn btn--light">
                Contact the Office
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

export default AreasOfPracticePage;
