import "./Footer.css";
import logo from "../assets/logo.png";
import { firm, navLinks } from "../data/siteInfo.js";
import { services } from "../data/services.js";
import { IconPhone, IconPin } from "./Icons.jsx";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src={logo} alt={firm.name} className="footer__logo" />
          <p className="footer__blurb">
            Advocate and legal consultant for property law in New Delhi.
            Counsel on leasehold-to-freehold conversion, registration, deeds
            and inheritance.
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
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Practice Areas</h4>
          <ul>
            {services.slice(0, 6).map((s) => (
              <li key={s.title}>
                <a href="#services">{s.title}</a>
              </li>
            ))}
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
