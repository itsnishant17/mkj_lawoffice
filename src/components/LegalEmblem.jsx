import "./LegalEmblem.css";

/**
 * Hero emblem: a registered deed (folded corner, text lines, gold signature,
 * ribboned seal) lit by a soft sunrise from the top-right corner — the
 * chamber's work as sunshine on a client's papers. Fine line style; the
 * glow, shafts and rays breathe slowly (still for reduced-motion users).
 */
const LegalEmblem = () => (
  <svg
    className="emblem"
    viewBox="0 0 240 210"
    role="img"
    aria-label="A registered deed with seal and signature, lit by sunlight from the corner"
  >
    <defs>
      <radialGradient id="emblemSun" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#e7d3ac" stopOpacity="0.6" />
        <stop offset="40%" stopColor="#c9a15c" stopOpacity="0.2" />
        <stop offset="85%" stopColor="#c9a15c" stopOpacity="0.02" />
        <stop offset="100%" stopColor="#c9a15c" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* sun core at the corner */}
    <circle className="emblem__sun" cx="206" cy="16" r="30" fill="url(#emblemSun)" />

    {/* soft wide light shafts falling toward the sheet */}
    <g className="emblem__shafts">
      <path className="emblem__ray" style={{ strokeWidth: 16, opacity: 0.055 }} d="M196 26 L106 118" />
      <path className="emblem__ray" style={{ strokeWidth: 11, opacity: 0.05 }} d="M206 42 L142 148" />
      <path className="emblem__ray" style={{ strokeWidth: 9, opacity: 0.045 }} d="M182 16 L120 42" />
    </g>

    {/* rays converging on the sun point */}
    <g className="emblem__rays">
      <path className="emblem__ray" style={{ strokeWidth: 2.6, opacity: 0.9 }} d="M178.9 21.8 L153.7 28.6" />
      <path className="emblem__ray" style={{ strokeWidth: 2.2, opacity: 0.65 }} d="M184 32 L168 44" />
      <path className="emblem__ray" style={{ strokeWidth: 2.2, opacity: 0.75 }} d="M194.5 40.7 L183.7 62.1" />
      <path className="emblem__ray" style={{ strokeWidth: 2, opacity: 0.5 }} d="M205 43.7 L203.2 61.5" />
      <path className="emblem__ray" style={{ strokeWidth: 2, opacity: 0.45 }} d="M180.3 11.2 L164.4 9.6" />
    </g>

    {/* glints where the light catches the paper's edges */}
    <path className="emblem__ray" style={{ strokeWidth: 2.6, opacity: 0.55 }} d="M108 32 h24" />
    <path className="emblem__ray" style={{ strokeWidth: 2.6, opacity: 0.45 }} d="M162 62 v20" />

    {/* dust motes in the light */}
    <circle className="emblem__dot" style={{ opacity: 0.5 }} cx="152" cy="52" r="1.9" />
    <circle className="emblem__dot" style={{ opacity: 0.32 }} cx="132" cy="74" r="1.4" />
    <circle className="emblem__dot" style={{ opacity: 0.4 }} cx="172" cy="86" r="1.2" />

    {/* back sheet, offset for depth */}
    <path className="emblem__faint" d="M92 20h58l24 24v112a6 6 0 0 1-6 6h-24" />

    {/* deed sheet with folded corner */}
    <path
      className="emblem__line"
      d="M74 32h60l28 28v116a6 6 0 0 1-6 6H74a6 6 0 0 1-6-6V38a6 6 0 0 1 6-6Z"
    />
    <path className="emblem__line" d="M134 32v22a6 6 0 0 0 6 6h22" />

    {/* text lines */}
    <path className="emblem__thin" d="M84 82h64M84 96h64M84 110h64M84 124h40" />

    {/* gold signature */}
    <path className="emblem__gold" d="M84 146c6-9 11 5 17-2s10 4 16-2 8 2 12-3" />

    {/* seal with ribbons */}
    <circle className="emblem__gold" cx="143" cy="156" r="10" />
    <circle className="emblem__dot" cx="143" cy="156" r="3.2" />
    <path className="emblem__gold" d="M138.5 165.5l-3.5 8M147.5 165.5l3.5 8" />
  </svg>
);

export default LegalEmblem;
