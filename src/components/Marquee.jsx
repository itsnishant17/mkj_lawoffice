import "./Marquee.css";

const items = [
  "Property Documentation",
  "Registration",
  "Succession & Mutation",
  "Wills & Inheritance",
  "DDA Matters",
  "L&DO Matters",
  "Title Verification",
  "Property Disputes",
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
