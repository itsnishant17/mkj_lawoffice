import { Link } from "react-router-dom";
import "./Footer.css";
import Logo from "./Logo.jsx";
import { firm, navLinks } from "../data/siteInfo.js";
import { areasOfPractice } from "../data/areasOfPractice.js";
import { IconPhone, IconPin } from "./Icons.jsx";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo className="footer__logo" />
          <p className="footer__blurb">
            Advocate and legal consultant for property law in New Delhi.
            Documentation, registration, succession, DDA and L&DO matters,
            title verification and property disputes.
          </p>
          <div className="footer__contact">
            <a href={`tel:${firm.phones[0].tel}`}>
              <IconPhone width={18} height={18} />
              {firm.phones[0].display}
            </a>
            <span>
              <IconPin width={18} height={18} />
              {firm.address.line1}, {firm.address.line2}
            </span>
          </div>
        </div>

        <div className="footer__col">
          <h4>Navigate</h4>
          <ul>
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Areas of Practice</h4>
          <ul>
            {areasOfPractice
              .filter((a) => a.slug !== "property-law")
              .slice(0, 6)
              .map((a) => (
                <li key={a.slug}>
                  <Link to={`/areas-of-practice/${a.slug}`}>{a.title}</Link>
                </li>
              ))}
            <li>
              <Link to="/areas-of-practice" className="footer__all-link">
                All areas of practice
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Resources</h4>
          <ul>
            <li>
              <Link to="/property-guides">Property Guides</Link>
            </li>
            <li>
              <Link to="/government-updates">Government Updates</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container">
        <p className="footer__disclaimer">
          <strong>Disclaimer:</strong> In compliance with the rules of the Bar
          Council of India, this website is for informational purposes only and
          does not constitute solicitation, advertisement or legal advice. Any
          reliance you place on the information here is at your own discretion.
          Contacting the firm does not create an advocate–client relationship.
        </p>
      </div>

      <div className="footer__watermark" aria-hidden="true">
        MKJ &amp; Advocates
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span>
            © {year} {firm.name}. All rights reserved.
          </span>
          <span>Chamber No. 8, DDA Vikas Sadan, INA, New Delhi 110023</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
