# Estado do projeto

**Última atualização documental:** 31/12/2026.

## Objetivo e escopo

O portfólio apresenta projetos, competências, serviços e meios de contato de Diogo Ataide. O posicionamento profissional informado pelo responsável é **Desenvolvedor de Software Júnior**. O conteúdo e os metadados atuais também usam outros títulos; o alinhamento é uma pendência, não uma alteração já realizada.

Esta documentação descreve o código inspecionado nesta data, não uma certificação do site publicado. Para detalhes consulte [arquitetura](ARCHITECTURE.md), [segurança e privacidade](SECURITY-PRIVACY.md), [roadmap](ROADMAP.md) e [histórico](CHANGELOG.md).

## Estado por categoria

- **Implementado:** comportamento identificado no código atual.
- **Validado:** cenário efetivamente executado, com seu escopo e limitações indicados.
- **Auditado:** análise por inspeção; não equivale a teste funcional.
- **Pendente:** trabalho ou verificação ainda necessários.
- **Não verificado:** dependente de ambiente, serviço, evidência ou autorização externa.

## Stack e organização

**Implementado:** aplicação React 18 com JavaScript/JSX, Vite 5, React Router 6, i18next/react-i18next, Framer Motion, AOS, Swiper, CSS e `react-international-phone`. O rodapé utiliza DOMPurify. As versões declaradas e os scripts estão em [`package.json`](../package.json).

| Local | Responsabilidade |
| --- | --- |
| [`src/`](../src/) | Aplicação, componentes, páginas, estilos, hook e configuração do WhatsApp. |
| [`translations/`](../translations/) | Textos PT-BR e EN. |
| [`public/`](../public/) | Imagens, currículos, `robots.txt` e sitemap. |
| [`img/`](../img/) e [`js/`](../js/) | Recursos e scripts existentes, incluindo materiais legados. |
| [`scripts/`](../scripts/) | Exemplo de formatação sem asserções e teste automatizado do modal WhatsApp em navegador headless. |
| [`.github/`](../.github/) | README, guia de segurança e configuração do Copilot. |
| [`docs/`](./) | Esta documentação e recursos já existentes. |

## Funcionalidades e rotas

**Implementado no código:** página inicial com apresentação, serviços, projetos em carrossel, depoimentos, seção pessoal e formulário de contato; páginas de apresentação, três serviços e privacidade; seleção de idioma; links sociais e de currículo; banner de preferências; formulário Formspree; modal de contato pelo WhatsApp.

As rotas registradas em [`App.jsx`](../src/App.jsx) são `/`, `/about-me`, `/services/web-development`, `/services/full-stack`, `/services/mobile` e `/privacy-policy`. `/index.html` redireciona para `/`. Não há rota curinga React de página 404.

**Não verificado:** entrega real de mensagens, disponibilidade dos destinos externos, respostas HTTP da hospedagem, eficácia dos controles de terceiros e funcionamento integral em todos os dispositivos.

## GitHub Copilot

As instruções gerais estão em [`.github/copilot-instructions.md`](../.github/copilot-instructions.md). Existem quatro agentes:

| Agente | Responsabilidade |
| --- | --- |
| [Front-end Specialist](../.github/agents/frontend-specialist.agent.md) | Manutenção e evolução técnica do front-end. |
| [UI/UX Specialist](../.github/agents/ui-ux-specialist.agent.md) | Usabilidade, acessibilidade e consistência visual. |
| [Code Reviewer](../.github/agents/code-reviewer.agent.md) | Revisão técnica somente de leitura. |
| [especialista-documentacao](../.github/agents/especialista-documentacao.agent.md) | Criação e revisão de documentação fiel ao código. |

O contexto anterior mencionava três agentes; a inspeção atual identificou também o especialista em documentação.

## Formulário de contato

**Implementado:** labels e campos obrigatórios; validação local; associação de erros com `aria-invalid` e `aria-describedby`; foco no primeiro campo inválido; região de status; textos PT-BR/EN; estilos de erro e regras responsivas. O botão acompanha a requisição, campos são desabilitados durante o envio, e uma referência impede submissões simultâneas na mesma instância montada. Sucesso HTTP limpa o formulário e o telefone; falhas HTTP e de rede preservam os dados enquanto o componente permanece montado.

**Validado anteriormente, conforme histórico da tarefa:** build e cenários simulados do formulário. Esses resultados não foram reproduzidos nesta atualização documental e não comprovam entrega ao Formspree.

**Auditado:** o código foi revisto quanto a privacidade, ciclo de requisição, acessibilidade e integrações. A auditoria não substitui testes.

**Pendente ou não verificado:** envio real autorizado e confirmação de entrega; teste completo com leitor de tela; foco após sucesso/erro; comportamento ao trocar de rota durante envio e diante de espera prolongada; localização completa do seletor de país. Ver [FORM-01 a FORM-04](ROADMAP.md).

## WhatsApp

**Implementado no código:** modal e mensagem personalizada em PT-BR/EN; abertura direta nas opções de pular e enviar detalhes; campos limpos ao fechar; aviso com preservação dos dados se o pop-up for bloqueado. O diálogo associa o título, gerencia o foco e permite Escape; a opção de pular informa que pode incluir o assunto preenchido. Não há novas gravações `wh_leads`, eventos de WhatsApp no `dataLayer` ou requisição ao webhook nesse fluxo.

**Implementado no código:** foco alternativo no botão de voltar ao topo ou, se ausente, no botão inicial do cabeçalho; banner de cookies adiado enquanto o modal estiver aberto, sem descartar preferências em edição.

**Validado localmente:** build e teste automatizado em Chrome headless com dados fictícios, abertura simulada e serviços externos bloqueados; foco normal e alternativo, Escape, bloqueios repetidos, banner adiado, preferências e tamanhos selecionados foram verificados. Isso não comprova anúncios por leitores de tela, funcionamento em todos os dispositivos, abertura efetiva do WhatsApp, envio ou entrega. [PRIV-02](ROADMAP.md) permanece em revisão.

## Principais riscos e pendências

- A política de privacidade não descreve adequadamente Formspree, WhatsApp e armazenamento local; retenção e práticas externas não foram confirmadas. Dados históricos de WhatsApp podem continuar em navegadores ou destinos anteriores.
- O formulário não define timeout e a trava é local à instância; mudança de rota durante uma requisição exige avaliação.
- Depoimentos usam imagens de um serviço externo; autenticidade e autorização dos textos, nomes e imagens precisam de confirmação.
- Metadados usam títulos diferentes do posicionamento informado; a imagem Open Graph declara dimensões diferentes do arquivo referenciado.
- Falta validação completa de acessibilidade, resposta 404, Lighthouse, links e conteúdo dos projetos. Há regras CSS de movimento reduzido, mas as animações em JavaScript também precisam ser verificadas.
- Não há scripts formais de lint ou testes no `package.json`; o lockfile é ignorado pelo Git. Consulte [roadmap](ROADMAP.md).

Nenhuma garantia de conformidade legal, segurança integral ou desempenho é estabelecida por esta documentação.
