import React, { useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import LoadButton from "./LoadButton";

const ContactSection = () => {
  const formRef = useRef(null);
  const { t } = useTranslation();

  // Reseta o formulário quando o componente é montado (volta para a página)
  useEffect(() => {
    if (formRef.current) {
      formRef.current.reset();
    }
  }, []);

  const handleSubmit = (e) => {
    // Não previne o comportamento padrão - deixa o Formspree processar
    // O formulário será enviado normalmente para o Formspree
  };

  return (
    <section className="contact" id="contact">
      <h2
        data-translate="contact-me"
        data-aos="fade-down"
        data-aos-duration="800"
      >
        {t("contact-me")}
      </h2>
      <form
        id="contactForm"
        ref={formRef}
        action="https://formspree.io/f/mzzzqwpb"
        method="POST"
        data-redirect="https://www.diogoataide.dev/"
        onSubmit={handleSubmit}
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="200"
      >
        <div className="input-group" data-aos="fade-right" data-aos-delay="300">
          <div className="input-box">
            <input
              type="text"
              id="name"
              name="name"
              placeholder={t("form-placeholder-name")}
              required
              data-translate="form-placeholder-name"
            />
            <span className="validation-icon"></span>
          </div>
          <span
            className="form-message error-message"
            id="nameErrorMessage"
          ></span>
        </div>

        <div className="input-group" data-aos="fade-right" data-aos-delay="400">
          <div className="input-box">
            <input
              type="email"
              id="email"
              name="email"
              placeholder={t("form-placeholder-email")}
              required
              data-translate="form-placeholder-email"
            />
            <span className="validation-icon"></span>
          </div>
          <span
            className="form-message error-message"
            id="emailErrorMessage"
          ></span>
        </div>

        <div className="input-group" data-aos="fade-right" data-aos-delay="500">
          <div className="input-box">
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder={t("form-placeholder-phone")}
              pattern="\+?(55|1|[1-9]{1,3})[-. (]*\d{1,4}[-. )]*\d{3,4}[-. ]?\d{4}"
              data-translate="form-placeholder-phone"
              required
            />
            <span className="validation-icon"></span>
          </div>
          <span
            className="form-message error-message"
            id="phoneErrorMessage"
          ></span>
        </div>

        <div className="input-group" data-aos="fade-right" data-aos-delay="600">
          <div className="input-box">
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder={t("form-placeholder-subject")}
              required
              data-translate="form-placeholder-subject"
            />
            <span className="validation-icon"></span>
          </div>
          <span
            className="form-message error-message"
            id="subjectErrorMessage"
          ></span>
        </div>

        <div className="input-group" data-aos="fade-up" data-aos-delay="700">
          <div className="input-box">
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder={t("form-placeholder-message")}
              required
              data-translate="form-placeholder-message"
            ></textarea>
            <span className="validation-icon"></span>
          </div>
          <span
            className="form-message error-message"
            id="messageErrorMessage"
          ></span>
        </div>

        <div className="input-group honeypot-field" style={{ display: "none" }}>
          <input
            type="text"
            id="honeypot"
            name="honeypot"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div
          id="form-submission-status"
          className="form-submission-status-message"
        ></div>

        <LoadButton
          type="submit"
          data-translate="send"
          data-aos="zoom-in"
          data-aos-delay="800"
        >
          {t("send")}
        </LoadButton>
      </form>
    </section>
  );
};

export default ContactSection;
