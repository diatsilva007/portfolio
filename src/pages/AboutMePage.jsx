import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import "../../css/about_me.css";

const AboutMePage = () => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="main-section">
      <div className="content">
        <h2 id="title" data-translate="software-engineer">
          <span>{t("software-engineer")}</span>
        </h2>
        <p className="intro" data-translate="intro-software-engineer">
          {t("intro-software-engineer")}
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

            <h3 id="title-h3" data-translate="software-development">
              {t("software-development")}
            </h3>

            <li data-translate="software-development-list-items1">
              {t("software-development-list-items1")}
            </li>
            <li data-translate="software-development-list-items2">
              {t("software-development-list-items2")}
            </li>
            <li data-translate="software-development-list-items3">
              {t("software-development-list-items3")}
            </li>

            <h3 id="title-h3" data-translate="testing-and-quality-assurance">
              {t("testing-and-quality-assurance")}
            </h3>

            <li data-translate="testing-and-quality-assurance-list-items1">
              {t("testing-and-quality-assurance-list-items1")}
            </li>
            <li data-translate="testing-and-quality-assurance-list-items2">
              {t("testing-and-quality-assurance-list-items2")}
            </li>

            <h3
              id="title-h3"
              data-translate="maintenance-and-continous-improvement"
            >
              {t("maintenance-and-continous-improvement")}
            </h3>

            <li data-translate="maintenance-and-continous-improvement-list-items1">
              {t("maintenance-and-continous-improvement-list-items1")}
            </li>
            <li data-translate="maintenance-and-continous-improvement-list-items2">
              {t("maintenance-and-continous-improvement-list-items2")}
            </li>
            <li data-translate="maintenance-and-continous-improvement-list-items3">
              {t("maintenance-and-continous-improvement-list-items3")}
            </li>

            <h3 id="title-h3" data-translate="project-management">
              {t("project-management")}
            </h3>

            <li data-translate="project-management-list-items1">
              {t("project-management-list-items1")}
            </li>
            <li data-translate="project-management-list-items2">
              {t("project-management-list-items2")}
            </li>
            <li data-translate="project-management-list-items3">
              {t("project-management-list-items3")}
            </li>

            <h3 id="title-h3" data-translate="scalability-and-performance">
              {t("scalability-and-performance")}
            </h3>

            <li data-translate="scalability-and-performance-list-items1">
              {t("scalability-and-performance-list-items1")}
            </li>
            <li data-translate="scalability-and-performance-list-items2">
              {t("scalability-and-performance-list-items2")}
            </li>

            <h3 id="title-h3" data-translate="software-security">
              {t("software-security")}
            </h3>

            <li data-translate="software-security-list-items">
              {t("software-security-list-items")}
            </li>

            <h3 id="title-h3" data-translate="systems-integration">
              {t("systems-integration")}
            </h3>

            <li data-translate="systems-integration-list-items">
              {t("systems-integration-list-items")}
            </li>

            <h3 id="title-h3" data-translate="main-technologies">
              <span>{t("main-technologies")}</span>
            </h3>

            <li data-translate="about-me-main-technologies-list-items1">
              {t("about-me-main-technologies-list-items1")}
            </li>
            <li data-translate="about-me-main-technologies-list-items2">
              {t("about-me-main-technologies-list-items2")}
            </li>
            <li data-translate="about-me-main-technologies-list-items3">
              {t("about-me-main-technologies-list-items3")}
            </li>
            <li data-translate="about-me-main-technologies-list-items4">
              {t("about-me-main-technologies-list-items4")}
            </li>
            <li data-translate="about-me-main-technologies-list-items5">
              {t("about-me-main-technologies-list-items5")}
            </li>
            <li data-translate="about-me-main-technologies-list-items6">
              {t("about-me-main-technologies-list-items6")}
            </li>

            <h3 id="title-h3" data-translate="my-work-process">
              <span>{t("my-work-process")}</span>
            </h3>

            <li data-translate="about-me-my-work-process-list-items1">
              {t("about-me-my-work-process-list-items1")}
            </li>
            <li data-translate="about-me-my-work-process-list-items2">
              {t("about-me-my-work-process-list-items2")}
            </li>
            <li data-translate="about-me-my-work-process-list-items3">
              {t("about-me-my-work-process-list-items3")}
            </li>
            <li data-translate="about-me-my-work-process-list-items4">
              {t("about-me-my-work-process-list-items4")}
            </li>
            <li data-translate="about-me-my-work-process-list-items5">
              {t("about-me-my-work-process-list-items5")}
            </li>
            <li data-translate="about-me-my-work-process-list-items6">
              {t("about-me-my-work-process-list-items6")}
            </li>

            <h3 id="title-h3" data-translate="why-choose-me">
              <span>{t("why-choose-me")}</span>
            </h3>

            <p data-translate="about-me-why-choose-me-paragraph">
              {t("about-me-why-choose-me-paragraph")}
            </p>

            <Link to="/" className="btn">
              {t("home")}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutMePage;
