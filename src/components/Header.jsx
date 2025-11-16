import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    try {
      localStorage.setItem("lang", lang);
      if (typeof document !== "undefined") {
        document.documentElement.lang = lang;
      }
    } catch {}
  };

  const handleNavigation = (sectionId) => {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 300);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header>
      <button
        onClick={() => handleNavigation("home")}
        className="logo"
        data-translate="portfolio-title"
      >
        <i>{t("portfolio-title")}</i>
      </button>

      <nav className={`nav `}>
        <button onClick={() => handleNavigation("home")} data-translate="home">
          {t("home")}
        </button>
        <button
          onClick={() => handleNavigation("services")}
          data-translate="services"
        >
          {t("services")}
        </button>
        <button
          onClick={() => handleNavigation("portfolio")}
          data-translate="portfolio"
        >
          {t("portfolio")}
        </button>
        <button
          onClick={() => handleNavigation("about")}
          data-translate="about"
        >
          {t("about")}
        </button>
        <button
          onClick={() => handleNavigation("contact")}
          data-translate="contact"
        >
          {t("contact")}
        </button>
        <div className="language-switcher-container">
          <button
            type="button"
            className={`language-switcher `}
            onClick={() => changeLanguage("pt")}
            aria-label="Mudar para Português"
            title="Português"
          >
            <img
              src="https://flagcdn.com/32x24/br.png"
              width="30"
              height="22"
              alt="Bandeira do Brasil"
            />
          </button>
          <button
            type="button"
            className={`language-switcher `}
            onClick={() => changeLanguage("en")}
            aria-label="Switch to English"
            title="English"
          >
            <img
              src="https://flagcdn.com/32x24/us.png"
              width="30"
              height="22"
              alt="USA Flag"
            />
          </button>
        </div>
      </nav>

      <div
        className={`menu-hamburguer ${menuOpen ? "change" : ""}`}
        onClick={toggleMenu}
        aria-label="Abrir menu"
      >
        <div className="bar1"></div>
        <div className="bar2"></div>
        <div className="bar3"></div>
      </div>

      <nav className={`nav-responsive ${menuOpen ? "active" : ""}`}>
        <div className="language-switcher-container">
          <button
            type="button"
            className={`language-switcher ${
              i18n.language === "pt" || i18n.language === "pt-BR"
                ? "active-lang"
                : ""
            }`}
            onClick={() => changeLanguage("pt")}
            aria-label="Mudar para Português"
            title="Português"
          >
            <img
              src="https://flagcdn.com/32x24/br.png"
              width="30"
              height="22"
              alt="Bandeira do Brasil"
            />
          </button>
          <button
            type="button"
            className={`language-switcher ${
              i18n.language === "en" ? "active-lang" : ""
            }`}
            onClick={() => changeLanguage("en")}
            aria-label="Switch to English"
            title="English"
          >
            <img
              src="https://flagcdn.com/32x24/us.png"
              width="30"
              height="22"
              alt="USA Flag"
            />
          </button>
        </div>
        <div className="nav-responsive-items">
          <button
            onClick={() => handleNavigation("home")}
            data-translate="home"
          >
            {t("home")}
          </button>
          <button
            onClick={() => handleNavigation("services")}
            data-translate="services"
          >
            {t("services")}
          </button>
          <button
            onClick={() => handleNavigation("portfolio")}
            data-translate="portfolio"
          >
            {t("portfolio")}
          </button>
          <button
            onClick={() => handleNavigation("about")}
            data-translate="about"
          >
            {t("about")}
          </button>
          <button
            onClick={() => handleNavigation("contact")}
            data-translate="contact"
          >
            {t("contact")}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
