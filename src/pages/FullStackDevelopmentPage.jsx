import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import "../../css/my_services_full_stack_development.css";

const FullStackDevelopmentPage = () => {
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
        <h2 id="title" data-translate="Full-Stack-Development">
          <span>{t("Full-Stack-Development")}</span>
        </h2>
        <p className="intro" data-translate="main-section-paragrafo1">
          {t("main-section-paragrafo1")}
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

            <li data-translate="hidden-content-list-item1">
              {t("hidden-content-list-item1")}
            </li>
            <li data-translate="hidden-content-list-item2">
              {t("hidden-content-list-item2")}
            </li>
            <li data-translate="hidden-content-list-item3">
              {t("hidden-content-list-item3")}
            </li>
            <li data-translate="hidden-content-list-item4">
              {t("hidden-content-list-item4")}
            </li>
            <li data-translate="hidden-content-list-item5">
              {t("hidden-content-list-item5")}
            </li>

            <h3 id="title-h3" data-translate="main-technologies">
              <span>{t("main-technologies")}</span>
            </h3>

            <li data-translate="main-technologies-list-items1">
              {t("main-technologies-list-items1")}
            </li>
            <li data-translate="main-technologies-list-items2">
              {t("main-technologies-list-items2")}
            </li>
            <li data-translate="main-technologies-list-items3">
              {t("main-technologies-list-items3")}
            </li>
            <li data-translate="main-technologies-list-items4">
              {t("main-technologies-list-items4")}
            </li>
            <li data-translate="main-technologies-list-items5">
              {t("main-technologies-list-items5")}
            </li>

            <h3 id="title-h3" data-translate="my-work-process">
              <span>{t("my-work-process")}</span>
            </h3>

            <li data-translate="my-work-process-list-items1">
              {t("my-work-process-list-items1")}
            </li>
            <li data-translate="my-work-process-list-items2">
              {t("my-work-process-list-items2")}
            </li>
            <li data-translate="my-work-process-list-items3">
              {t("my-work-process-list-items3")}
            </li>
            <li data-translate="my-work-process-list-items4">
              {t("my-work-process-list-items4")}
            </li>

            <h3 id="title-h3" data-translate="why-choose-me">
              <span>{t("why-choose-me")}</span>
            </h3>

            <li data-translate="why-choose-me-list-items1">
              {t("why-choose-me-list-items1")}
            </li>
            <li data-translate="why-choose-me-list-items2">
              {t("why-choose-me-list-items2")}
            </li>
            <li data-translate="why-choose-me-list-items3">
              {t("why-choose-me-list-items3")}
            </li>
            <li data-translate="why-choose-me-list-items4">
              {t("why-choose-me-list-items4")}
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

export default FullStackDevelopmentPage;
