import "./Stats.css";
import Reveal from "./Reveal.jsx";
import useCountUp from "../hooks/useCountUp.js";

const Experience = () => {
  const [ref, value] = useCountUp(27);
  return (
    <span ref={ref} className="stats__value">
      {value}+
    </span>
  );
};

const Stats = () => {
  return (
    <section className="stats">
      <div className="container">
        <Reveal className="stats__grid">
          <div className="stats__item">
            <Experience />
            <span className="stats__label">Years in Property Law</span>
          </div>
          <div className="stats__item">
            <span className="stats__value">DDA · L&amp;DO</span>
            <span className="stats__label">Freehold Conversions</span>
          </div>
          <div className="stats__item">
            <span className="stats__value">Vikas Sadan</span>
            <span className="stats__label">Chambers at INA, New Delhi</span>
          </div>
          <div className="stats__item">
            <span className="stats__value">Mon – Sat</span>
            <span className="stats__label">Open 10:00 AM – 7:00 PM</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Stats;
