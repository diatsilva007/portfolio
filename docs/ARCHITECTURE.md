# Arquitetura

**Referência:** código inspecionado em 31/12/2026. A versão publicada e a configuração de serviços externos não foram verificadas.

## Visão geral

O projeto é uma SPA de front-end: [`index.html`](../index.html) carrega [`src/main.jsx`](../src/main.jsx), que inicializa React, `BrowserRouter`, i18n e estilos globais. [`App.jsx`](../src/App.jsx) compõe o cabeçalho, rotas, rodapé, WhatsApp, consentimento e SEO. Não foi identificado backend próprio neste repositório para o formulário ou o WhatsApp.

```mermaid
flowchart TD
    HTML[index.html] --> Main[src/main.jsx]
    Main --> App[src/App.jsx]
    Main --> I18n[src/i18n.js]
    I18n --> Textos[translations/pt.json e en.json]
    App --> Rotas[Rotas e seções React]
    App --> Seo[Seo.jsx]
    App --> Cookies[CookieConsent.jsx]
    App --> WhatsApp[WhatsAppFloat.jsx]
    Rotas --> Contato[ContactSection.jsx]
    Contato --> Formspree[Formspree]
    WhatsApp --> WA[WhatsApp]
```

O diagrama representa o código atual, não deployments anteriores nem necessariamente a versão publicada. Para dados e limitações, consulte [segurança e privacidade](SECURITY-PRIVACY.md).

## Stack

| Área | Implementação |
| --- | --- |
| Interface | React 18, JavaScript/JSX e CSS. |
| Build e navegação | Vite 5 e React Router 6. |
| Tradução | i18next e react-i18next. |
| Animações e carrossel | Framer Motion, AOS, Swiper e particles.js carregado externamente. |
| Outras bibliotecas | `react-international-phone` no telefone e DOMPurify no rodapé. |

Consulte [`package.json`](../package.json) para versões declaradas. O lockfile local é ignorado por [`.gitignore`](../.gitignore) e não está versionado; instalações em ambientes diferentes podem resolver versões distintas.

## Diretórios e módulos

- [`src/components/`](../src/components/): seções da página inicial, cabeçalho, rodapé, formulário, botão, SEO, preferências e WhatsApp.
- [`src/pages/`](../src/pages/): páginas de apresentação, serviços e privacidade. Existem arquivos adicionais na pasta; a lista de rotas efetivas é a de `App.jsx`, não todos os arquivos.
- [`src/css/`](../src/css/): estilos globais, acessibilidade e estilos específicos; alguns componentes também possuem CSS próprio.
- [`src/hooks/useTypewriter.js`](../src/hooks/useTypewriter.js): hook de efeito de digitação; [`src/config/whatsappRoles.js`](../src/config/whatsappRoles.js) fornece termos usados pelo WhatsApp.
- [`translations/`](../translations/): recursos de idioma; [`public/`](../public/) contém ativos públicos, sitemap e robots. [`img/`](../img/) e [`js/`](../js/) também contêm recursos existentes.
- [`scripts/whatsapp-format-test.mjs`](../scripts/whatsapp-format-test.mjs): demonstração independente de formatação, sem asserções e sem substituir testes do componente.
- [`scripts/whatsapp-modal-test.mjs`](../scripts/whatsapp-modal-test.mjs): teste do modal em Chrome/Chromium headless, com destinos externos bloqueados e abertura do WhatsApp simulada.

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `/` | Apresentação, serviços, projetos, depoimentos, sobre e contato. |
| `/about-me` | Página de apresentação pessoal. |
| `/services/web-development` | Serviço web. |
| `/services/full-stack` | Serviço full stack. |
| `/services/mobile` | Serviço mobile. |
| `/privacy-policy` | Política de privacidade. |
| `/index.html` | Redirecionamento para `/`. |

`PageTransition` e `AnimatePresence` participam das transições; a árvore de rotas é identificada pelo caminho. Não há página curinga 404 em `App.jsx`. A regra de rewrite de [`vercel.json`](../vercel.json) não comprova qual status HTTP a hospedagem efetivamente retorna.

## Idiomas, estilos e movimento

[`src/i18n.js`](../src/i18n.js) carrega `pt.json` e `en.json`, escolhe idioma salvo em `localStorage` ou idioma do navegador quando suportado, e usa inglês como fallback. O cabeçalho permite trocar idioma. A página de política atual é escrita diretamente em português, apesar de existirem metadados em inglês para a rota.

