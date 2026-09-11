import Seo from "../components/Seo.jsx";
import Hero from "../components/Hero.jsx";
import Stats from "../components/Stats.jsx";
import AreasOfPractice from "../components/AreasOfPractice.jsx";
import PropertyProblems from "../components/PropertyProblems.jsx";
import Philosophy from "../components/Philosophy.jsx";
import Marquee from "../components/Marquee.jsx";
import About from "../components/About.jsx";
import PropertyGuidesTeaser from "../components/PropertyGuidesTeaser.jsx";
import GovernmentUpdatesTeaser from "../components/GovernmentUpdatesTeaser.jsx";
import Contact from "../components/Contact.jsx";
import { pageSeo } from "../seo/index.js";

const HomePage = () => {
  return (
    <>
      <Seo {...pageSeo.home} />
      <Hero />
      <Stats />
      <AreasOfPractice />
      <PropertyProblems />
      <Philosophy />
      <Marquee />
      <About />
      <PropertyGuidesTeaser />
      <GovernmentUpdatesTeaser />
      <Contact />
    </>
  );
};

export default HomePage;
