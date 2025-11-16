import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import "../../css/my_services_web_development.css";

const WebDevelopmentPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  const handleNavigateToSection = (sectionId) => {
    navigate("/");
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);
  };

  return (
    <section className="main-section">
      <div className="content">
        <h2 id="title" data-translate="Web-Development">
          <span>{t("Web-Development")}</span>
        </h2>
        <p className="intro" data-translate="texto-paragrafo-web-development">
          {t("texto-paragrafo-web-development")}
        </p>
        <button
          className="btn"
          id="leiaMaisBtn"
          data-translate="read-more-btn"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Ler menos" : t("read-more-btn")}
        </button>
        <br />

        {expanded && (
          <div id="leiaMais" className="hidden-content">
            <h3 id="title-h3" data-translate="what-do-i-do">
              <span>{t("what-do-i-do")}</span>
            </h3>

            <li data-translate="what-do-i-do-paragrafo1">
              {t("what-do-i-do-paragrafo1")}
            </li>
            <li data-translate="what-do-i-do-paragrafo2">
              {t("what-do-i-do-paragrafo2")}
            </li>
            <li data-translate="what-do-i-do-paragrafo3">
              {t("what-do-i-do-paragrafo3")}
            </li>
            <li data-translate="what-do-i-do-paragrafo4">
              {t("what-do-i-do-paragrafo4")}
            </li>
            <li data-translate="what-do-i-do-paragrafo5">
              {t("what-do-i-do-paragrafo5")}
            </li>
            <li data-translate="what-do-i-do-paragrafo6">
              {t("what-do-i-do-paragrafo6")}
            </li>
            <li data-translate="what-do-i-do-paragrafo7">
              {t("what-do-i-do-paragrafo7")}
            </li>
            <li data-translate="what-do-i-do-paragrafo8">
              {t("what-do-i-do-paragrafo8")}
            </li>

            <h3 id="title-h3" data-translate="main-technologies">
              <span>{t("main-technologies")}</span>
            </h3>

            <li data-translate="main-technologies-paragrafo1">
              {t("main-technologies-paragrafo1")}
            </li>
            <li data-translate="main-technologies-paragrafo2">
              {t("main-technologies-paragrafo2")}
            </li>
            <li data-translate="main-technologies-paragrafo3">
              {t("main-technologies-paragrafo3")}
            </li>
            <li data-translate="main-technologies-paragrafo4">
              {t("main-technologies-paragrafo4")}
            </li>
            <li data-translate="main-technologies-paragrafo5">
              {t("main-technologies-paragrafo5")}
            </li>

            <h3 id="title-h3" data-translate="my-work-process">
              <span>{t("my-work-process")}</span>
            </h3>

            <li data-translate="my-work-process-paragrafo1">
              {t("my-work-process-paragrafo1")}
            </li>
            <li data-translate="my-work-process-paragrafo2">
              {t("my-work-process-paragrafo2")}
            </li>
            <li data-translate="my-work-process-paragrafo3">
              {t("my-work-process-paragrafo3")}
            </li>
            <li data-translate="my-work-process-paragrafo4">
              {t("my-work-process-paragrafo4")}
            </li>

            <h3 id="title-h3" data-translate="why-choose-me">
              <span>{t("why-choose-me")}</span>
            </h3>

            <li data-translate="why-choose-me-paragrafo1">
              {t("why-choose-me-paragrafo1")}
            </li>
            <li data-translate="why-choose-me-paragrafo2">
              {t("why-choose-me-paragrafo2")}
            </li>
            <li data-translate="why-choose-me-paragrafo3">
              {t("why-choose-me-paragrafo3")}
            </li>
            <li data-translate="why-choose-me-paragrafo4">
              {t("why-choose-me-paragrafo4")}
            </li>
            <li data-translate="why-choose-me-paragrafo5">
              {t("why-choose-me-paragrafo5")}
            </li>
            <li data-translate="why-choose-me-paragrafo6">
              {t("why-choose-me-paragrafo6")}
            </li>

            <div className="navigation-buttons">
              <button
                onClick={() => handleNavigateToSection("home")}
                className="btn"
              >
                {t("home")}
              </button>
              <button
                onClick={() => handleNavigateToSection("services")}
                className="btn"
              >
                {t("services")}
              </button>
              <button
                onClick={() => handleNavigateToSection("portfolio")}
                className="btn"
              >
                {t("portfolio")}
              </button>
              <button
                onClick={() => handleNavigateToSection("about")}
                className="btn"
              >
                {t("about")}
              </button>
              <button
                onClick={() => handleNavigateToSection("contact")}
                className="btn"
              >
                {t("contact")}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default WebDevelopmentPage;