O tema visual é escuro com detalhes em ciano. [`style.css`](../src/css/style.css) concentra estilos legados e globais; [`accessibility.css`](../src/css/accessibility.css) define, entre outras regras, foco visível e CSS para movimento reduzido. AOS é inicializado em `App.jsx`; Framer Motion, Swiper e particles.js também produzem movimento. As regras CSS, por si só, não comprovam que todas as animações JavaScript respeitam a preferência do usuário.

## Contato e WhatsApp

[`ContactSection.jsx`](../src/components/ContactSection.jsx) valida cinco campos no cliente, cria `FormData` e faz `POST` ao destino Formspree definido no formulário. [`LoadButton.jsx`](../src/components/LoadButton.jsx) recebe o estado de envio. O estado, a trava por referência e o reset pertencem à instância do componente; HTTP não satisfatório e erro de rede têm mensagens distintas. Não há timeout ou cancelamento explícito no fluxo. A validação local não substitui validação no serviço.

[`WhatsAppFloat.jsx`](../src/components/WhatsAppFloat.jsx) concentra o modal e a formatação da mensagem. As opções de pular ou enviar detalhes tentam abrir o WhatsApp diretamente por uma ação do visitante, sem requisição a webhook, gravação de `wh_leads` ou eventos de WhatsApp no `dataLayer`. Os campos são limpos ao fechar o modal; se o navegador bloquear a abertura, um aviso é exibido e os dados permanecem para nova tentativa. Dados informados podem integrar o texto codificado na URL do WhatsApp. A abertura não comprova envio ou entrega da mensagem.

O diálogo associa seu título, mantém o foco em seus controles e aceita Escape. Ao fechar, retorna o foco ao botão de abertura; se ele tiver sido substituído, usa o botão de voltar ao topo ou, na ausência deste, o botão inicial do cabeçalho. O aviso é inserido novamente a cada tentativa bloqueada. A interface informa em PT-BR/EN que o assunto preenchido pode ser incluído ao pular. A verificação de anúncios com leitores de tela continua pendente.

[`App.jsx`](../src/App.jsx) compartilha o estado de abertura com [`CookieConsent.jsx`](../src/components/CookieConsent.jsx): o banner aguarda o fechamento do diálogo, preservando a tela e as escolhas de preferências em andamento. Quando o banner aparece, os estilos reservam espaço para o botão flutuante e permitem rolagem em telas baixas. Isso não altera o carregamento de recursos externos nem comprova sua conformidade com as preferências.

A implementação anterior podia gravar registros locais, publicar eventos e aguardar um webhook no envio com detalhes. A remoção no código atual não apaga registros antigos e não comprova qual versão está publicada. Consulte [PRIV-02](ROADMAP.md).

## Build e deploy

Os scripts disponíveis são `npm run dev`, `npm run build` e `npm run preview`; o build padrão gera `dist/`. [`vite.config.js`](../vite.config.js) configura o plugin React, aliases, Terser, remoção de `console`/`debugger`, ausência de sourcemaps e alguns cabeçalhos **do servidor de desenvolvimento**. Não há scripts formais de lint ou teste no manifesto.

[`vercel.json`](../vercel.json) declara redirecionamento de `/index.html` e rewrite de rotas. A existência desse arquivo não confirma hospedagem atual, cabeçalhos de produção ou resultado HTTP. [`README do projeto`](../.github/README.md) contém comandos e observações para execução local.

## SEO

[`index.html`](../index.html) fornece metadados iniciais, canonical, Open Graph, Twitter Card e JSON-LD `Person`. [`Seo.jsx`](../src/components/Seo.jsx) atualiza título, descrição, canonical e metadados sociais no cliente conforme rota e idioma. [`robots.txt`](../public/robots.txt) e [`sitemap.xml`](../public/sitemap.xml) estão em `public/`.

A imagem Open Graph referenciada mede 433 × 577 px, enquanto o HTML declara 1200 × 630 px. Captura por robôs, metadados por rota, 404 e compartilhamento social ainda precisam de validação no ambiente publicado. Nenhuma métrica Lighthouse ou Core Web Vitals foi apurada nesta análise.
