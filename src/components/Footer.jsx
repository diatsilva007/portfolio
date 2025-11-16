import React from "react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();

  // Substitui {YEAR} pelo ano atual no texto traduzido
  const footerText = t("footer").replace("{YEAR}", currentYear);

  return (
    <footer className="footer">
      <p
        id="footer"
        data-translate="footer"
        dangerouslySetInnerHTML={{ __html: footerText }}
      />
    </footer>
  );
};

export default Footer;
