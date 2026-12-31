import React, { useRef, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import LoadButton from "./LoadButton";
import "./ContactSection.css";

const ContactSection = () => {
  const formRef = useRef(null);
  const submittingRef = useRef(false);
  const { t } = useTranslation();
  const [formStatus, setFormStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phone, setPhone] = useState("");
  const [validationErrors, setValidationErrors] = useState({});
  const [touchedFields, setTouchedFields] = useState({});
  const [focusField, setFocusField] = useState(null);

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

  useEffect(() => {
    if (focusField) {
      formRef.current?.elements.namedItem(focusField)?.focus();
      setFocusField(null);
    }
  }, [focusField]);

  const validateField = (name, value) => {
    const errors = {};

    switch (name) {
      case "name":
        if (!value.trim()) {
          errors.name = "form-error-name-required";
        } else if (value.trim().length < 3) {
          errors.name = "form-error-name-length";
        }
        break;

      case "email":
        if (!value.trim()) {
          errors.email = "form-error-email-required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          errors.email = "form-error-email-invalid";
        }
        break;

      case "phone":
        if (!value.trim()) {
          errors.phone = "form-error-phone-required";
        } else {
          // Remove todos os caracteres não numéricos para validação
          const digitsOnly = value.replace(/\D/g, "");

          // Aceita formatos internacionais: mínimo 7 dígitos
          if (digitsOnly.length < 7) {
            errors.phone = "form-error-phone-invalid";
          }
        }
        break;

      case "subject":
        if (!value.trim()) {
          errors.subject = "form-error-subject-required";
        } else if (value.trim().length < 5) {
          errors.subject = "form-error-subject-length";
        }
        break;

      case "message":
        if (!value.trim()) {
          errors.message = "form-error-message-required";
        } else if (value.trim().length < 10) {
          errors.message = "form-error-message-length";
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
    handleFieldChange(e);
    setTouchedFields((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;
    setFormStatus(null);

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
      setValidationErrors({
        ...Object.fromEntries(allFields.map((field) => [field, undefined])),
        ...allErrors,
      });
      setFormStatus("validation-error");
      setFocusField(allFields.find((field) => allErrors[field]));
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    let response;
    try {
      response = await fetch(e.target.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });
    } catch {
      setFormStatus("network-error");
      return;
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }

    if (!response.ok) {
      setFormStatus("http-error");
      return;
    }

    formRef.current?.reset();
    setPhone("");
    setValidationErrors({});
    setTouchedFields({});
    setFormStatus("success");
  };

  const getFieldStatus = (fieldName) => {
    if (
      !touchedFields[fieldName] ||
      !Object.prototype.hasOwnProperty.call(validationErrors, fieldName)
    ) {
      return "";
    }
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
          <label htmlFor="name">{t("form-label-name")}</label>
          <div className={`input-box ${getFieldStatus("name")}`}>
            <input
              type="text"
              id="name"
              name="name"
              required
              disabled={isSubmitting}
              aria-invalid={getFieldStatus("name") === "error"}
              aria-describedby={
                getFieldStatus("name") === "error"
                  ? "contact-name-error"
                  : undefined
              }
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
                id="contact-name-error"
                className="form-message error-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {t(validationErrors.name)}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="input-group" data-aos="fade-right" data-aos-delay="400">
          <label htmlFor="email">{t("form-label-email")}</label>
          <div className={`input-box ${getFieldStatus("email")}`}>
            <input
              type="email"
              id="email"
              name="email"
              required
              disabled={isSubmitting}
              aria-invalid={getFieldStatus("email") === "error"}
              aria-describedby={
                getFieldStatus("email") === "error"
                  ? "contact-email-error"
                  : undefined
              }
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
                id="contact-email-error"
                className="form-message error-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {t(validationErrors.email)}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="input-group" data-aos="fade-right" data-aos-delay="500">
          <label htmlFor="phone">{t("form-label-phone")}</label>
          <div
            className={`input-box phone-input-box ${getFieldStatus("phone")}`}
          >
            <PhoneInput
              defaultCountry="br"
              value={phone}
              disabled={isSubmitting}
              onChange={(phone) => {
                setPhone(phone);
                handleFieldChange({ target: { name: "phone", value: phone } });
              }}
              onBlur={handleFieldBlur}
              inputProps={{
                id: "phone",
                name: "phone",
                required: true,
                "aria-invalid": getFieldStatus("phone") === "error",
                "aria-describedby":
                  getFieldStatus("phone") === "error"
                    ? "contact-phone-error"
                    : undefined,
                placeholder: t("form-placeholder-phone"),
              }}
            />
            <span className="validation-icon"></span>
          </div>
          <AnimatePresence>
            {touchedFields.phone && validationErrors.phone && (
              <motion.span
                id="contact-phone-error"
                className="form-message error-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {t(validationErrors.phone)}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="input-group" data-aos="fade-right" data-aos-delay="600">
          <label htmlFor="subject">{t("form-label-subject")}</label>
          <div className={`input-box ${getFieldStatus("subject")}`}>
            <input
              type="text"
              id="subject"
              name="subject"
              required
              disabled={isSubmitting}
              aria-invalid={getFieldStatus("subject") === "error"}
              aria-describedby={
                getFieldStatus("subject") === "error"
                  ? "contact-subject-error"
                  : undefined
              }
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
                id="contact-subject-error"
                className="form-message error-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {t(validationErrors.subject)}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="input-group" data-aos="fade-up" data-aos-delay="700">
          <label htmlFor="message">{t("form-label-message")}</label>
          <div className={`input-box ${getFieldStatus("message")}`}>
            <textarea
              id="message"
              name="message"
              required
              disabled={isSubmitting}
              aria-invalid={getFieldStatus("message") === "error"}
              aria-describedby={
                getFieldStatus("message") === "error"
                  ? "contact-message-error"
                  : undefined
              }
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
                id="contact-message-error"
                className="form-message error-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {t(validationErrors.message)}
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

        <div role="status" aria-live="polite" aria-atomic="true">
          {isSubmitting && (
            <span className="sr-only">{t("form-status-sending")}</span>
          )}
          <AnimatePresence>
            {formStatus && (
              <motion.div
                className={`form-status-message ${
                  formStatus === "success" ? "success" : "error"
                }`}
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
                    <span>{t("form-status-success")}</span>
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
                    <span>{t(`form-status-${formStatus}`)}</span>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <LoadButton
          type="submit"
          isLoading={isSubmitting}
          disabled={isSubmitting}
          loadingText={t("form-status-sending")}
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
