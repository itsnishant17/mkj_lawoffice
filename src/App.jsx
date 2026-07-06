import "./App.css";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import Services from "./components/Services.jsx";
import Philosophy from "./components/Philosophy.jsx";
import Process from "./components/Process.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import FloatingCall from "./components/FloatingCall.jsx";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Philosophy />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingCall />
    </>
  );
}

export default App;
