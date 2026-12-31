# Segurança e privacidade

**Base:** inspeção estática em 31/12/2026. Este documento registra fluxos identificados e dúvidas; não constitui parecer jurídico nem comprovação de conformidade com a LGPD.

## Fluxos identificados no código

| Fluxo | Dados e comportamento observados | Destino ou armazenamento |
| --- | --- | --- |
| Contato | Nome, e-mail, telefone, assunto e mensagem, além de campo oculto, são agrupados em `FormData`. | `POST` para o Formspree definido em [`ContactSection.jsx`](../src/components/ContactSection.jsx). |
| WhatsApp | Nome, empresa/cargo e assunto quando preenchidos, mensagem formatada, método, URL da página, referência, parâmetros da URL e horário. | [`WhatsAppFloat.jsx`](../src/components/WhatsAppFloat.jsx) tenta guardar o payload no navegador, o adiciona ao `dataLayer` e pode enviá-lo a webhook. A mensagem preparada integra a URL de abertura do WhatsApp. |
| Idioma | Preferência de idioma. | `localStorage`, chave `lang`. |
| Preferências | Escolhas de categorias e data de gravação. | `localStorage`, chaves `cookieConsent` e `cookieConsentDate`. |
| Lead do WhatsApp | Payload da interação, limitado aos 200 registros mais recentes quando a gravação é bem-sucedida. | Tentativa de gravação em `localStorage`, chave `wh_leads`; não foi identificada expiração temporal automática. |

`window.dataLayer` é uma estrutura em memória acessível aos scripts da página; sua existência não comprova envio a uma plataforma de analytics, mas qualquer integração futura que a leia pode acessar o payload. Os parâmetros capturados correspondem à consulta da URL, não apenas a parâmetros UTM previamente filtrados. Não inclua dados pessoais em URLs de teste ou exemplos.

O código tenta persistir o lead no navegador, mas a operação pode falhar; a exceção é tratada pela implementação. Não há garantia de armazenamento em todas as situações.

O webhook é lido de `VITE_WHATSAPP_WEBHOOK`; sem valor, o código não faz esse `POST`. Sua configuração efetiva, destino, controles e retenção não foram verificados. Variáveis `VITE_` são públicas no bundle e não devem conter segredos. `VITE_FORMSPREE_FORM_ID` aparece em [`.env.example`](../.env.example), mas o contato usa o destino definido diretamente no componente; não trate essa variável como configuração efetiva do formulário.

## Integrações e rastreamento

- **Formspree:** após a validação local bem-sucedida, o navegador tenta enviar os dados. A tentativa não comprova recebimento; sua confirmação depende da resposta da requisição e do funcionamento do serviço externo, e falhas de rede ou do serviço podem impedi-la. Resposta HTTP satisfatória não comprova entrega ou leitura da mensagem. Validação, antispam, segurança, retenção e configurações da conta precisam de verificação externa.
- **WhatsApp:** a interface abre uma URL `wa.me` com texto codificado; isso não comprova que o usuário tenha enviado ou que o destinatário tenha recebido uma mensagem. No envio com detalhes, se houver webhook configurado, o código aguarda a conclusão da requisição antes de tentar abrir o WhatsApp. Uma requisição pendente pode atrasar ou impedir a continuação do fluxo e manter os botões desabilitados. A configuração real precisa ser confirmada; timeout, recuperação e feedback ao usuário devem ser avaliados em [PRIV-02](ROADMAP.md).
- **CDNs e recursos externos:** [`index.html`](../index.html) carrega folhas de ícones e particles.js; [`TestimonialsSection.jsx`](../src/components/TestimonialsSection.jsx) referencia imagens externas. Requisições a esses serviços podem transmitir metadados de rede segundo o navegador e as políticas dos provedores.
- **Tawk.to:** o trecho no HTML está comentado; não foi identificado como chat ativo pelo código inspecionado.
- **Cookies e analytics:** [`CookieConsent.jsx`](../src/components/CookieConsent.jsx) salva preferências no `localStorage`. Suas opções de analytics e marketing são pontos de integração que atualmente apenas registram mensagens no console; não foi identificado carregamento dessas ferramentas por esse componente. Isso não prova ausência de cookies ou rastreamento por todos os terceiros ou pela hospedagem. Recursos externos são referenciados no HTML independentemente das preferências do banner.

## Divergências e limitações

1. [`PrivacyPolicy.jsx`](../src/pages/PrivacyPolicy.jsx) descreve compartilhamento restrito às exceções de análise/marketing, mas o contato usa Formspree e o WhatsApp pode enviar ao respectivo serviço e a webhook. A política não descreve adequadamente os dados locais e de interação identificados acima.
2. A política menciona cookies de análise/marketing e prazo de até 12 meses. O código do banner não implementa carregamento desses serviços nem expiração temporal das preferências em `localStorage`. Não é possível concluir, a partir disso, a retenção dos terceiros.
3. [`.github/SECURITY.md`](../.github/SECURITY.md) apresenta afirmações que exigem revisão: não foi encontrada CSP nas configurações inspecionadas; cabeçalhos em [`vite.config.js`](../vite.config.js) são do servidor de desenvolvimento; validação/antispam do Formspree e o número de vulnerabilidades não foram verificados. Meta tags no HTML não comprovam a aplicação de todos os cabeçalhos HTTP na hospedagem. O documento também contém contato de reporte exemplificativo.
4. A política está em português no componente, mesmo com opção de interface em inglês. Tradução e precisão devem ser avaliadas conjuntamente.

## Controles observados e recomendações

React é usado para renderização e o HTML dinâmico do rodapé passa por DOMPurify. O formulário possui validação no cliente e um campo oculto; isso não comprova validação no serviço, proteção antispam ou segurança integral. O Vite configura minificação e desativa sourcemaps no build; cabeçalhos de produção dependem da hospedagem.

Prioridades de investigação:

1. Inventariar finalidade, minimização, destinatários, base aplicável, retenção, acesso e exclusão com o responsável; atualizar a política somente após confirmação. Avaliar orientação jurídica quando necessário, sem presumir conformidade com a LGPD.
2. Revisar a necessidade de armazenar leads e publicar dados pessoais no `dataLayer`; avaliar o fluxo e o destino de qualquer webhook antes de ativá-lo.
3. Verificar a configuração real de Formspree, WhatsApp, terceiros, consentimento, HTTPS, cabeçalhos, CSP e reporte de vulnerabilidades. Não reproduzir credenciais ou valores sensíveis.
4. Revisar confiabilidade do formulário e risco de reenvio quando o resultado for desconhecido; não presumir que uma requisição cancelada não tenha sido processada.

As tarefas e critérios estão no [roadmap](ROADMAP.md). Nenhuma configuração externa foi consultada ou alterada nesta etapa.
