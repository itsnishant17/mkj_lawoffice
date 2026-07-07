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
import ServicesPage from "./pages/ServicesPage.jsx";
import ServiceDetailPage from "./pages/ServiceDetailPage.jsx";

/* Anyone typing the singular /service/<slug> lands on the right page. */
const ServiceSingularRedirect = () => {
  const { slug } = useParams();
  return <Navigate to={`/services/${slug}`} replace />;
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
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/service" element={<Navigate to="/services" replace />} />
          <Route path="/service/:slug" element={<ServiceSingularRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <FloatingCall />
    </>
  );
}

export default App;
