import { Link } from "react-router-dom";
import { IconArrow } from "../Icons.jsx";

const GuideCard = ({ guide }) => (
  <Link to={`/property-guides/${guide.slug}`} className="guide-card">
    <span className="guide-card__category">{guide.category}</span>
    <h3 className="guide-card__title">{guide.title}</h3>
    <p className="guide-card__desc">{guide.shortAnswer}</p>
    <span className="guide-card__more" aria-hidden="true">
      Read the guide
      <IconArrow width={15} height={15} />
    </span>
  </Link>
);

export default GuideCard;
