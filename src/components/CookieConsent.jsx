import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "../css/CookieConsent.css";

const CookieConsent = ({ whatsappOpen }) => {
  const { t } = useTranslation();
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);

  const [preferences, setPreferences] = useState({
    necessary: true, // Sempre verdadeiro, não pode ser desabilitado
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    // Verifica se o usuário já deu consentimento
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      // Aguarda 1 segundo antes de mostrar o banner
      setTimeout(() => setShowBanner(true), 1000);
    } else {
      // Carrega preferências salvas
      const savedPreferences = JSON.parse(consent);
      setPreferences(savedPreferences);
      loadScripts(savedPreferences);
    }
  }, []);

  useEffect(() => {
    const handler = () => {
      setShowBanner(true);
      setShowPreferences(true);
    };
    window.addEventListener("openCookieConsent", handler);
    return () => window.removeEventListener("openCookieConsent", handler);
  }, []);

  const loadScripts = (prefs) => {
    // Aqui você pode carregar scripts baseado nas preferências
    if (prefs.analytics) {
      // Exemplo: Google Analytics
      console.log("Analytics habilitado");
    }
    if (prefs.marketing) {
      // Exemplo: Facebook Pixel, Google Ads
      console.log("Marketing habilitado");
    }
  };

  const acceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
    };
    savePreferences(allAccepted);
  };

  const acceptNecessary = () => {
    const necessaryOnly = {
      necessary: true,
      analytics: false,
      marketing: false,
    };
    savePreferences(necessaryOnly);
  };

  const saveCustomPreferences = () => {
    savePreferences(preferences);
  };

  const savePreferences = (prefs) => {
    localStorage.setItem("cookieConsent", JSON.stringify(prefs));
    localStorage.setItem("cookieConsentDate", new Date().toISOString());
    loadScripts(prefs);
    setShowBanner(false);
    setShowPreferences(false);
  };

  const togglePreference = (key) => {
    if (key === "necessary") return; // Não permite desabilitar cookies necessários
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  if (!showBanner || whatsappOpen) return null;

  return (
    <div className="cookie-consent-overlay">
      <div className="cookie-consent-banner">
        {!showPreferences ? (
          <>
            <div className="cookie-content">
              <h3>{t("cookies.title", "🍪 Usamos Cookies")}</h3>
              <p>
                {t(
                  "cookies.description",
                  "Utilizamos cookies para melhorar sua experiência, analisar o tráfego do site e personalizar conteúdo. Ao clicar em 'Aceitar Todos', você concorda com o uso de todos os cookies conforme nossa Política de Privacidade."
                )}
              </p>
              <a
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="privacy-link"
              >
                {t("cookies.privacyPolicy", "Ver Política de Privacidade")}
              </a>
            </div>
            <div className="cookie-actions">
              <button onClick={acceptNecessary} className="btn-secondary">
                {t("cookies.necessary", "Apenas Necessários")}
              </button>
              <button
                onClick={() => setShowPreferences(true)}
                className="btn-settings"
              >
                {t("cookies.customize", "Personalizar")}
              </button>
              <button onClick={acceptAll} className="btn-primary">
                {t("cookies.acceptAll", "Aceitar Todos")}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="cookie-preferences">
              <h3>{t("cookies.preferences", "Preferências de Cookies")}</h3>
              <p className="preferences-description">
                {t(
                  "cookies.preferencesDescription",
                  "Escolha quais tipos de cookies você deseja permitir. Cookies necessários são sempre habilitados."
                )}
              </p>

              <div className="preference-item">
                <div className="preference-header">
                  <label className="preference-label">
                    <input
                      type="checkbox"
                      checked={preferences.necessary}
                      disabled
                    />
                    <span className="checkbox-custom"></span>
                    <div>
                      <strong>
                        {t("cookies.necessaryTitle", "Cookies Necessários")}
                      </strong>
                      <p>
                        {t(
                          "cookies.necessaryDesc",
                          "Essenciais para o funcionamento básico do site. Não podem ser desabilitados."
                        )}
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="preference-item">
                <div className="preference-header">
                  <label className="preference-label">
                    <input
                      type="checkbox"
                      checked={preferences.analytics}
                      onChange={() => togglePreference("analytics")}
                    />
                    <span className="checkbox-custom"></span>
                    <div>
                      <strong>
                        {t("cookies.analyticsTitle", "Cookies de Análise")}
                      </strong>
                      <p>
                        {t(
                          "cookies.analyticsDesc",
                          "Ajudam a entender como os visitantes interagem com o site, fornecendo informações sobre métricas de visitantes, taxa de rejeição, fonte de tráfego, etc."
                        )}
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="preference-item">
                <div className="preference-header">
                  <label className="preference-label">
                    <input
                      type="checkbox"
                      checked={preferences.marketing}
                      onChange={() => togglePreference("marketing")}
                    />
                    <span className="checkbox-custom"></span>
                    <div>
                      <strong>
                        {t("cookies.marketingTitle", "Cookies de Marketing")}
                      </strong>
                      <p>
                        {t(
                          "cookies.marketingDesc",
                          "Utilizados para rastrear visitantes em diferentes sites para exibir anúncios relevantes e personalizados."
                        )}
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <div className="cookie-actions">
              <button
                onClick={() => setShowPreferences(false)}
                className="btn-secondary"
              >
                {t("cookies.back", "Voltar")}
              </button>
              <button onClick={saveCustomPreferences} className="btn-primary">
                {t("cookies.savePreferences", "Salvar Preferências")}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CookieConsent;
