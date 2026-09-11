import Breadcrumbs from "../Breadcrumbs.jsx";
import LastReviewed from "./LastReviewed.jsx";
import KeyTakeaway from "./KeyTakeaway.jsx";
import TableOfContents from "./TableOfContents.jsx";
import LegalSource from "./LegalSource.jsx";
import RelatedGuides from "./RelatedGuides.jsx";
import Disclaimer from "./Disclaimer.jsx";
import { firm } from "../../data/siteInfo.js";
import { IconPhone } from "../Icons.jsx";
import "./Guide.css";

/**
 * Shared template for every Property Guide, per the article structure in the
 * site's content plan: short answer, key takeaway, TOC, detailed sections,
 * situations, common mistakes, Delhi-specific notes, sources, related guides,
 * disclaimer, contact. Deliberately plain — no scroll-reveal animation —
 * since guide pages are meant to load fast and read like documentation, not
 * like the marketing homepage (most visits land here directly from search).
 */
const GuideLayout = ({ guide, crumbs }) => (
  <>
    <header className="page-head">
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <span className="eyebrow page-head__eyebrow">{guide.category}</span>
        <h1 className="page-head__title">{guide.title}</h1>
        <p className="page-head__lead">{guide.shortAnswer}</p>
        <LastReviewed date={guide.lastReviewed} />
      </div>
    </header>

    <div className="detail section">
      <div className="container detail__grid">
        <article className="detail__article guide-article">
          <KeyTakeaway>{guide.keyTakeaway}</KeyTakeaway>

          {guide.sections.map((section, i) => (
            <section key={section.id} id={section.id}>
              <h2 className={i === 0 ? "detail__h2 detail__h2--first" : "detail__h2"}>
                {section.heading}
              </h2>
              {section.body.map((p) => (
                <p className="detail__p" key={p.slice(0, 24)}>
                  {p}
                </p>
              ))}
            </section>
          ))}

          {guide.situations?.length > 0 && (
            <section id="situations">
              <h2 className="detail__h2">Different situations</h2>
              <div className="guide-situations">
                {guide.situations.map((s) => (
                  <div className="guide-situations__item" key={s.title}>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {guide.commonMistakes?.length > 0 && (
            <section id="common-mistakes">
              <h2 className="detail__h2">Common mistakes</h2>
              <div className="guide-mistakes">
                {guide.commonMistakes.map((m) => (
                  <div className="guide-mistakes__item" key={m.title}>
                    <h3>{m.title}</h3>
                    <p>{m.body}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {guide.delhiConsiderations?.length > 0 && (
            <section id="delhi-considerations">
              <h2 className="detail__h2">Delhi-specific considerations</h2>
              {guide.delhiConsiderations.map((p) => (
                <p className="detail__p" key={p.slice(0, 24)}>
                  {p}
                </p>
              ))}
            </section>
          )}

          <LegalSource sources={guide.officialSources} />
          <Disclaimer />
        </article>

        <aside className="detail__aside">
          <TableOfContents items={guide.toc} />

          <div className="consult-card">
            <span className="consult-card__eyebrow">Discuss this matter</span>
            <h2 className="consult-card__title">Speak with {firm.advocate}</h2>
            <p className="consult-card__sub">
              This guide is general information. For advice on your specific
              matter, speak with the advocate directly.
            </p>
            <div className="consult-card__actions">
              <a href={`tel:${firm.phones[0].tel}`} className="btn btn--light">
                <IconPhone width={17} height={17} />
                {firm.phones[0].display}
              </a>
            </div>
          </div>

          <RelatedGuides slugs={guide.relatedSlugs} />
        </aside>
      </div>
    </div>
  </>
);

export default GuideLayout;
