import "./App.css";
import { Routes, Route, Navigate, useParams } from "react-router-dom";

import Preloader from "./components/Preloader.jsx";
import Cursor from "./components/Cursor.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import ScrollManager from "./components/ScrollManager.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import FloatingCall from "./components/FloatingCall.jsx";

import HomePage from "./pages/HomePage.jsx";
import AreasOfPracticePage from "./pages/AreasOfPracticePage.jsx";
import AreaDetailPage from "./pages/AreaDetailPage.jsx";
import GuidesIndexPage from "./pages/GuidesIndexPage.jsx";
import GuideDetailPage from "./pages/GuideDetailPage.jsx";
import UpdatesIndexPage from "./pages/UpdatesIndexPage.jsx";
import UpdateDetailPage from "./pages/UpdateDetailPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

/* The old /services/<slug> URLs redirect to their new home under the
   consolidated Areas of Practice IA (see the project plan's mapping table).
   Freehold conversion specifically moved to its own Property Guide rather
   than staying a top-level area. */
const OLD_SERVICE_REDIRECTS = {
  "leasehold-to-freehold-conversion": "/property-guides/leasehold-to-freehold-delhi",
  "property-registration": "/areas-of-practice/property-registration",
  "property-mutation": "/areas-of-practice/property-succession",
  "deed-drafting": "/areas-of-practice/property-documentation",
  "power-of-attorney": "/areas-of-practice/property-documentation",
  "legal-heir-succession-certificate": "/areas-of-practice/property-succession",
  "will-drafting-inheritance": "/areas-of-practice/wills-inheritance",
  "title-search-legal-opinion": "/areas-of-practice/property-verification",
  "stamp-duty-valuation": "/areas-of-practice/property-registration",
  "certified-copies": "/areas-of-practice/property-verification",
  "dda-documentation-regularization": "/areas-of-practice/dda-property-matters",
};

const OldServiceRedirect = () => {
  const { slug } = useParams();
  return <Navigate to={OLD_SERVICE_REDIRECTS[slug] || "/areas-of-practice"} replace />;
};

function App() {
  return (
    <>
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <ScrollManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/areas-of-practice" element={<AreasOfPracticePage />} />
          <Route path="/areas-of-practice/:slug" element={<AreaDetailPage />} />

          <Route path="/property-guides" element={<GuidesIndexPage />} />
          <Route path="/property-guides/:slug" element={<GuideDetailPage />} />

          <Route path="/government-updates" element={<UpdatesIndexPage />} />
          <Route path="/government-updates/:slug" element={<UpdateDetailPage />} />

          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Legacy /services URLs — kept as redirects, not removed outright */}
          <Route path="/services" element={<Navigate to="/areas-of-practice" replace />} />
          <Route path="/services/:slug" element={<OldServiceRedirect />} />
          <Route path="/service" element={<Navigate to="/areas-of-practice" replace />} />
          <Route path="/service/:slug" element={<OldServiceRedirect />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <FloatingCall />
    </>
  );
}

export default App;
