import Seo from "../components/Seo.jsx";
import Hero from "../components/Hero.jsx";
import Stats from "../components/Stats.jsx";
import Marquee from "../components/Marquee.jsx";
import Services from "../components/Services.jsx";
import Philosophy from "../components/Philosophy.jsx";
import Process from "../components/Process.jsx";
import About from "../components/About.jsx";
import Contact from "../components/Contact.jsx";
import { pageSeo } from "../seo/index.js";

const HomePage = () => {
  return (
    <>
      <Seo {...pageSeo.home} />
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
