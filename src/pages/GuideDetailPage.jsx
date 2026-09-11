import { Navigate, useParams } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import GuideLayout from "../components/guide/GuideLayout.jsx";
import "./ServicePages.css";
import { getGuide } from "../data/guides.js";
import { buildGuideSeo } from "../seo/index.js";

const GuideDetailPage = () => {
  const { slug } = useParams();
  const guide = getGuide(slug);

  if (!guide) return <Navigate to="/property-guides" replace />;

  const { crumbs, ...seo } = buildGuideSeo(guide);

  return (
    <>
      <Seo {...seo} />
      <GuideLayout guide={guide} crumbs={crumbs} />
    </>
  );
};

export default GuideDetailPage;
