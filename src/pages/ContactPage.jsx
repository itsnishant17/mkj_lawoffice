import "./ServicePages.css";
import Seo from "../components/Seo.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import Contact from "../components/Contact.jsx";
import { pageSeo } from "../seo/index.js";

const ContactPage = () => {
  const { crumbs, ...seo } = pageSeo.contact;

  return (
    <>
      <Seo {...seo} />

      <header className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="eyebrow page-head__eyebrow">Contact</span>
          <h1 className="page-head__title">
            Contact the <span className="title-accent">Office</span>
          </h1>
          <p className="page-head__lead">
            Share a few details about the property and the matter, or call
            the chambers directly during working hours.
          </p>
        </div>
      </header>

      <Contact />
    </>
  );
};

export default ContactPage;
