import "./LegalEmblem.css";

/**
 * A restrained neoclassical facade — columns beneath a pediment — evoking
 * both the courthouse (law) and property. Fine monochrome lines with a single
 * gold accent; no ornament, no motion. Echoes the firm's pillar logo.
 */
const LegalEmblem = () => (
  <svg
    className="emblem"
    viewBox="0 0 240 210"
    role="img"
    aria-label="Mukesh Kumar Jha & Advocates — property law"
  >
    {/* pediment (roof) */}
    <path className="emblem__gold" d="M54 90 L120 48 L186 90" />
    <circle className="emblem__dot" cx="120" cy="73" r="3.4" />

    {/* entablature */}
    <path className="emblem__line" d="M60 90 H180 M64 99 H176" />

    {/* capitals + bases */}
    <path className="emblem__line" d="M66 101 H174 M66 157 H174" />

    {/* columns */}
    <path
      className="emblem__col"
      d="M76 101 V157 M98 101 V157 M120 101 V157 M142 101 V157 M164 101 V157"
    />

    {/* platform + steps */}
    <path
      className="emblem__line"
      d="M60 159 H180 M52 167 H188 M44 175 H196"
    />

    {/* gold ground line */}
    <path className="emblem__gold" d="M40 184 H200" />
  </svg>
);

export default LegalEmblem;
