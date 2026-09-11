import { Link } from "react-router-dom";
import { IconArrow } from "./Icons.jsx";

const formatted = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

const UpdateCard = ({ update }) => (
  <Link to={`/government-updates/${update.slug}`} className="guide-card">
    <span className="guide-card__category">{update.category}</span>
    <h3 className="guide-card__title">{update.title}</h3>
    <p className="guide-card__desc">{update.summary}</p>
    <span className="guide-card__more" aria-hidden="true">
      {formatted(update.date)}
      <IconArrow width={15} height={15} />
    </span>
  </Link>
);

export default UpdateCard;
