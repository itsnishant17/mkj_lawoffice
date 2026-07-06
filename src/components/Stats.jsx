import "./Stats.css";
import Reveal from "./Reveal.jsx";

const stats = [
  { value: "27+", label: "Years in Property Law" },
  { value: "DDA · L&DO", label: "Freehold Conversions" },
  { value: "INA", label: "Chamber at Vikas Sadan" },
  { value: "2", label: "Direct Contact Lines" },
];

const Stats = () => {
  return (
    <section className="stats">
      <div className="container">
        <Reveal className="stats__grid">
          {stats.map((s) => (
            <div className="stats__item" key={s.label}>
              <span className="stats__value">{s.value}</span>
              <span className="stats__label">{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default Stats;
