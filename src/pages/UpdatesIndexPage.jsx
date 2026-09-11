import Seo from "../components/Seo.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import UpdateCard from "../components/UpdateCard.jsx";
import "./ServicePages.css";
import "../components/guide/Guide.css";
import { governmentUpdates } from "../data/governmentUpdates.js";
import { pageSeo } from "../seo/index.js";

const UpdatesIndexPage = () => {
  const { crumbs, ...seo } = pageSeo.governmentUpdates;

  return (
    <>
      <Seo {...seo} />

      <header className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="eyebrow page-head__eyebrow">Government Updates</span>
          <h1 className="page-head__title">
            Property Procedure, <span className="title-accent">As It Changes</span>
          </h1>
          <p className="page-head__lead">
            DDA, L&DO, Sub-Registrar and circle rate updates that affect
            property owners in Delhi, tracked and explained as they are
            notified, each linked to its official source.
          </p>
        </div>
      </header>

      <section className="section services-index">
        <div className="container">
          {governmentUpdates.length > 0 ? (
            <div className="guide-grid">
              {governmentUpdates.map((update) => (
                <UpdateCard update={update} key={update.slug} />
              ))}
            </div>
          ) : (
            <p className="detail__p">
              No updates are posted yet. Only verified notices from official
              sources are published here.
            </p>
          )}
        </div>
      </section>
    </>
  );
};

export default UpdatesIndexPage;
