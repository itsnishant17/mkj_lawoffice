import { Link } from "react-router-dom";
import "./Breadcrumbs.css";

/**
 * Breadcrumb trail. `items` is an array of { label, to } where the last item
 * (current page) may omit `to`. Pairs with BreadcrumbList JSON-LD emitted by
 * the page's <Seo>.
 */
const Breadcrumbs = ({ items }) => (
  <nav className="crumbs" aria-label="Breadcrumb">
    <ol>
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <li key={item.label}>
            {last || !item.to ? (
              <span aria-current={last ? "page" : undefined}>{item.label}</span>
            ) : (
              <Link to={item.to}>{item.label}</Link>
            )}
            {!last && <span className="crumbs__sep">/</span>}
          </li>
        );
      })}
    </ol>
  </nav>
);

export default Breadcrumbs;
