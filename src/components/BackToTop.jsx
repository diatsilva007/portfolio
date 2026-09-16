import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const BackToTop = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  const scrollToTop = () => {
    // Se estiver em uma página de rota diferente (/about-me, /services/web-development, etc)
    if (location.pathname !== "/") {
      // Navega para home
      navigate("/");
      // Aguarda navegação e rola para #home
      setTimeout(() => {
        const homeSection = document.getElementById("home");
        if (homeSection) {
          homeSection.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 100);
    } else {
      // Se já estiver na home, rola para #home
      const homeSection = document.getElementById("home");
      if (homeSection) {
        homeSection.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <div
      className="back-to-top"
      onClick={scrollToTop}
      title={t("back-to-top")}
      aria-label={t("back-to-top")}
    >
      <i className="bx bx-up-arrow-alt" aria-hidden="true"></i>
      <span className="sr-only">{t("back-to-top")}</span>
    </div>
  );
};

export default BackToTop;
