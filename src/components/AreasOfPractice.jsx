import { Link } from "react-router-dom";
import "./Services.css";
import AreasOfPracticeGrid from "./AreasOfPracticeGrid.jsx";
import { IconArrow } from "./Icons.jsx";

/* Home-page practice areas section, backed by the shared grid. */
const AreasOfPractice = () => {
  return (
    <section className="services section" id="areas-of-practice">
      <div className="container">
        <div className="section-head--center">
          <span className="eyebrow center">Areas of Practice</span>
          <h2 className="section-title">
            Property Law, <span className="title-accent">Area by Area</span>
          </h2>
          <p className="section-lead">
            Documentation, registration, succession, DDA and L&DO matters,
            title verification and disputes, a single chamber for every stage
            of your property matter.
          </p>
        </div>

        <AreasOfPracticeGrid />

        <div className="services__more-wrap">
          <Link to="/areas-of-practice" className="btn btn--ink">
            Explore Areas of Practice
            <IconArrow width={18} height={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AreasOfPractice;
