import "./LegalEmblem.css";

/**
 * Hero emblem: a judicial stamp paper — denomination header with a revenue
 * stamp, decorative border, handwritten deed lines, a gold signature, an
 * official round Sub-Registrar seal and a rectangular office stamp — lit by a
 * soft sunrise from the top-right. The chamber's work as sunshine on a
 * client's papers. The glow breathes slowly (still for reduced-motion users).
 */
const SHEET = "M74 32h60l28 28v116a6 6 0 0 1-6 6H74a6 6 0 0 1-6-6V38a6 6 0 0 1 6-6Z";

const LegalEmblem = () => (
  <svg
    className="emblem"
    viewBox="0 0 240 210"
    role="img"
    aria-label="A registered stamp paper with an official Sub-Registrar seal, lit by soft sunlight from the corner"
  >
    <defs>
      <radialGradient id="emSun" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#f3e6c8" stopOpacity="0.75" />
        <stop offset="35%" stopColor="#e7d3ac" stopOpacity="0.3" />
        <stop offset="70%" stopColor="#c9a15c" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#c9a15c" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="emCone" gradientUnits="userSpaceOnUse" x1="208" y1="10" x2="96" y2="130">
        <stop offset="0" stopColor="#e7d3ac" stopOpacity="0.15" />
        <stop offset="0.55" stopColor="#e7d3ac" stopOpacity="0.03" />
        <stop offset="1" stopColor="#e7d3ac" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="emPaperSun" gradientUnits="userSpaceOnUse" x1="158" y1="46" x2="82" y2="168">
        <stop offset="0" stopColor="#e7d3ac" stopOpacity="0.18" />
        <stop offset="0.5" stopColor="#e7d3ac" stopOpacity="0.05" />
        <stop offset="1" stopColor="#e7d3ac" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="emHot" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#f3e6c8" stopOpacity="0.22" />
        <stop offset="60%" stopColor="#e7d3ac" stopOpacity="0.05" />
        <stop offset="100%" stopColor="#e7d3ac" stopOpacity="0" />
      </radialGradient>
      <clipPath id="emSheet">
        <path d={SHEET} />
      </clipPath>
      <filter id="emBlur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
    </defs>

    {/* sunlight — breathes slowly */}
    <g className="emblem__light">
      <polygon points="214,2 150,168 58,86" fill="url(#emCone)" filter="url(#emBlur)" />
      <circle cx="207" cy="13" r="42" fill="url(#emSun)" />
    </g>

    {/* back sheet, offset for depth */}
    <path className="emblem__faint" d="M92 20h58l24 24v112a6 6 0 0 1-6 6h-24" />

    {/* paper surface + sun wash */}
    <path fill="rgba(240,238,232,0.06)" d={SHEET} />
    <g clipPath="url(#emSheet)">
      <path fill="url(#emPaperSun)" d={SHEET} />
      <circle cx="150" cy="58" r="58" fill="url(#emHot)" />
    </g>

    {/* sheet outline + fold */}
    <path className="emblem__line" d={SHEET} />
    <path className="emblem__line" d="M134 32v22a6 6 0 0 0 6 6h22" />

    {/* decorative stamp-paper border */}
    <rect className="emblem__frame" x="80" y="66" width="76" height="106" rx="3" />
    <rect className="emblem__frame" x="83" y="69" width="70" height="100" rx="2" opacity="0.6" />

    {/* denomination header: revenue-stamp vignette + text + rule */}
    <rect className="emblem__stamp2" x="80" y="40" width="24" height="20" rx="2" />
    <ellipse className="emblem__stamp2" cx="92" cy="50" rx="6.5" ry="7.5" />
    <circle className="emblem__dot" cx="92" cy="49" r="2" style={{ opacity: 0.55 }} />
    <path className="emblem__ink" d="M112 46h36M112 53h28" />
    <path className="emblem__frame" d="M74 62h60" />

    {/* handwritten deed body */}
    <g className="emblem__ink">
      <path d="M88 84 q5 -2.5 10 0 t10 0 t10 0 t10 0 t10 0" />
      <path d="M88 94 q5 -2.5 10 0 t10 0 t10 0 t10 0 t10 0" />
      <path d="M88 104 q5 -2.5 10 0 t10 0 t10 0 t8 0" />
      <path d="M88 118 q5 -2.5 10 0 t10 0 t10 0 t10 0 t10 0" />
      <path d="M88 128 q5 -2.5 10 0 t10 0 t10 0 t6 0" />
    </g>

    {/* gold signature */}
    <path className="emblem__gold" d="M86 144c6-8 10 5 16-1s9 4 15-1 7 2 11-2" />

    {/* official round Sub-Registrar seal (tilted) */}
    <g className="emblem__stamp" transform="rotate(-11 140 152)">
      <circle cx="140" cy="152" r="15" />
      <circle cx="140" cy="152" r="10.5" />
      <path d="M140 138v2.4M140 163.6v2.4M125 152h2.4M152.6 152h2.4M129.4 141.4l1.7 1.7M148.9 161l1.7 1.7M150.6 141.4l-1.7 1.7M131.1 161l-1.7 1.7" />
      {/* centre emblem: tiny pillared crest */}
      <path d="M136 148 L140 144.5 L144 148" strokeWidth="1.3" />
      <path d="M138 148v6M142 148v6" strokeWidth="1.3" />
      <path d="M135.5 155h9" strokeWidth="1.3" />
    </g>

    {/* rectangular office stamp (tilted) */}
    <g className="emblem__stamp2" transform="rotate(7 100 162)">
      <rect x="84" y="154" width="34" height="16" rx="2" />
      <path d="M89 160h24M89 165h16" strokeWidth="1.2" />
    </g>

    {/* dust motes in the light */}
    <circle className="emblem__dot" style={{ opacity: 0.4 }} cx="158" cy="50" r="1.6" />
    <circle className="emblem__dot" style={{ opacity: 0.26 }} cx="176" cy="86" r="1.1" />
  </svg>
);

export default LegalEmblem;
