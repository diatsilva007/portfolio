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
    </footer>
  );
};

export default Footer;
