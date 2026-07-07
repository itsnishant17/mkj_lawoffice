import "./Logo.css";
import mark from "../assets/logo-mark.png";

/**
 * Brand lockup: the firm's original MJK pillar monogram (extracted from
 * logo.png, gold on transparent, so it sits on light and dark alike) beside
 * the wordmark. Text inherits `currentColor`, so each context tints it:
 * white over the dark hero, charcoal on the scrolled bar.
 */
const Logo = ({ className = "" }) => (
  <svg
    className={`logo ${className}`.trim()}
    viewBox="0 0 348 80"
    role="img"
    aria-label="Mukesh Kumar Jha & Advocates"
  >
    <image href={mark} x="0" y="8" width="78" height="64" />
    <line className="logo__rule" x1="97" y1="14" x2="97" y2="66" />
    <text className="logo__name" x="114" y="37">
      Mukesh Kumar Jha
    </text>
    <text className="logo__sub" x="114" y="64">
      &amp; Advocates
    </text>
  </svg>
);

export default Logo;
