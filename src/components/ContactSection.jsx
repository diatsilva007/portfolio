import React, { useRef, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import LoadButton from "./LoadButton";
import "./ContactSection.css";

const ContactSection = () => {
  const formRef = useRef(null);
  const { t } = useTranslation();
  const [formStatus, setFormStatus] = useState(null); // 'success', 'error', null
  const [phone, setPhone] = useState("");
  const [validationErrors, setValidationErrors] = useState({});
  const [touchedFields, setTouchedFields] = useState({});

  // Reseta o formulário quando o componente é montado (volta para a página)
  useEffect(() => {
    if (formRef.current) {
      formRef.current.reset();
      setFormStatus(null);
      setValidationErrors({});
      setTouchedFields({});
      setPhone("");
    }
  }, []);

  const validateField = (name, value) => {
    const errors = {};

    switch (name) {
      case "name":
        if (!value.trim()) {
          errors.name = "Nome é obrigatório";
        } else if (value.trim().length < 3) {
          errors.name = "Nome deve ter pelo menos 3 caracteres";
        }
        break;

      case "email":
        if (!value.trim()) {
          errors.email = "Email é obrigatório";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          errors.email = "Email inválido";
        }
        break;

      case "phone":
        if (!value.trim()) {
          errors.phone = "Telefone é obrigatório";
        } else {
          // Remove todos os caracteres não numéricos para validação
          const digitsOnly = value.replace(/\D/g, "");

          // Aceita formatos internacionais: mínimo 7 dígitos
          if (digitsOnly.length < 7) {
            errors.phone = "Telefone inválido";
          }
        }
        break;

      case "subject":
        if (!value.trim()) {
          errors.subject = "Assunto é obrigatório";
        } else if (value.trim().length < 5) {
          errors.subject = "Assunto deve ter pelo menos 5 caracteres";
        }
        break;

      case "message":
        if (!value.trim()) {
          errors.message = "Mensagem é obrigatória";
        } else if (value.trim().length < 10) {
          errors.message = "Mensagem deve ter pelo menos 10 caracteres";
        }
        break;

      default:
        break;
    }

    return errors;
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    const errors = validateField(name, value);

    setValidationErrors((prev) => ({
      ...prev,
      ...errors,
      ...(Object.keys(errors).length === 0 && { [name]: undefined }),
    }));
  };

  const handleFieldBlur = (e) => {
    const { name } = e.target;
    setTouchedFields((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Marca todos os campos como tocados
    const allFields = ["name", "email", "phone", "subject", "message"];
    const touched = {};
    allFields.forEach((field) => (touched[field] = true));
    setTouchedFields(touched);

    // Valida todos os campos
    const formData = new FormData(e.target);
    let allErrors = {};
    allFields.forEach((field) => {
      const errors = validateField(field, formData.get(field) || "");
      allErrors = { ...allErrors, ...errors };
    });

    if (Object.keys(allErrors).length > 0) {
      setValidationErrors(allErrors);
      setFormStatus("error");
      setTimeout(() => setFormStatus(null), 3000);
      return;
    }

    // Submete o formulário
    try {
      const response = await fetch(e.target.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setFormStatus("success");
        setTimeout(() => {
          if (formRef.current) {
            formRef.current.reset();
            setValidationErrors({});
            setTouchedFields({});
            setFormStatus(null);
          }
        }, 3000);
      } else {
        setFormStatus("error");
        setTimeout(() => setFormStatus(null), 3000);
      }
    } catch (error) {
      setFormStatus("error");
      setTimeout(() => setFormStatus(null), 3000);
    }
  };

  const getFieldStatus = (fieldName) => {
    if (!touchedFields[fieldName]) return "";
    return validationErrors[fieldName] ? "error" : "success";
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
        onSubmit={handleSubmit}
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="200"
        noValidate
      >
        <div className="input-group" data-aos="fade-right" data-aos-delay="300">
          <div className={`input-box ${getFieldStatus("name")}`}>
            <input
              type="text"
              id="name"
              name="name"
              placeholder={t("form-placeholder-name")}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              data-translate="form-placeholder-name"
            />
            <span className="validation-icon"></span>
          </div>
          <AnimatePresence>
            {touchedFields.name && validationErrors.name && (
              <motion.span
                className="form-message error-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {validationErrors.name}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="input-group" data-aos="fade-right" data-aos-delay="400">
          <div className={`input-box ${getFieldStatus("email")}`}>
            <input
              type="email"
              id="email"
              name="email"
              placeholder={t("form-placeholder-email")}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              data-translate="form-placeholder-email"
            />
            <span className="validation-icon"></span>
          </div>
          <AnimatePresence>
            {touchedFields.email && validationErrors.email && (
              <motion.span
                className="form-message error-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {validationErrors.email}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="input-group" data-aos="fade-right" data-aos-delay="500">
          <div
            className={`input-box phone-input-box ${getFieldStatus("phone")}`}
          >
            <PhoneInput
              defaultCountry="br"
              value={phone}
              onChange={(phone) => {
                setPhone(phone);
                handleFieldChange({ target: { name: "phone", value: phone } });
              }}
              onBlur={() => handleFieldBlur({ target: { name: "phone" } })}
              inputProps={{
                name: "phone",
                required: true,
                placeholder: t("form-placeholder-phone"),
              }}
            />
            <span className="validation-icon"></span>
          </div>
          <AnimatePresence>
            {touchedFields.phone && validationErrors.phone && (
              <motion.span
                className="form-message error-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {validationErrors.phone}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="input-group" data-aos="fade-right" data-aos-delay="600">
          <div className={`input-box ${getFieldStatus("subject")}`}>
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder={t("form-placeholder-subject")}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              data-translate="form-placeholder-subject"
            />
            <span className="validation-icon"></span>
          </div>
          <AnimatePresence>
            {touchedFields.subject && validationErrors.subject && (
              <motion.span
                className="form-message error-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {validationErrors.subject}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="input-group" data-aos="fade-up" data-aos-delay="700">
          <div className={`input-box ${getFieldStatus("message")}`}>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder={t("form-placeholder-message")}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              data-translate="form-placeholder-message"
            ></textarea>
            <span className="validation-icon"></span>
          </div>
          <AnimatePresence>
            {touchedFields.message && validationErrors.message && (
              <motion.span
                className="form-message error-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {validationErrors.message}
              </motion.span>
            )}
          </AnimatePresence>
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

        <AnimatePresence>
          {formStatus && (
            <motion.div
              className={`form-status-message ${formStatus}`}
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              transition={{ duration: 0.3, type: "spring" }}
            >
              {formStatus === "success" ? (
                <>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Mensagem enviada com sucesso!</span>
                </>
              ) : (
                <>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                  </svg>
                  <span>
                    Erro ao enviar. Verifique os campos e tente novamente.
                  </span>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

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
