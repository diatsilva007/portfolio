import React from "react";
import "./whatsapp.css";

const PHONE = "5535997714779"; // número em formato internacional sem +
const MESSAGE = encodeURIComponent(
  "Olá Diogo, vi seu portfólio e gostaria de conversar sobre um projeto.",
);
const URL = `https://wa.me/${PHONE}?text=${MESSAGE}`;

export default function WhatsAppFloat() {
  return (
    <div className="whatsapp-wrapper" aria-hidden={false}>
      <a
        href={URL}
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp para contato com Diogo"
        title="Abrir WhatsApp"
      >
        <span className="wh-tooltip" role="tooltip">
          Fale comigo no WhatsApp
        </span>
        <i className="fab fa-whatsapp" aria-hidden="true"></i>
        <span className="wh-pulse" aria-hidden="true"></span>
      </a>
    </div>
  );
}
