import React from "react";
import { useTranslation } from "react-i18next";
import DOMPurify from "dompurify";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();

  // Substitui {YEAR} pelo ano atual no texto traduzido
  const footerText = t("footer").replace("{YEAR}", currentYear);

  // Sanitiza o HTML para prevenir XSS
  const sanitizedFooterText = DOMPurify.sanitize(footerText);

  return (
    <footer className="footer">
      <p
        id="footer"
        data-translate="footer"
        dangerouslySetInnerHTML={{ __html: sanitizedFooterText }}
      />
      <button
        className="manage-cookies-btn"
        style={{
          marginTop: "1rem",
          padding: "0.5rem 1.2rem",
          borderRadius: 8,
          background: "var(--main-color)",
          color: "#081b29",
          fontWeight: 600,
          border: "none",
          cursor: "pointer",
        }}
        onClick={() => window.dispatchEvent(new Event("openCookieConsent"))}
      >
        {t("cookies.preferences")}
      </button>
    </footer>
  );
};

export default Footer;
