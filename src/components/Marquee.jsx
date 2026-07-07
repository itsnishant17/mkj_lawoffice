import "./Marquee.css";

const items = [
  "Leasehold to Freehold",
  "Registration",
  "Mutation",
  "Deed Drafting",
  "Title Search",
  "Wills & Succession",
  "Stamp Duty",
  "DDA Matters",
];

/* Infinite ticker of outlined practice areas — content is decorative,
   duplicated once so the loop tiles seamlessly. */
const Marquee = () => (
  <div className="marquee" aria-hidden="true">
    <div className="marquee__track">
      {[...items, ...items].map((t, i) => (
        <span className="marquee__item" key={i}>
          {t}
          <span className="marquee__star">✦</span>
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
