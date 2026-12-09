import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Autoplay,
  EffectCoverflow,
} from "swiper/modules";
import { motion, useMotionValue, useTransform } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

// Seção de Portfólio com animações 3D e Swiper.js
const PortfolioSection = () => {
  const { t } = useTranslation();
  const [activeCard, setActiveCard] = useState(null);

  const handleCardClick = (projectId) => {
    setActiveCard(activeCard === projectId ? null : projectId);
  };

  const projects = [
    {
      id: 14,
      title: t("project-14-title"),
      description: t("texto-paragrafo14"),
      image: "/img/sabore.png",
      tags: ["React", "Vite", "JavaScript", "HTML/CSS"],
      github: "https://github.com/diatsilva007/proceyed-delivery-challenge",
      demo: "https://sabore-brown.vercel.app/",
    },
    {
      id: 1,
      title: t("project-1-title"),
      description: t("texto-paragrafo-museu-nacional"),
      image: "/img/Monalisa.jpg",
      tags: ["HTML", "CSS"],
      github: "https://github.com/diatsilva007/Museu-Nacional",
      demo: "https://museu-nacional-lyart.vercel.app/",
    },
    {
      id: 2,
      title: t("project-2-title"),
      description: t("texto-paragrafo-chale-hotel"),
      image: "/img/Chalé-hotel.jpg",
      tags: ["HTML", "CSS"],
      github: "https://github.com/diatsilva007/chale-hotel",
      demo: "https://chale-hotel-rho.vercel.app/",
    },
    {
      id: 3,
      title: t("project-3-title"),
      description: t("texto-paragrafo-mario-bros-movie"),
      image: "/img/mario2.png",
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/diatsilva007/Site-MarioBros.movie",
      demo: "https://site-mario-bros-movie.vercel.app/",
    },
    {
      id: 4,
      title: t("project-4-title"),
      description: t("texto-paragrafo-nerdflix"),
      image: "/img/nerdflix.jpg",
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/diatsilva007/NerdFlix",
      demo: "https://nerd-flix-seven.vercel.app/",
    },
    {
      id: 5,
      title: t("project-5-title"),
      description: t("texto-paragrafo-boleto-bot"),
      image: "/img/boleto-bot.jpg",
      tags: ["JavaScript", "Node.js", "WhatsApp Web"],
      github: "https://github.com/diatsilva007/boleto-bot",
      demo: null,
    },
    {
      id: 6,
      title: t("project-6-title"),
      description: t("texto-paragrafo-conectadados"),
      image: "/img/conecta-dados3.jpg",
      tags: ["JavaScript", "Node.js", "React"],
      github: "https://github.com/diatsilva007/ConectaDados",
      demo: null,
    },
    {
      id: 7,
      title: t("project-7-title"),
      description: t("texto-paragrafo-machine-shop"),
      image: "/img/mecanic.jpeg",
      tags: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/diatsilva007/machine-shop",
      demo: "https://machine-shop.vercel.app/",
    },
    {
      id: 8,
      title: t("project-8-title"),
      description: t("texto-paragrafo-mega-dogao"),
      image: "/img/burguer.jpg",
      tags: ["JavaScript", "HTML", "Tailwind CSS"],
      github: "https://github.com/diatsilva007/mega-dogao",
      demo: "https://mega-dogao.vercel.app/",
    },
    {
      id: 9,
      title: t("project-9-title"),
      description: t("texto-paragrafo6"),
      image: "/img/barberdev;.png",
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/diatsilva007/Barber",
      demo: "https://projeto-barberdev-nine.vercel.app/",
    },
    {
      id: 10,
      title: t("project-10-title"),
      description: t("texto-paragrafo7"),
      image: "/img/dietaAI.png",
      tags: ["React Native", "Node.js", "MongoDB"],
      github: "https://github.com/diatsilva007/Dieta.AI_backend",
      demo: null,
    },
    {
      id: 11,
      title: t("project-11-title"),
      description: t("texto-paragrafo8"),
      image: "/img/finans.png",
      tags: ["HTML", "CSS", "Bootstrap"],
      github: "https://github.com/diatsilva007/finans",
      demo: "https://finans-sandy-nu.vercel.app/",
    },
    {
      id: 12,
      title: t("project-12-title"),
      description: t("texto-paragrafo9"),
      image: "/img/spotify2.jpg",
      tags: ["HTML", "CSS", "Bootstrap"],
      github: "https://github.com/diatsilva007/spotify",
      demo: "https://spotify-webpage-clone-azure.vercel.app/",
    },
    {
      id: 13,
      title: t("project-13-title"),
      description: t("texto-paragrafo13"),
      image: "/img/mosquito-dengue.png",
      tags: ["React", "React Router", "Leaflet", "Chart.js"],
      github: "https://github.com/diatsilva007/foco-zero",
      demo: "https://foco-zero.vercel.app/login",
    },
  ];

  // Variantes de animação 3D para os cards com efeito permanente
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 100,
      rotateX: -35,
      rotateY: -20,
      scale: 0.7,
      z: -100,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      rotateY: index % 2 === 0 ? -5 : 5,
      scale: 1,
      z: 0,
      transition: {
        duration: 1,
        delay: index * 0.12,
        ease: [0.25, 0.46, 0.45, 0.94],
        type: "spring",
        stiffness: 100,
        damping: 20,
      },
    }),
  };

  const imageVariants = {
    initial: {
      scale: 1.3,
      z: 0,
      filter: "brightness(0.8)",
    },
    visible: {
      scale: 1,
      z: 20,
      filter: "brightness(1)",
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.2,
      z: 80,
      rotateZ: 3,
      filter: "brightness(1.1) saturate(1.2)",
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const layerVariants = {
    initial: {
      opacity: 0,
      y: 40,
      z: 0,
    },
    visible: {
      opacity: 0,
      y: 30,
      z: 30,
      transition: { duration: 0.6 },
    },
    hover: {
      opacity: 1,
      y: 0,
      z: 100,
      backdropFilter: "blur(8px)",
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <section className="portfolio" id="portfolio">
      <h2
        data-translate="latest-projects"
        data-aos="fade-up"
        data-aos-duration="800"
      >
        {t("latest-projects")}
      </h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        spaceBetween={40}
        slidesPerView="auto"
        data-aos="zoom-in"
        data-aos-duration="1000"
        data-aos-delay="200"
        coverflowEffect={{
          rotate: 30,
          stretch: 0,
          depth: 200,
          modifier: 1.5,
          slideShadows: true,
        }}
        navigation
        pagination={{ clickable: true, dynamicBullets: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        breakpoints={{
          320: {
            slidesPerView: 1,
            coverflowEffect: {
              rotate: 20,
              depth: 150,
            },
          },
          640: {
            slidesPerView: 1.5,
            coverflowEffect: {
              rotate: 25,
              depth: 180,
            },
          },
          768: {
            slidesPerView: 2,
            coverflowEffect: {
              rotate: 30,
              depth: 200,
            },
          },
          1024: {
            slidesPerView: 2.5,
            coverflowEffect: {
              rotate: 35,
              depth: 250,
            },
          },
        }}
        className="portfolio-swiper"
        style={{
          padding: "50px 0",
        }}
      >
        {projects.map((project, index) => (
          <SwiperSlide
            key={project.id}
            style={{ width: "400px", height: "auto" }}
          >
            <motion.div
              className={`portfolio-box${
                project.id === 14 ? " portfolio-box-sabore" : ""
              } ${
                activeCard === project.id ? "active" : ""
              }`}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              onClick={() => handleCardClick(project.id)}
              style={{
                transformStyle: "preserve-3d",
                perspective: "2000px",
                cursor: "pointer",
              }}
              animate={{
                rotateY: [null, index % 2 === 0 ? -5 : 5],
                transition: {
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                },
              }}
              whileHover={{
                y: -30,
                scale: 1.12,
                rotateY: 0,
                rotateX: 0,
                z: 120,
                boxShadow:
                  "0 40px 80px rgba(0, 238, 255, 0.5), 0 0 60px rgba(0, 238, 255, 0.3), inset 0 0 20px rgba(0, 238, 255, 0.1)",
                transition: { duration: 0.5, ease: "easeOut" },
              }}
              onMouseMove={(e) => {
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateY = ((x - centerX) / centerX) * 25;
                const rotateX = ((y - centerY) / centerY) * -25;

                card.style.transform = `perspective(2000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(60px) scale(1.12)`;
                card.style.boxShadow = `0 40px 80px rgba(0, 238, 255, 0.5), ${
                  rotateY * 2
                }px ${rotateX * 2}px 40px rgba(0, 238, 255, 0.3)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow = "";
              }}
            >
              <motion.img
                src={(() => {
                  const p = project.image.startsWith("/")
                    ? project.image.slice(1)
                    : project.image;
                  return new URL(`../../${p}`, import.meta.url).href;
                })()}
                alt={project.title}
                className="portfolio-image"
                loading="lazy"
                variants={imageVariants}
                initial="initial"
                whileInView="visible"
                whileHover="hover"
                style={{
                  transformStyle: "preserve-3d",
                }}
              />
              <motion.div
                className="portfolio-layer"
                variants={layerVariants}
                initial="initial"
                whileInView="visible"
                whileHover="hover"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
                <div className="project-links">
                  <motion.a
                    href={project.github}
                    className="btn-project btn-github"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: 2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <i className="bx bxl-github"></i>{" "}
                    <span data-translate="github-btn-text">
                      {t("github-btn-text")}
                    </span>
                  </motion.a>
                  {project.demo && (
                    <motion.a
                      href={project.demo}
                      className="btn-project btn-deploy"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, rotate: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <i className="bx bx-link-external"></i>{" "}
                      <span data-translate="view-deploy-btn">
                        {t("view-deploy-btn")}
                      </span>
                    </motion.a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default PortfolioSection;
