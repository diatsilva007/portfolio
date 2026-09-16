import React from "react";
import { useTranslation } from "react-i18next";
import "./whatsapp.css";

const PHONE = "5535997714779"; // número em formato internacional sem +

export default function WhatsAppFloat() {
  const { t } = useTranslation();
  const message = encodeURIComponent(t("whatsapp-initial-message"));
  const url = `https://wa.me/${PHONE}?text=${message}`;

  return (
    <div className="whatsapp-wrapper" aria-hidden={false}>
      <a
        href={url}
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("whatsapp-title")}
        title={t("whatsapp-title")}
      >
        <span className="wh-tooltip" role="tooltip">
          {t("whatsapp-tooltip")}
        </span>
        <i className="fab fa-whatsapp" aria-hidden="true"></i>
        <span className="wh-pulse" aria-hidden="true"></span>
      </a>
    </div>
  );
}
