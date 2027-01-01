# Roadmap

**Atualização:** 31/12/2026. Prioridades expressam risco e impacto estimados, não garantem ausência de outros problemas. Referências relativas apontam para evidências ou áreas prováveis; a implementação deve ser precedida de nova análise.

**Status:** `TODO` a fazer; `IN_PROGRESS` em andamento; `IN_REVIEW` em revisão; `DONE` concluído com evidências; `BLOCKED` impedido. As melhorias de contato já existentes estão no [histórico](CHANGELOG.md); as tarefas abaixo tratam de lacunas ou validações adicionais.

## P0 — Crítica

Nenhuma tarefa classificada como P0 com as evidências disponíveis nesta inspeção. Isso não é uma garantia de ausência de vulnerabilidades críticas.

## P1 — Alta

### PRIV-01 — Inventariar e revisar privacidade

- **Prioridade / status:** P1 / TODO.
- **Descrição:** confirmar dados, finalidade, destinatários, retenção e direitos; revisar política, banner e eventual necessidade de orientação jurídica.
- **Arquivos:** [`PrivacyPolicy.jsx`](../src/pages/PrivacyPolicy.jsx), [`CookieConsent.jsx`](../src/components/CookieConsent.jsx), [SECURITY-PRIVACY.md](SECURITY-PRIVACY.md).
- **Conclusão:** fluxos e configurações externas confirmados com o responsável; textos PT-BR/EN e práticas coerentes com as decisões documentadas; pontos não confirmados explicitados.
- **Dependências:** validação das configurações de terceiros e decisões do responsável.

### PRIV-02 — Minimizar dados do WhatsApp

- **Prioridade / status:** P1 / IN_REVIEW.
- **Descrição:** o código atual deixou de gravar `wh_leads`, publicar eventos de WhatsApp no `dataLayer` e enviar dados a webhook; a abertura passou a ser direta, com aviso quando bloqueada. O modal recebeu retorno alternativo de foco, coordenação com o banner de cookies e esclarecimento do assunto ao pular. Registros históricos e a versão publicada ainda exigem verificação.
- **Arquivos:** [`WhatsAppFloat.jsx`](../src/components/WhatsAppFloat.jsx), [`whatsapp-modal-test.mjs`](../scripts/whatsapp-modal-test.mjs), [SECURITY-PRIVACY.md](SECURITY-PRIVACY.md).
- **Conclusão:** minimização e fluxos verificados; estratégia para retenção e exclusão dos dados históricos aprovada; versão publicada verificada quando houver deploy autorizado. No código atual, a remoção do webhook elimina a espera por essa requisição; o aviso e a recuperação de bloqueio de pop-up foram verificados por simulação. A validação com leitores de tela permanece pendente em A11Y-02.
- **Dependências:** decisões de PRIV-01.

### SEC-01 — Revisar controles e reporte de segurança

- **Prioridade / status:** P1 / TODO.
- **Descrição:** confrontar o guia existente com cabeçalhos, CSP, validação externa, vulnerabilidades e canal de reporte efetivos.
- **Arquivos:** [`.github/SECURITY.md`](../.github/SECURITY.md), [`vite.config.js`](../vite.config.js), [`index.html`](../index.html).
- **Conclusão:** alegações corrigidas conforme evidências atuais; canal de reporte definido pelo responsável; controles de produção verificados sem expor segredos.
- **Dependências:** acesso autorizado à hospedagem e aos serviços, quando necessário.

### FORM-01 — Avaliar envio durante mudança de rota

- **Prioridade / status:** P1 / TODO.
- **Descrição:** examinar perda de estado e possibilidade de outra requisição quando o componente é desmontado e remontado.
- **Arquivos:** [`ContactSection.jsx`](../src/components/ContactSection.jsx), [`App.jsx`](../src/App.jsx).
- **Conclusão:** cenário reproduzido com rede simulada; comportamento escolhido e testado; risco de duplicidade e resultado desconhecido comunicado sem prometer idempotência inexistente.
- **Dependências:** nenhuma.

### FORM-02 — Definir recuperação para espera prolongada

