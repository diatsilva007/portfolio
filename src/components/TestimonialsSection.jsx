import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const TestimonialCard = ({ testimonial, index }) => {
  return (
    <motion.div
      className="testimonial-box"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{
        scale: 1.05,
        boxShadow: "0 10px 40px rgba(0, 212, 255, 0.3)",
        transition: { duration: 0.3 },
      }}
    >
      <div className="testimonial-header">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="testimonial-avatar"
          onError={(e) => {
            e.target.src = new URL(
              "../../img/profile.png",
              import.meta.url
            ).href;
          }}
        />
        <div className="testimonial-info">
          <h4>{testimonial.name}</h4>
          <p className="testimonial-role">{testimonial.role}</p>
        </div>
      </div>
      <div className="testimonial-rating">
        {[...Array(testimonial.rating)].map((_, i) => (
          <motion.i
            key={i}
            className="fas fa-star"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
            viewport={{ once: true }}
          />
        ))}
      </div>
      <p className="testimonial-text">"{testimonial.text}"</p>
    </motion.div>
  );
};

const TestimonialsSection = () => {
  const { t } = useTranslation();
  const containerRef = useRef(null);

  // Definir testimonials com traduções
  const testimonials = [
    {
      id: 1,
      name: t("testimonial-1-name"),
      role: t("testimonial-1-role"),
      text: t("testimonial-1-text"),
      avatar: "https://i.pravatar.cc/150?img=12",
      rating: 5,
    },
    {
      id: 2,
      name: t("testimonial-2-name"),
      role: t("testimonial-2-role"),
      text: t("testimonial-2-text"),
      avatar: "https://i.pravatar.cc/150?img=47",
      rating: 5,
    },
    {
      id: 3,
      name: t("testimonial-3-name"),
      role: t("testimonial-3-role"),
      text: t("testimonial-3-text"),
      avatar: "https://i.pravatar.cc/150?img=33",
      rating: 5,
    },
    {
      id: 4,
      name: t("testimonial-4-name"),
      role: t("testimonial-4-role"),
      text: t("testimonial-4-text"),
      avatar: "https://i.pravatar.cc/150?img=32",
      rating: 5,
    },
    {
      id: 5,
      name: t("testimonial-5-name"),
      role: t("testimonial-5-role"),
      text: t("testimonial-5-text"),
      avatar: "https://i.pravatar.cc/150?img=15",
      rating: 5,
    },
    {
      id: 6,
      name: t("testimonial-6-name"),
      role: t("testimonial-6-role"),
      text: t("testimonial-6-text"),
      avatar: "https://i.pravatar.cc/150?img=45",
      rating: 5,
    },
    {
      id: 7,
      name: t("testimonial-7-name"),
      role: t("testimonial-7-role"),
      text: t("testimonial-7-text"),
      avatar: "https://i.pravatar.cc/150?img=68",
      rating: 5,
    },
    {
      id: 8,
      name: t("testimonial-8-name"),
      role: t("testimonial-8-role"),
      text: t("testimonial-8-text"),
      avatar: "https://i.pravatar.cc/150?img=29",
      rating: 5,
    },
    {
      id: 9,
      name: t("testimonial-9-name"),
      role: t("testimonial-9-role"),
      text: t("testimonial-9-text"),
      avatar: "https://i.pravatar.cc/150?img=59",
      rating: 5,
    },
    {
      id: 10,
      name: t("testimonial-10-name"),
      role: t("testimonial-10-role"),
      text: t("testimonial-10-text"),
      avatar: "https://i.pravatar.cc/150?img=20",
      rating: 5,
    },
    {
      id: 11,
      name: t("testimonial-11-name"),
      role: t("testimonial-11-role"),
      text: t("testimonial-11-text"),
      avatar: "https://i.pravatar.cc/150?img=52",
      rating: 5,
    },
    {
      id: 12,
      name: t("testimonial-12-name"),
      role: t("testimonial-12-role"),
      text: t("testimonial-12-text"),
      avatar: "https://i.pravatar.cc/150?img=38",
      rating: 5,
    },
    {
      id: 13,
      name: t("testimonial-13-name"),
      role: t("testimonial-13-role"),
      text: t("testimonial-13-text"),
      avatar: "https://i.pravatar.cc/150?img=41",
      rating: 5,
    },
    {
      id: 14,
      name: t("testimonial-14-name"),
      role: t("testimonial-14-role"),
      text: t("testimonial-14-text"),
      avatar: "https://i.pravatar.cc/150?img=53",
      rating: 5,
    },
    {
      id: 15,
      name: t("testimonial-15-name"),
      role: t("testimonial-15-role"),
      text: t("testimonial-15-text"),
      avatar: "https://i.pravatar.cc/150?img=24",
      rating: 5,
    },
    {
      id: 16,
      name: t("testimonial-16-name"),
      role: t("testimonial-16-role"),
      text: t("testimonial-16-text"),
      avatar: "https://i.pravatar.cc/150?img=60",
      rating: 5,
    },
    {
      id: 17,
      name: t("testimonial-17-name"),
      role: t("testimonial-17-role"),
      text: t("testimonial-17-text"),
      avatar: "https://i.pravatar.cc/150?img=27",
      rating: 5,
    },
  ];

  // Duplicar testimonials para criar loop infinito
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  // Calcular altura aproximada: altura do card (280px) + gap (30px)
  const cardHeight = 310;
  const totalHeight = testimonials.length * cardHeight;

  return (
    <section className="testimonials" id="testimonials">
      <h2 data-aos="fade-up" data-aos-duration="800">
        {t("testimonials-title")}
      </h2>

      <div
        className="testimonial-ticker-container"
        ref={containerRef}
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="200"
      >
        <motion.div
          className="testimonial-ticker"
          animate={{
            y: [0, -totalHeight],
          }}
          transition={{
            y: {
              repeat: Infinity,
              repeatType: "loop",
              duration: testimonials.length * 5,
              ease: "linear",
            },
          }}
        >
          {duplicatedTestimonials.map((testimonial, index) => (
            <TestimonialCard
              key={`${testimonial.id}-${index}`}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
