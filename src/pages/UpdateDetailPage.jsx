import { Navigate, useParams } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import LegalSource from "../components/guide/LegalSource.jsx";
import Disclaimer from "../components/guide/Disclaimer.jsx";
import LastReviewed from "../components/guide/LastReviewed.jsx";
import "./ServicePages.css";
import "../components/guide/Guide.css";
import { getUpdate } from "../data/governmentUpdates.js";
import { buildUpdateSeo } from "../seo/index.js";

const UpdateDetailPage = () => {
  const { slug } = useParams();
  const update = getUpdate(slug);

  if (!update) return <Navigate to="/government-updates" replace />;

  const { crumbs, ...seo } = buildUpdateSeo(update);

  return (
    <>
      <Seo {...seo} />

      <header className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="eyebrow page-head__eyebrow">{update.category}</span>
          <h1 className="page-head__title">{update.title}</h1>
          <p className="page-head__lead">{update.summary}</p>
          <LastReviewed date={update.date} />
        </div>
      </header>

      <div className="detail section">
        <div className="container update-body">
          {update.body.map((p) => (
            <p className="detail__p" key={p.slice(0, 24)}>
              {p}
            </p>
          ))}
          <LegalSource
            sources={update.officialSource ? [update.officialSource] : []}
          />
          <Disclaimer />
        </div>
      </div>
    </>
  );
};

export default UpdateDetailPage;