- **Prioridade / status:** P1 / TODO.
- **Descrição:** avaliar timeout, cancelamento e recuperação preservando os dados; não reenviar automaticamente uma mensagem com resultado desconhecido.
- **Arquivos:** [`ContactSection.jsx`](../src/components/ContactSection.jsx), [`LoadButton.jsx`](../src/components/LoadButton.jsx), [`translations/`](../translations/).
- **Conclusão:** espera prolongada e falhas cobertas por simulações; campos recuperáveis e mensagem clara em PT-BR/EN; cancelamento não é tratado como prova de não entrega.
- **Dependências:** definição de comportamento compatível com FORM-01.

### CONTENT-01 — Confirmar depoimentos e imagens

- **Prioridade / status:** P1 / TODO.
- **Descrição:** verificar autenticidade dos depoimentos e autorização de nomes e imagens antes de apresentá-los como reais.
- **Arquivos:** [`TestimonialsSection.jsx`](../src/components/TestimonialsSection.jsx), [`translations/`](../translations/).
- **Conclusão:** responsável confirma evidências e permissões, ou define tratamento apropriado para conteúdo não comprovado.
- **Dependências:** confirmação do responsável e, quando aplicável, das pessoas envolvidas.

## P2 — Intermediária

### FORM-03 — Validar acessibilidade do contato

- **Prioridade / status:** P2 / TODO.
- **Descrição:** testar labels, erros, anúncios, foco antes e após respostas, teclado e seletor de país em PT-BR/EN com tecnologias assistivas.
- **Arquivos:** [`ContactSection.jsx`](../src/components/ContactSection.jsx), [`ContactSection.css`](../src/components/ContactSection.css), [`accessibility.css`](../src/css/accessibility.css).
- **Conclusão:** cenários e combinações de navegador/leitor registrados; falhas reproduzidas e corrigidas ou acompanhadas; sem considerar inspeção visual como teste de leitor.
- **Dependências:** considerar os comportamentos definidos em FORM-01 e FORM-02.

### FORM-04 — Verificar integração real do contato

- **Prioridade / status:** P2 / TODO.
- **Descrição:** confirmar configuração, resposta e entrega do Formspree em ambiente e condições autorizados.
- **Arquivos:** [`ContactSection.jsx`](../src/components/ContactSection.jsx), [SECURITY-PRIVACY.md](SECURITY-PRIVACY.md).
- **Conclusão:** autorização explícita e destino de teste confirmados; resultado registrado sem dados pessoais; entrega distinguida de resposta HTTP.
- **Dependências:** acesso e autorização do responsável pelo serviço; não realizar envio real sem autorização.

### A11Y-01 — Revisar projetos e navegação

- **Prioridade / status:** P2 / TODO.
- **Descrição:** avaliar teclado, nomes acessíveis e interação dos cards, landmarks e hierarquia de títulos em todas as rotas.
- **Observação:** a prioridade poderá ser elevada para P1 caso os testes confirmem uma barreira relevante de navegação por teclado.
- **Arquivos:** [`PortfolioSection.jsx`](../src/components/PortfolioSection.jsx), [`App.jsx`](../src/App.jsx), [`index.html`](../index.html).
- **Conclusão:** avaliação documentada com teclado e tecnologias assistivas; problemas encontrados tratados e verificados.
- **Dependências:** nenhuma.

### A11Y-02 — Revisar diálogos e movimento

- **Prioridade / status:** P2 / TODO.
- **Descrição:** avaliar abertura, fechamento, foco e interação de diálogos; conferir preferência de movimento reduzido em CSS e animações JavaScript.
- **Arquivos:** [`WhatsAppFloat.jsx`](../src/components/WhatsAppFloat.jsx), [`CookieConsent.jsx`](../src/components/CookieConsent.jsx), [`accessibility.css`](../src/css/accessibility.css), [`PortfolioSection.jsx`](../src/components/PortfolioSection.jsx).
- **Conclusão:** fluxos de teclado e foco verificados; movimentos com preferência reduzida testados nas bibliotecas usadas.
- **Dependências:** nenhuma.

### SEO-01 — Validar SEO, imagem social e 404

