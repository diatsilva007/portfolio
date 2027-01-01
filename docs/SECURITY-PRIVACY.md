# Segurança e privacidade

**Base:** inspeção estática em 31/12/2026. Este documento registra fluxos identificados e dúvidas; não constitui parecer jurídico nem comprovação de conformidade com a LGPD.

## Fluxos identificados no código

| Fluxo | Dados e comportamento observados | Destino ou armazenamento |
| --- | --- | --- |
| Contato | Nome, e-mail, telefone, assunto e mensagem, além de campo oculto, são agrupados em `FormData`. | `POST` para o Formspree definido em [`ContactSection.jsx`](../src/components/ContactSection.jsx). |
| WhatsApp | Nome, empresa/cargo e assunto, quando preenchidos, podem compor a mensagem formatada; ao pular, a interface informa que o assunto preenchido ainda pode ser incluído. | [`WhatsAppFloat.jsx`](../src/components/WhatsAppFloat.jsx) prepara uma URL do WhatsApp contendo a mensagem. Os campos são mantidos em estado React enquanto o modal está aberto e limpos ao fechá-lo. |
| Idioma | Preferência de idioma. | `localStorage`, chave `lang`. |
| Preferências | Escolhas de categorias e data de gravação. | `localStorage`, chaves `cookieConsent` e `cookieConsentDate`. |

O código atual do WhatsApp não cria registros `wh_leads`, não publica eventos de WhatsApp no `dataLayer` e não coleta URL da página, referência, parâmetros de consulta ou horário para esse fluxo. Não faz requisições a webhook. O navegador pode transmitir dados e metadados ao acessar serviços externos conforme seu funcionamento.

Versões anteriores tentavam gravar interações em `wh_leads`, publicar payloads no `dataLayer` e enviar dados a um webhook opcional. A remoção dessas funções não exclui registros já existentes nos navegadores nem cópias em destinos anteriores; não havia expiração temporal automática identificada para `wh_leads`. Retenção, acesso e exclusão desses dados históricos continuam pendentes de decisão e verificação.

O responsável informou que `VITE_WHATSAPP_WEBHOOK` não consta nas configurações atuais consultadas do projeto e da equipe na Vercel. Isso não confirma a configuração local, deployments anteriores ou o comportamento da versão atualmente publicada. Variáveis `VITE_` são públicas no bundle e não devem conter segredos. `VITE_FORMSPREE_FORM_ID` aparece em [`.env.example`](../.env.example), mas o contato usa o destino definido diretamente no componente; não trate essa variável como configuração efetiva do formulário.

## Integrações e rastreamento

- **Formspree:** após a validação local bem-sucedida, o navegador tenta enviar os dados. A tentativa não comprova recebimento; sua confirmação depende da resposta da requisição e do funcionamento do serviço externo, e falhas de rede ou do serviço podem impedi-la. Resposta HTTP satisfatória não comprova entrega ou leitura da mensagem. Validação, antispam, segurança, retenção e configurações da conta precisam de verificação externa.
- **WhatsApp:** a interface tenta abrir uma URL `wa.me` com texto codificado, diretamente após a ação do usuário; se o pop-up for bloqueado, apresenta aviso e preserva os campos. Isso não comprova que o usuário tenha enviado ou que o destinatário tenha recebido uma mensagem. Não há requisição a webhook no código atual.
- **CDNs e recursos externos:** [`index.html`](../index.html) carrega folhas de ícones e particles.js; [`TestimonialsSection.jsx`](../src/components/TestimonialsSection.jsx) referencia imagens externas. Requisições a esses serviços podem transmitir metadados de rede segundo o navegador e as políticas dos provedores.
- **Tawk.to:** o trecho no HTML está comentado; não foi identificado como chat ativo pelo código inspecionado.
- **Cookies e analytics:** [`CookieConsent.jsx`](../src/components/CookieConsent.jsx) salva preferências no `localStorage`. Enquanto o diálogo do WhatsApp está aberto, o banner aguarda seu fechamento sem registrar uma escolha automaticamente; as preferências em edição são preservadas. Suas opções de analytics e marketing são pontos de integração que atualmente apenas registram mensagens no console; não foi identificado carregamento dessas ferramentas por esse componente. Isso não prova ausência de cookies ou rastreamento por todos os terceiros ou pela hospedagem. Recursos externos são referenciados no HTML independentemente das preferências do banner.

## Divergências e limitações

1. [`PrivacyPolicy.jsx`](../src/pages/PrivacyPolicy.jsx) descreve compartilhamento restrito às exceções de análise/marketing, mas o contato usa Formspree e a abertura do WhatsApp envolve o respectivo serviço. A política não descreve adequadamente os dados locais e os fluxos identificados acima.
2. A política menciona cookies de análise/marketing e prazo de até 12 meses. O código do banner não implementa carregamento desses serviços nem expiração temporal das preferências em `localStorage`. Não é possível concluir, a partir disso, a retenção dos terceiros.
3. [`.github/SECURITY.md`](../.github/SECURITY.md) apresenta afirmações que exigem revisão: não foi encontrada CSP nas configurações inspecionadas; cabeçalhos em [`vite.config.js`](../vite.config.js) são do servidor de desenvolvimento; validação/antispam do Formspree e o número de vulnerabilidades não foram verificados. Meta tags no HTML não comprovam a aplicação de todos os cabeçalhos HTTP na hospedagem. O documento também contém contato de reporte exemplificativo.
4. A política está em português no componente, mesmo com opção de interface em inglês. Tradução e precisão devem ser avaliadas conjuntamente.

## Controles observados e recomendações

React é usado para renderização e o HTML dinâmico do rodapé passa por DOMPurify. O formulário possui validação no cliente e um campo oculto; isso não comprova validação no serviço, proteção antispam ou segurança integral. O Vite configura minificação e desativa sourcemaps no build; cabeçalhos de produção dependem da hospedagem.

Prioridades de investigação:

1. Inventariar finalidade, minimização, destinatários, base aplicável, retenção, acesso e exclusão com o responsável; atualizar a política somente após confirmação. Avaliar orientação jurídica quando necessário, sem presumir conformidade com a LGPD.
2. Definir o tratamento de registros históricos de leads e eventuais cópias externas; confirmar a versão publicada sem presumir que a remoção local já esteja em produção.
3. Verificar a configuração real de Formspree, WhatsApp, terceiros, consentimento, HTTPS, cabeçalhos, CSP e reporte de vulnerabilidades. Não reproduzir credenciais ou valores sensíveis.
4. Revisar confiabilidade do formulário e risco de reenvio quando o resultado for desconhecido; não presumir que uma requisição cancelada não tenha sido processada.

As tarefas e critérios estão no [roadmap](ROADMAP.md). A informação sobre as configurações atuais da Vercel foi fornecida pelo responsável; nenhuma configuração externa foi consultada ou alterada nesta etapa.
