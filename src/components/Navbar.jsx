import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import Logo from "./Logo.jsx";
import { firm, navLinks } from "../data/siteInfo.js";
import { IconPhone } from "./Icons.jsx";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const primaryPhone = firm.phones[0];

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner container">
        <Link to="/" className="navbar__brand" aria-label={`${firm.name}, home`}>
          <Logo className="navbar__logo" />
        </Link>

        <nav className="navbar__nav" aria-label="Primary">
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="navbar__link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a
            href={`tel:${primaryPhone.tel}`}
            className={`btn ${scrolled ? "btn--ink" : "btn--light"} navbar__cta`}
          >
            <IconPhone width={18} height={18} />
            <span>{primaryPhone.display}</span>
          </a>
        </div>

        <button
          className={`navbar__toggle ${menuOpen ? "is-open" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`navbar__drawer ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
      >
        <nav
          className="navbar__drawer-panel"
          aria-label="Mobile"
          onClick={(e) => e.stopPropagation()}
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${primaryPhone.tel}`}
            className="btn btn--ink navbar__drawer-cta"
            onClick={() => setMenuOpen(false)}
          >
            <IconPhone width={18} height={18} />
            {primaryPhone.display}
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
