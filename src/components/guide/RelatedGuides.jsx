import { Link } from "react-router-dom";
import { guides } from "../../data/guides.js";
import { IconArrow } from "../Icons.jsx";

/* Reuses the .related card styling already established for area detail
   pages (see ServicePages.css), so guides and areas of practice look like
   one coherent site rather than two different templates. */
const RelatedGuides = ({ slugs }) => {
  const related = (slugs || [])
    .map((slug) => guides.find((g) => g.slug === slug))
    .filter(Boolean);

  if (!related.length) return null;

  return (
    <div className="related">
      <h2 className="related__title">Related guides</h2>
      <ul>
        {related.map((g) => (
          <li key={g.slug}>
            <Link to={`/property-guides/${g.slug}`}>
              {g.title}
              <IconArrow width={15} height={15} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RelatedGuides;
