import "./About.css";
import Reveal from "./Reveal.jsx";
import { firm } from "../data/siteInfo.js";
import { IconCheck } from "./Icons.jsx";
import { tiltMove, tiltReset } from "../hooks/tilt.js";

const points = [
  "Focused on property and conveyancing law",
  "Leasehold to freehold: DDA and L&DO",
  "Registration, mutation, deeds and title",
  "Wills, succession and inheritance",
];

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container about__inner">
        {/* Nameplate — stands in for a portrait until a photograph is added */}
        <Reveal className="about__card" onMouseMove={tiltMove} onMouseLeave={tiltReset}>
          <span className="about__est">Est. Property Law Practice</span>
          <div className="about__monogram">
            <span>MKJ</span>
          </div>
          <div className="about__nameplate">
            <strong>{firm.advocate}</strong>
            <span>Advocate · Property Law</span>
          </div>
          <ul className="about__facts">
            <li>
              <span className="about__facts-key">{firm.experienceYears}</span>
              Years of practice
            </li>
            <li>
              <span className="about__facts-key">INA</span>
              Chambers at DDA Vikas Sadan
            </li>
          </ul>
        </Reveal>

        {/* Bio */}
        <Reveal className="about__body" delay={90}>
          <span className="eyebrow">About the Advocate</span>
          <h2 className="section-title about__title">
            A steady hand in <span className="title-accent">Delhi property law</span>
          </h2>
          <p className="about__lead">
            {firm.advocate} is an advocate practising in New Delhi with a focus
            on property and conveyancing law. Over {firm.experienceYears} years
            he has advised owners, families and investors on converting leasehold
            DDA and L&DO properties to freehold, and on registration, deeds,
            title and succession.
          </p>
          <p className="about__lead">
            His chambers sit within the DDA Vikas Sadan premises at INA, and
            clients are advised by him directly, with candour and care at every
            stage of the matter.
          </p>

          <ul className="about__points">
            {points.map((p) => (
              <li key={p}>
                <IconCheck width={18} height={18} />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
