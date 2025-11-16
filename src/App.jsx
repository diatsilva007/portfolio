import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Header from "./components/Header.jsx";
import HomeSection from "./components/HomeSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import PortfolioSection from "./components/PortfolioSection.jsx";
import TestimonialsSection from "./components/TestimonialsSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";
import PageTransition from "./components/PageTransition.jsx";
import AboutMePage from "./pages/AboutMePage.jsx";
import WebDevelopmentPage from "./pages/WebDevelopmentPage.jsx";
import FullStackDevelopmentPage from "./pages/FullStackDevelopmentPage.jsx";
import MobileDevelopmentPage from "./pages/MobileDevelopmentPage.jsx";

const App = () => {
  const location = useLocation();

  // Inicializar AOS apenas uma vez
  useEffect(() => {
    console.log("🎨 Inicializando AOS...");
    AOS.init({
      duration: 1000,
      easing: "ease-out-cubic",
      once: false,
      offset: 100,
      delay: 0,
      mirror: true,
      anchorPlacement: "top-bottom",
      disable: false,
    });
    console.log("✅ AOS inicializado com sucesso!");
  }, []); // Array vazio = executa apenas uma vez

  useEffect(() => {
    // Atualizar AOS após carregar a página
    const refreshAOS = () => {
      setTimeout(() => {
        console.log("🔄 Refreshing AOS...");
        AOS.refresh();
      }, 100);
    };

    refreshAOS();

    const onLoad = () => {
      AOS.refresh();
      refreshAOS();
    };
    const onResize = () => AOS.refresh();

    const checkScroll = () => {
      const y =
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;

      if (y > 10) {
        document.body.classList.add("scrolled");
      } else {
        document.body.classList.remove("scrolled");
      }
    };

    // Adiciona listeners em window e document para garantir captura
    window.addEventListener("load", onLoad);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", checkScroll, { passive: true });
    document.addEventListener("scroll", checkScroll, { passive: true });

    // Executa imediatamente
    checkScroll();

    return () => {
      window.removeEventListener("load", onLoad);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", checkScroll);
      document.removeEventListener("scroll", checkScroll);
    };
  }, [location.pathname]);

  // Refresh AOS quando a rota muda
  useEffect(() => {
    setTimeout(() => {
      AOS.refresh();
    }, 300);
  }, [location.pathname]);

  return (
    <>
      <ScrollToTop />
      <Header />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <main>
                  <HomeSection />
                  <ServicesSection />
                  <PortfolioSection />
                  <TestimonialsSection />
                  <AboutSection />
                  <ContactSection />
                </main>
              </PageTransition>
            }
          />
          <Route
            path="/about-me"
            element={
              <PageTransition>
                <AboutMePage />
              </PageTransition>
            }
          />
          <Route
            path="/services/web-development"
            element={
              <PageTransition>
                <WebDevelopmentPage />
              </PageTransition>
            }
          />
          <Route
            path="/services/full-stack"
            element={
              <PageTransition>
                <FullStackDevelopmentPage />
              </PageTransition>
            }
          />
          <Route
            path="/services/mobile"
            element={
              <PageTransition>
                <MobileDevelopmentPage />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
      <Footer />
      <BackToTop />
    </>
  );
};

export default App;
