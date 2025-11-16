import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import useTypewriter from "../hooks/useTypewriter";

const AboutSection = () => {
  const { t } = useTranslation();

  const texts = [
    t("typewriter-text-1"),
    t("typewriter-text-2"),
    t("typewriter-text-3"),
  ];

  const displayText = useTypewriter(texts, 100, 50, 1000);

  return (
    <section className="about" id="about">
      <div className="about-img" data-aos="zoom-in" data-aos-duration="1000">
        <img
          src={new URL("../../img/profile.png", import.meta.url).href}
          alt="About me"
          className="imagem floating-image"
          loading="lazy"
        />
      </div>
      <div
        className="about-content"
        data-aos="fade-left"
        data-aos-duration="1000"
        data-aos-delay="200"
      >
        <h3 data-translate="about-me" data-aos="fade-down" data-aos-delay="400">
          {t("about-me")}
        </h3>
        <div id="typing-effect" data-aos="fade-up" data-aos-delay="600">
          {displayText}
        </div>
        <p
          data-translate="texto-paragrafo-contact-section"
          data-aos="fade-up"
          data-aos-delay="800"
        >
          {t("texto-paragrafo-contact-section")}
        </p>
        <Link
          to="/about-me"
          className="btn"
          data-translate="read-more-btn"
          data-aos="flip-up"
          data-aos-delay="1000"
        >
          {t("read-more-btn")}
        </Link>
      </div>
    </section>
  );
};

export default AboutSection;
