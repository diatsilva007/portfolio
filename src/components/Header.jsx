import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  // Menu items with icons
  const menuItems = [
    { id: "home", icon: "🏠", label: t("home") },
    { id: "services", icon: "💼", label: t("services") },
    { id: "portfolio", icon: "📁", label: t("portfolio") },
    { id: "about", icon: "👤", label: t("about") },
    { id: "contact", icon: "📧", label: t("contact") },
  ];

  // Detect scroll for backdrop blur effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Detect active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "services", "portfolio", "about", "contact"];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    setActiveSection(sectionId);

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
    <header className={scrolled ? "scrolled" : ""}>
      <button
        onClick={() => handleNavigation("home")}
        className="logo"
        data-translate="portfolio-title"
      >
        <i>{t("portfolio-title")}</i>
      </button>

      <nav className="nav" role="navigation" aria-label="Navegação principal">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavigation(item.id)}
            className={`nav-item ${activeSection === item.id ? "active" : ""}`}
            data-translate={item.id}
            aria-label={`Ir para seção ${item.label}`}
            aria-current={activeSection === item.id ? "page" : undefined}
          >
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
        <div
          className="language-switcher-container"
          role="group"
          aria-label="Seletor de idioma"
        >
          <div className="language-toggle">
            <button
              type="button"
              className={`language-switcher ${
                i18n.language === "pt" || i18n.language === "pt-BR"
                  ? "active-lang"
                  : ""
              }`}
              onClick={() => changeLanguage("pt")}
              aria-label="Mudar para Português"
              aria-pressed={i18n.language === "pt" || i18n.language === "pt-BR"}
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
              aria-pressed={i18n.language === "en"}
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
        </div>
      </nav>

      <button
        className={`menu-hamburguer ${menuOpen ? "change" : ""}`}
        onClick={toggleMenu}
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuOpen}
        aria-controls="nav-responsive"
      >
        <div className="bar1" aria-hidden="true"></div>
        <div className="bar2" aria-hidden="true"></div>
        <div className="bar3" aria-hidden="true"></div>
      </button>

      <nav
        id="nav-responsive"
        className={`nav-responsive ${menuOpen ? "active" : ""}`}
        role="navigation"
        aria-label="Menu mobile"
        aria-hidden={!menuOpen}
      >
        <div
          className="language-switcher-container"
          role="group"
          aria-label="Seletor de idioma"
        >
          <div className="language-toggle">
            <button
              type="button"
              className={`language-switcher ${
                i18n.language === "pt" || i18n.language === "pt-BR"
                  ? "active-lang"
                  : ""
              }`}
              onClick={() => changeLanguage("pt")}
              aria-label="Mudar para Português"
              aria-pressed={i18n.language === "pt" || i18n.language === "pt-BR"}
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
              aria-pressed={i18n.language === "en"}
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
        </div>
        <div className="nav-responsive-items">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              data-translate={item.id}
              aria-label={`Ir para seção ${item.label}`}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              <span className="nav-icon" aria-hidden="true">
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Header;