- **Prioridade / status:** P2 / TODO.
- **Descrição:** revisar metadados por rota e idioma, indexação, canonical, resposta para URL inexistente e dimensões Open Graph.
- **Arquivos:** [`Seo.jsx`](../src/components/Seo.jsx), [`index.html`](../index.html), [`vercel.json`](../vercel.json), [`sitemap.xml`](../public/sitemap.xml).
- **Conclusão:** dimensões e metadados coerentes; respostas e compartilhamento verificados na hospedagem; limitações de renderização para robôs registradas.
- **Dependências:** acesso ao ambiente de deploy e definição de posicionamento em CONTENT-02.

### PERF-01 — Medir antes de otimizar

- **Prioridade / status:** P2 / TODO.
- **Descrição:** avaliar carregamento, tamanho de imagens e recursos externos com Lighthouse e, quando disponíveis, métricas reais.
- **Arquivos:** [`index.html`](../index.html), [`public/img/`](../public/img/), [`PortfolioSection.jsx`](../src/components/PortfolioSection.jsx).
- **Conclusão:** ambiente, condições e resultados registrados; melhorias priorizadas por medição e verificadas novamente.
- **Dependências:** ambiente representativo; não inventar métricas.

### QUAL-01 — Avaliar testes, lint e lockfile

- **Prioridade / status:** P2 / TODO.
- **Descrição:** avaliar proteção de fluxos críticos, scripts formais e estratégia de lockfile atualmente ignorado.
- **Arquivos:** [`package.json`](../package.json), [`.gitignore`](../.gitignore), [`scripts/whatsapp-format-test.mjs`](../scripts/whatsapp-format-test.mjs).
- **Conclusão:** decisões documentadas; verificações proporcionais ao projeto e cobertura dos comportamentos alterados; dependências só alteradas com justificativa.
- **Dependências:** nenhuma.

### QUAL-02 — Avaliar manutenção de estilos e WhatsApp

- **Prioridade / status:** P2 / TODO.
- **Descrição:** examinar responsabilidades do componente WhatsApp e o CSS global de 96.304 bytes, sem presumir que tamanho isolado seja gargalo.
- **Arquivos:** [`WhatsAppFloat.jsx`](../src/components/WhatsAppFloat.jsx), [`style.css`](../src/css/style.css).
- **Conclusão:** responsabilidades e riscos mapeados; eventuais extrações pequenas justificadas e verificadas contra regressões.
- **Dependências:** alinhar alterações de WhatsApp com PRIV-02.

### QUAL-03 — Revisar dependências

- **Prioridade / status:** P2 / TODO.
- **Descrição:** verificar uso, compatibilidade e avisos das dependências, sem remover pacotes apenas por suposição.
- **Arquivos:** [`package.json`](../package.json), [`vite.config.js`](../vite.config.js).
- **Conclusão:** achados e fontes registrados; qualquer alteração proposta com impacto, justificativa e validação.
- **Dependências:** considerar decisão de lockfile em QUAL-01.

### CONTENT-02 — Revisar posicionamento e projetos

- **Prioridade / status:** P2 / TODO.
- **Descrição:** alinhar conteúdo ao posicionamento informado de Desenvolvedor de Software Júnior; conferir links, tecnologias, descrições e distinguir estudos, protótipos ou simulações quando comprovados.
- **Arquivos:** [`PortfolioSection.jsx`](../src/components/PortfolioSection.jsx), [`translations/`](../translations/), [`Seo.jsx`](../src/components/Seo.jsx), [`index.html`](../index.html).
- **Conclusão:** projetos priorizados com fatos confirmados pelo responsável; links e descrições verificados; PT-BR/EN coerentes, sem inventar experiências.
- **Dependências:** confirmação do responsável sobre projetos e afirmações profissionais.

## P3 — Complementar

### UX-01 — Refinar consistência visual

- **Prioridade / status:** P3 / TODO.
- **Descrição:** avaliar tipografia, espaçamento, responsividade e consistência preservando tema escuro e ciano.
- **Arquivos:** [`src/css/`](../src/css/), [`src/components/`](../src/components/).
- **Conclusão:** propostas justificadas por problemas observados, avaliadas em diferentes tamanhos e sem prejudicar acessibilidade.
- **Dependências:** considerar resultados de A11Y-01, A11Y-02 e PERF-01.
