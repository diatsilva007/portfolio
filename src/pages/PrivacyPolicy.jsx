import React from "react";

const PrivacyPolicy = () => (
  <div
    className="privacy-policy"
    style={{
      maxWidth: 800,
      margin: "40px auto",
      padding: "2rem",
      background: "#112e42",
      color: "#e0e0e0",
      borderRadius: 12,
    }}
  >
    <h1 style={{ color: "var(--main-color)" }}>Política de Privacidade</h1>
    <p>Última atualização: 20/11/2025</p>
    <h2>1. Quem somos</h2>
    <p>
      Este site é mantido por Diogo Ataide, desenvolvedor independente. Para
      dúvidas sobre privacidade, entre em contato pelo e-mail:{" "}
      <a
        href="mailto:diogoataide.dev@gmail.com"
        style={{ color: "var(--main-color)" }}
      >
        diogoataide.dev@gmail.com
      </a>
    </p>
    <h2>2. Quais dados coletamos</h2>
    <ul>
      <li>
        <strong>Cookies necessários:</strong> Garantem o funcionamento básico do
        site.
      </li>
      <li>
        <strong>Cookies de análise:</strong> (opcional) Coletam dados
        estatísticos de navegação, como páginas visitadas e tempo de
        permanência.
      </li>
      <li>
        <strong>Cookies de marketing:</strong> (opcional) Usados para
        personalizar anúncios e medir campanhas.
      </li>
    </ul>
    <h2>3. Finalidade dos dados</h2>
    <p>Os dados coletados são usados para:</p>
    <ul>
      <li>Melhorar a experiência do usuário</li>
      <li>Analisar o tráfego do site</li>
      <li>Personalizar conteúdo e anúncios (se autorizado)</li>
    </ul>
    <h2>4. Compartilhamento de dados</h2>
    <p>
      Não compartilhamos seus dados pessoais com terceiros, exceto serviços de
      análise (Google Analytics) e marketing, se você consentir.
    </p>
    <h2>5. Prazo de armazenamento</h2>
    <p>
      Os cookies ficam armazenados por até 12 meses ou até que você apague ou
      altere suas preferências.
    </p>
    <h2>6. Seus direitos</h2>
    <ul>
      <li>Solicitar acesso, correção ou exclusão dos seus dados</li>
      <li>Revogar o consentimento a qualquer momento</li>
      <li>Gerenciar preferências de cookies pelo banner ou botão no rodapé</li>
    </ul>
    <h2>7. Segurança</h2>
    <p>
      Adotamos medidas técnicas para proteger seus dados contra acesso não
      autorizado.
    </p>
    <h2>8. Alterações nesta política</h2>
    <p>
      Esta política pode ser atualizada. Recomendamos revisá-la periodicamente.
    </p>
    <h2>9. Contato</h2>
    <p>
      Para dúvidas sobre privacidade, envie e-mail para{" "}
      <a
        href="mailto:diogoataide.dev@gmail.com"
        style={{ color: "var(--main-color)" }}
      >
        diogoataide.dev@gmail.com
      </a>
    </p>
  </div>
);

export default PrivacyPolicy;
