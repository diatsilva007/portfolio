import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import EncryptButton from "./EncryptButton";

const HomeSection = () => {
  const [isCvMenuOpen, setIsCvMenuOpen] = useState(false);
  const cvMenuRef = useRef(null);

  useEffect(() => {
    // Inicializar particles.js se o script estiver carregado
    let destroyed = false;

    const initParticles = () => {
      // remove canvases existentes (evita duplicação no StrictMode)
      const container = document.getElementById("particles-js");
      if (container) container.innerHTML = "";

      window.particlesJS("particles-js", {
        particles: {
          number: { value: 55, density: { enable: true, value_area: 800 } },
          color: { value: "#ffffff" },
          shape: { type: "circle" },
          opacity: {
            value: 0.5,
            random: true,
            anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false },
          },
          size: { value: 3, random: true },
          line_linked: {
            enable: true,
            distance: 150,
            color: "#ffffff",
            opacity: 0.4,
            width: 1,
          },
          move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: true,
            out_mode: "out",
          },
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onhover: { enable: true, mode: "repulse" },
            onclick: { enable: true, mode: "push" },
          },
        },
        retina_detect: true,
      });
    };

    if (window.particlesJS) {
      initParticles();
    } else {
      const interval = setInterval(() => {
        if (window.particlesJS && !destroyed) {
          clearInterval(interval);
          initParticles();
        }
      }, 100);
      return () => clearInterval(interval);
    }

    return () => {
      destroyed = true;
      const container = document.getElementById("particles-js");
      if (container) container.innerHTML = "";
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cvMenuRef.current && !cvMenuRef.current.contains(event.target)) {
        setIsCvMenuOpen(false);
      }
    };

    document.addEventListener("pointerup", handleClickOutside);
    return () => document.removeEventListener("pointerup", handleClickOutside);
  }, []);

  const { t } = useTranslation();

  // Variantes de animação para ícones sociais
  const socialIconVariants = {
    hover: {
      scale: 1.2,
      rotate: 360,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
    tap: {
      scale: 0.9,
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0 0 25px rgba(0, 238, 255, 0.6)",
      transition: { duration: 0.3 },
    },
    tap: {
      scale: 0.95,
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="home" id="home">
      <div id="particles-js"></div>
      <div className="home-content" data-aos="fade-up" data-aos-duration="1000">
        <h3
          data-translate="name-introduction"
          data-aos="fade-right"
          data-aos-delay="200"
        >
          {t("name-intro-part1")} <i className="fas fa-hand-paper wave"></i>{" "}
          {t("name-intro-part2")}
        </h3>
        <h1 id="introduction-name" data-aos="fade-right" data-aos-delay="400">
          Diogo Ataide Silva
        </h1>
        <h1
          className="glitch"
          data-text="Developer"
          data-translate="glitch-software-engineer"
          data-aos="fade-right"
          data-aos-delay="600"
        >
          {t("glitch-software-engineer")}
        </h1>
        <p className="home-location">{t("home-location")}</p>
        <div className="social-media" data-aos="fade-up" data-aos-delay="800">
          <motion.a
            href="https://www.github.com/diatsilva007"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link github"
            aria-label="GitHub"
            variants={socialIconVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <i className="fab fa-github"></i>
          </motion.a>
          <motion.a
            href="https://www.facebook.com/diogoatsilva"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link facebook"
            aria-label="Facebook"
            variants={socialIconVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <i className="fab fa-facebook-f"></i>
          </motion.a>
          <motion.a
            href="https://www.instagram.com/diogooataidee/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link instagram"
            aria-label="Instagram"
            variants={socialIconVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <i className="fab fa-instagram"></i>
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/diatsilva"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link linkedin"
            aria-label="LinkedIn"
            variants={socialIconVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <i className="fab fa-linkedin-in"></i>
          </motion.a>
          <motion.a
            href="https://x.com/diatsilva"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link xtwitter"
            aria-label="X"
            variants={socialIconVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <i className="fab fa-x-twitter"></i>
          </motion.a>
        </div>
        <div className="btn-cv" ref={cvMenuRef}>
          <div className="cv-menu">
            <EncryptButton
              text={t("CV-button")}
              onClick={() => setIsCvMenuOpen((prev) => !prev)}
              className="cv-menu-trigger"
              trailingIconClass={`bx ${isCvMenuOpen ? "bx-chevron-up" : "bx-chevron-down"}`}
            />
            {isCvMenuOpen ? (
              <div
                className="cv-menu-dropdown"
                role="menu"
                aria-label="CV options"
              >
                <a
                  href="/resume/Currículo - Diogo.pdf"
                  download="Currículo - Diogo.pdf"
                  className="cv-menu-option"
                  role="menuitem"
                  onClick={() => setTimeout(() => setIsCvMenuOpen(false), 300)}
                >
                  {t("CV-button-pt")}
                </a>
                <a
                  href="/resume/Resume - Diogo.pdf"
                  download="Resume - Diogo.pdf"
                  className="cv-menu-option"
                  role="menuitem"
                  onClick={() => setTimeout(() => setIsCvMenuOpen(false), 300)}
                >
                  {t("CV-button-en")}
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <motion.div
        className="home-img"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <motion.img
          src={new URL("../../img/profile.png", import.meta.url).href}
          alt="Profile picture"
          className="imagem floating-image"
          loading="lazy"
          whileHover={{ scale: 1.05, rotate: 5 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </section>
  );
};

export default HomeSection;
