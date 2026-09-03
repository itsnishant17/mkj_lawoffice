import { Link } from "react-router-dom";
import "./Process.css";
import Reveal from "./Reveal.jsx";
import { IconArrow } from "./Icons.jsx";

const steps = [
  {
    no: "01",
    title: "Document Review & Eligibility",
    desc: "We examine your allotment / lease papers, possession letter and dues to confirm the property is eligible for freehold conversion.",
  },
  {
    no: "02",
    title: "Application & Conversion Charges",
    desc: "Preparation and filing of the conversion application before the DDA or L&DO, with computation of conversion charges and clearance of any pending dues.",
  },
  {
    no: "03",
    title: "NOC & Conveyance Deed",
    desc: "Follow-up for the No-Objection Certificate and execution of the Conveyance / Sale Deed that vests freehold title in your name.",
  },
  {
    no: "04",
    title: "Registration & Mutation",
    desc: "Registration at the sub-registrar, payment of stamp duty and updating of municipal records through mutation to complete the transfer.",
  },
];

const Process = () => {
  return (
    <section className="process section" id="process">
      <div className="process__bg" aria-hidden="true" />
      <div className="container">
        <div className="process__head">
          <div>
            <span className="eyebrow">How It Works</span>
            <h2 className="section-title process__title">
              Leasehold to Freehold,{" "}
              <span className="title-accent">step by step</span>
            </h2>
          </div>
          <p className="process__intro">
            A structured process, conducted by the advocate, so you always know
            which stage your conversion has reached. Read the full{" "}
            <Link className="process__link" to="/services/leasehold-to-freehold-conversion">
              leasehold to freehold conversion guide
            </Link>
            .
          </p>
        </div>

        <div className="process__grid">
          {steps.map((step, i) => (
            <Reveal className="process__step" key={step.no} delay={i * 80}>
              <span className="process__no">{step.no}</span>
              <h3 className="process__step-title">{step.title}</h3>
              <p className="process__step-desc">{step.desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="process__cta">
          <p>Not sure where your property stands? Speak with the advocate.</p>
          <a href="#contact" className="btn btn--ink">
            Request a Consultation
            <IconArrow width={18} height={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default Process;
