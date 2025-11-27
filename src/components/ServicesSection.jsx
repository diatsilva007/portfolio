import React, { useState } from "react";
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

  // Estado do accordion múltiplo: array de booleanos
  const [openIndexes, setOpenIndexes] = useState([false, false, false]);

  const services = [
    {
      icon: "bx bx-code-alt",
      title: t("Web-Development"),
      desc: t("texto-paragrafo1"),
      link: "/services/web-development",
      delay: 100,
    },
    {
      icon: "bx bx-code-curly",
      title: t("Full-Stack-Development"),
      desc: t("texto-paragrafo2"),
      link: "/services/full-stack",
      delay: 300,
    },
    {
      icon: "bx bx-mobile-alt",
      title: t("Mobile-Development"),
      desc: t("texto-paragrafo3"),
      link: "/services/mobile",
      delay: 500,
    },
  ];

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
        {services.map((service, idx) => (
          <motion.div
            className={`services-box${openIndexes[idx] ? " open" : ""}`}
            variants={cardVariants}
            whileHover="hover"
            data-aos="flip-left"
            data-aos-duration="800"
            data-aos-delay={service.delay}
            key={service.title}
          >
            <motion.i
              className={service.icon}
              variants={iconVariants}
            ></motion.i>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <h3 data-translate={service.title} style={{ margin: 0 }}>
                {service.title}
              </h3>
              <button
                className="accordion-toggle"
                aria-expanded={openIndexes[idx]}
                aria-label={openIndexes[idx] ? "Fechar" : "Expandir"}
                onClick={() => {
                  setOpenIndexes((prev) => {
                    const copy = [...prev];
                    copy[idx] = !copy[idx];
                    return copy;
                  });
                }}
                style={{
                  background: "none",
                  border: "none",
                  color: "inherit",
                  font: "inherit",
                  cursor: "pointer",
                  fontSize: "1.5em",
                  marginLeft: "0.5em",
                  outline: "none",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {openIndexes[idx] ? (
                  <span aria-hidden="true">&#8722;</span> // ícone de menos
                ) : (
                  <span aria-hidden="true">&#43;</span> // ícone de mais
                )}
              </button>
            </div>
            {openIndexes[idx] && (
              <>
                <p
                  data-translate={`texto-paragrafo${idx + 1}`}
                  className="texto-paragrafo"
                >
                  {service.desc}
                </p>
                <Link
                  to={service.link}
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
              </>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
