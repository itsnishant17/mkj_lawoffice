import { Link } from "react-router-dom";
import "./ServicePages.css";
import Seo from "../components/Seo.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import Reveal from "../components/Reveal.jsx";
import { firm } from "../data/siteInfo.js";
import { pageSeo } from "../seo/index.js";
import { IconCheck, IconArrow, IconPhone } from "../components/Icons.jsx";

const focusAreas = [
  "Property documentation — deeds, drafting and Powers of Attorney",
  "Property registration and stamp duty",
  "Property succession, mutation and legal heir matters",
  "Wills and estate planning",
  "DDA property matters, from chambers inside DDA Vikas Sadan",
  "L&DO property matters",
  "Property title verification",
  "Property disputes",
];

/**
 * Note for whoever next edits this page: bar enrolment number, law school
 * and other formal qualification details are intentionally left out until
 * verified with the advocate directly — see the project plan. Don't add
 * placeholder or invented credentials here.
 */
const AboutPage = () => {
  const { crumbs, ...seo } = pageSeo.about;

  return (
    <>
      <Seo {...seo} />

      <header className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="eyebrow page-head__eyebrow">About</span>
          <h1 className="page-head__title">
            About the <span className="title-accent">Practice</span>
          </h1>
          <p className="page-head__lead">
            A property law practice built around one advocate, one chamber,
            and direct involvement in every matter from the first reading of
            the papers to the final entry in the record.
          </p>
        </div>
      </header>

      <div className="detail section">
        <div className="container detail__grid">
          <article className="detail__article">
            <Reveal>
              <h2 className="detail__h2 detail__h2--first">Advocate Profile</h2>
              <p className="detail__p">
                <strong>{firm.advocate}</strong> is an advocate practising in
                New Delhi with a focus on property and conveyancing law.
                Clients are advised by him directly, with candour and care, at
                every stage of the matter.
              </p>
            </Reveal>

            <Reveal>
              <h2 className="detail__h2">Professional Experience</h2>
              <p className="detail__p">
                Over {firm.experienceYears} years at the bar, {firm.advocate}{" "}
                has advised owners, families and investors on property
                documentation, registration, title, succession and DDA and
                L&DO matters. His chambers sit within the DDA Vikas Sadan
                premises at INA, in the same complex where a large share of
                Delhi's DDA property work is processed.
              </p>
            </Reveal>

            <Reveal>
              <h2 className="detail__h2">Property Law Focus</h2>
              <ul className="detail__checks">
                {focusAreas.map((item) => (
                  <li key={item}>
                    <IconCheck width={17} height={17} />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="detail__h2">Areas of Practice</h2>
              <p className="detail__p">
                Each of these areas is set out in full, with the documents and
                process involved, on the{" "}
                <Link to="/areas-of-practice">Areas of Practice</Link> page.
              </p>
            </Reveal>

            <Reveal>
              <h2 className="detail__h2">Approach to Legal Work</h2>
              <p className="detail__p">
                Property is rarely just property. It is a family's security,
                its savings and its peace of mind. That is treated as the
                starting point of every matter, not an afterthought: careful
                reading of the documents already in hand, plain explanation of
                what the law requires, and a process carried through to an
                actual entry in the record, not merely advice left on paper.
              </p>
            </Reveal>
          </article>

          <aside className="detail__aside">
            <div className="consult-card">
              <span className="consult-card__eyebrow">Discuss your matter</span>
              <h2 className="consult-card__title">Contact the Office</h2>
              <p className="consult-card__sub">
                {firm.address.line1}, {firm.address.line2}
              </p>
              <div className="consult-card__actions">
                <Link to="/contact" className="btn btn--light">
                  Contact the Office
                  <IconArrow width={17} height={17} />
                </Link>
                <a href={`tel:${firm.phones[0].tel}`} className="btn btn--ghost-light">
                  <IconPhone width={17} height={17} />
                  {firm.phones[0].display}
                </a>
              </div>
              <p className="consult-card__hours">{firm.hours}</p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
