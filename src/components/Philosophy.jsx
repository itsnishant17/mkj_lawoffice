import "./Philosophy.css";
import Reveal from "./Reveal.jsx";
import { firm } from "../data/siteInfo.js";

const line =
  "Property is rarely just property. It is a family's security, its savings and its peace of mind, and it deserves counsel that treats it".split(
    " "
  );

const Philosophy = () => {
  return (
    <section className="philosophy">
      <div className="container">
        <Reveal className="philosophy__inner">
          <span className="eyebrow center philosophy__eyebrow">Our Approach</span>
          <blockquote className="philosophy__quote">
            {line.map((word, i) => (
              <span className="pw" style={{ "--i": i }} key={i}>
                {word}&nbsp;
              </span>
            ))}
            <span className="pw title-accent" style={{ "--i": line.length }}>
              that&nbsp;way.
            </span>
          </blockquote>
          <div className="philosophy__by">
            <span className="philosophy__mark" aria-hidden="true" />
            <div>
              <strong>{firm.advocate}</strong>
              <span>Advocate · {firm.experienceYears} years in property law</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Philosophy;
