import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Navigate, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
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
import CookieConsent from "./components/CookieConsent.jsx";
import PageTransition from "./components/PageTransition.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";
import Seo, { getPageSeo } from "./components/Seo.jsx";
import AboutMePage from "./pages/AboutMePage.jsx";
import WebDevelopmentPage from "./pages/WebDevelopmentPage.jsx";
import FullStackDevelopmentPage from "./pages/FullStackDevelopmentPage.jsx";
import MobileDevelopmentPage from "./pages/MobileDevelopmentPage.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";

const App = () => {
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const [whatsappOpen, setWhatsappOpen] = useState(false);

  // Tab animation effect
  useEffect(() => {
    const originalTitle = getPageSeo(
      location.pathname,
      i18n.language,
    ).title;
    const messages = {
      pt: [
        "👋 Eii, volta aqui!",
        "👀 Perdeu algo massa?",
        "⏳ Volta logo, tô curioso!",
        "🚀 Dá uma olhada nesse projeto novo!",
        "✨ Tem coisa daora aqui, confere!",
        "💡 Curtiu essa ideia?",
        "💼 Meu portifa tá maneiro, vê aí!",
        "📁 Quer ver meus trampos?",
        "📝 Bora trocar uma ideia sobre seu projeto?",
        "🤝 Topa uma conversa rápida?",
        "📞 Me chama pra trocar uma ideia?",
        "✉️ Manda um oi sobre seu projeto",
      ],
      en: [
        "👋 Heyy, come back!",
        "👀 Missed something cool?",
        "⏳ Come back, I'm curious!",
        "🚀 Check this new project!",
        "✨ There's some cool stuff here, peek!",
        "💡 You like this idea?",
        "💼 My portfolio's lit, take a look!",
        "📁 Wanna see my work?",
        "📝 Let's chat about your project?",
        "🤝 Up for a quick convo?",
        "📞 Hit me up to talk ideas?",
        "✉️ Drop a hi about your project",
      ],
    };

    let messageIndex = 0;
    let interval;
    const currentLang = i18n.language.startsWith("pt") ? "pt" : "en";

    const handleVisibilityChange = () => {
      if (document.hidden) {
        interval = setInterval(() => {
          document.title = messages[currentLang][messageIndex];
          messageIndex = (messageIndex + 1) % messages[currentLang].length;
        }, 1800);
      } else {
        clearInterval(interval);
        document.title = originalTitle;
        messageIndex = 0;
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearInterval(interval);
    };
  }, [i18n.language, location.pathname]);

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
      <Seo pathname={location.pathname} language={i18n.language} />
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
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <WhatsAppFloat open={whatsappOpen} onOpenChange={setWhatsappOpen} />
      <CookieConsent whatsappOpen={whatsappOpen} />
    </>
  );
};

export default App;
