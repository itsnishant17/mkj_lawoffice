import Seo from "../components/Seo.jsx";
import Hero from "../components/Hero.jsx";
import Stats from "../components/Stats.jsx";
import Marquee from "../components/Marquee.jsx";
import Services from "../components/Services.jsx";
import Philosophy from "../components/Philosophy.jsx";
import Process from "../components/Process.jsx";
import About from "../components/About.jsx";
import Contact from "../components/Contact.jsx";
import { firm } from "../data/siteInfo.js";

const HomePage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: firm.name,
    description:
      "Property law advocates in New Delhi: leasehold to freehold conversion, registration, mutation, deeds, wills and title matters.",
    telephone: firm.phones[0].tel,
    address: {
      "@type": "PostalAddress",
      streetAddress: firm.address.line1,
      addressLocality: "New Delhi",
      postalCode: "110023",
      addressCountry: "IN",
    },
    openingHours: "Mo-Sa 10:00-19:00",
    founder: { "@type": "Attorney", name: firm.advocate },
  };

  return (
    <>
      <Seo
        title="Mukesh Kumar Jha & Advocates | Property Law Experts, New Delhi"
        description="Property law chambers in New Delhi with 27+ years at the bar. Leasehold to freehold conversion (DDA, L&DO), registration, mutation, deeds, wills and title search."
        path="/"
        jsonLd={[jsonLd]}
      />
      <Hero />
      <Stats />
      <Marquee />
      <Services />
      <Philosophy />
      <Process />
      <About />
      <Contact />
    </>
  );
};

export default HomePage;
