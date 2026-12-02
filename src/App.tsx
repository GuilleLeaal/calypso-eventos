// src/App.tsx
import { useLayoutEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Sectores from "./components/Sectores";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Location from "./components/Location";
import Footer from "./components/Footer";
import NuestraHistoria from "./pages/NuestraHistoria";
import ReviewPage from "./pages/ReviewPage";
import ReviewsPreview from "./components/ReviewsPreview";
import { BudgetInquiryProvider } from "./components/BudgetInquiry";
import AdminReservationsPage from "./pages/AdminReservationsPage";
import VideoTour from "./components/VideoTour";
import PrivacidadPage from "./pages/PrivacidadPage";
import TerminosPage from "./pages/TerminosPage";
import PublicPageIntro from "./components/PublicPageIntro";

function Home() {
  useLayoutEffect(() => {
    // Al entrar desde otra página, la sección existe recién cuando se monta Inicio.
    const sectionId = window.location.hash.slice(1);
    if (sectionId) document.getElementById(sectionId)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <main>
      <Hero />

      <Services />
      <VideoTour />
      <Sectores />
      <Location />
      <ReviewsPreview />
    </main>
  );
}

export default function App() {
  return (
    <PublicPageIntro><BudgetInquiryProvider><div id="top" className="min-h-screen bg-rustic-ivory text-rustic-espresso">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nuestra-historia" element={<NuestraHistoria />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/dejar-resena" element={<ReviewPage />} />
        <Route path="/reservar" element={<Navigate to="/" replace />} />
        <Route path="/admin-calypso" element={<AdminReservationsPage />} />
        <Route path="/privacidad" element={<PrivacidadPage />} />
        <Route path="/terminos" element={<TerminosPage />} />
      </Routes>

      <Footer />
    </div></BudgetInquiryProvider></PublicPageIntro>
  );
}
