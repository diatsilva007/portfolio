import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ServicesSection = () => {
  const { t } = useTranslation();

  // Animação em cascata para os cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    hover: {
      y: -10,
      scale: 1.03,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const iconVariants = {
    hover: {
      rotate: [0, -10, 10, -10, 0],
      scale: 1.2,
      transition: { duration: 0.5 },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.1,
      boxShadow: "0 0 20px rgba(0, 238, 255, 0.5)",
      transition: { duration: 0.3 },
    },
    tap: {
      scale: 0.95,
    },
  };

  return (
    <section className="services" id="services">
      <h2
        data-translate="My-services"
        data-aos="fade-down"
        data-aos-duration="800"
      >
        {t("My-services")}
      </h2>
      <div className="services-container">
        <motion.div
          className="services-box"
          variants={cardVariants}
          whileHover="hover"
          data-aos="flip-left"
          data-aos-duration="800"
          data-aos-delay="100"
        >
          <motion.i
            className="bx bx-code-alt"
            variants={iconVariants}
          ></motion.i>
          <h3 data-translate="Web-Development">{t("Web-Development")}</h3>
          <p data-translate="texto-paragrafo1" className="texto-paragrafo">
            {t("texto-paragrafo1")}
          </p>
          <Link
            to="/services/web-development"
            className="btn"
            data-translate="read-more-btn"
          >
            <motion.span
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              {t("read-more-btn")}
            </motion.span>
          </Link>
        </motion.div>
        <motion.div
          className="services-box"
          variants={cardVariants}
          whileHover="hover"
          data-aos="flip-left"
          data-aos-duration="800"
          data-aos-delay="300"
        >
          <motion.i
            className="bx bx-code-curly"
            variants={iconVariants}
          ></motion.i>
          <h3 data-translate="Full-Stack-Development">
            {t("Full-Stack-Development")}
          </h3>
          <p data-translate="texto-paragrafo2" className="texto-paragrafo">
            {t("texto-paragrafo2")}
          </p>
          <Link
            to="/services/full-stack"
            className="btn"
            data-translate="read-more-btn"
          >
            <motion.span
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              {t("read-more-btn")}
            </motion.span>
          </Link>
        </motion.div>
        <motion.div
          className="services-box"
          variants={cardVariants}
          whileHover="hover"
          data-aos="flip-left"
          data-aos-duration="800"
          data-aos-delay="500"
        >
          <motion.i
            className="bx bx-mobile-alt"
            variants={iconVariants}
          ></motion.i>
          <h3 data-translate="Mobile-Development">{t("Mobile-Development")}</h3>
          <p data-translate="texto-paragrafo3" className="texto-paragrafo">
            {t("texto-paragrafo3")}
          </p>
          <Link
            to="/services/mobile"
            className="btn"
            data-translate="read-more-btn"
          >
            <motion.span
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              {t("read-more-btn")}
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
