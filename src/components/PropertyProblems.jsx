import { Link } from "react-router-dom";
import "./Process.css";
import Reveal from "./Reveal.jsx";
import { IconArrow } from "./Icons.jsx";

/* "Common Property Matters" — reuses the Process section's numbered-grid
   visual, repurposed from a freehold-conversion-only walkthrough into entry
   points for the situations that actually bring people to the site. Each
   links to whichever page answers it best, a guide where one exists, an
   area of practice page otherwise. */
const problems = [
  {
    no: "01",
    title: "Property Owner Has Died",
    desc: "The record is still in the deceased owner's name and the family isn't sure what happens next.",
    to: "/property-guides/property-transfer-after-death-delhi",
  },
  {
    no: "02",
    title: "Property Without a Will",
    desc: "There is no Will. Property passes by intestate succession, in shares defined by the applicable law.",
    to: "/property-guides/property-owner-died-without-will",
  },
  {
    no: "03",
    title: "Multiple Legal Heirs",
    desc: "Several heirs share one property and need to agree on mutation, division or sale.",
    to: "/property-guides/property-transfer-multiple-legal-heirs",
  },
  {
    no: "04",
    title: "Mutation After Death",
    desc: "Municipal or DDA records need to be updated to reflect the heirs after a death.",
    to: "/property-guides/property-mutation-after-death-delhi",
  },
  {
    no: "05",
    title: "One Heir Wants to Relinquish Their Share",
    desc: "A co-heir wishes to give up their share in favour of the others, in writing and on record.",
    to: "/property-guides/relinquishment-deed-after-death",
  },
  {
    no: "06",
    title: "Property Documents Need Correction",
    desc: "A name, area or description is wrong in a deed or record and needs to be put right.",
    to: "/areas-of-practice/property-documentation",
  },
  {
    no: "07",
    title: "DDA Property Transfer",
    desc: "A DDA flat or plot needs conveyance, regularization, or transfer after a death.",
    to: "/property-guides/dda-property-after-death",
  },
  {
    no: "08",
    title: "Property Registration",
    desc: "A sale, gift or lease needs to be registered correctly, with the right stamp duty.",
    to: "/areas-of-practice/property-registration",
  },
  {
    no: "09",
    title: "Family Property Disputes",
    desc: "Owners or heirs disagree on use, possession or sale, and need a way through it.",
    to: "/areas-of-practice/property-disputes",
  },
];

const PropertyProblems = () => (
  <section className="process section" id="property-problems">
    <div className="process__bg" aria-hidden="true" />
    <div className="container">
      <div className="process__head">
        <div>
          <span className="eyebrow">Where To Start</span>
          <h2 className="section-title process__title">
            Common <span className="title-accent">Property Matters</span>
          </h2>
        </div>
        <p className="process__intro">
          Most enquiries start as one of these. Find the one closest to your
          situation, or{" "}
          <Link className="process__link" to="/contact">
            contact the office
          </Link>{" "}
          directly.
        </p>
      </div>

      <div className="process__grid problems__grid">
        {problems.map((p, i) => (
          <Reveal className="process__step" key={p.no} delay={(i % 4) * 60}>
            <span className="process__no">{p.no}</span>
            <h3 className="process__step-title">{p.title}</h3>
            <p className="process__step-desc">{p.desc}</p>
            <Link to={p.to} className="problems__link">
              Read more
              <IconArrow width={14} height={14} />
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default PropertyProblems;
