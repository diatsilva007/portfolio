# Instruções do GitHub Copilot — Portfólio

## Contexto e forma de trabalho

- Este é um portfólio profissional existente e publicado. Inspecione os arquivos relevantes antes de propor ou implementar alterações.
- Respeite a stack atual: React 18, JavaScript/JSX, Vite, React Router e as bibliotecas já utilizadas. Confirme a implementação e os scripts no repositório, pois podem mudar.
- Preserve a organização existente e faça alterações pequenas, coesas e fáceis de revisar. Não proponha migrações ou abstrações complexas sem necessidade demonstrada.
- Analise impactos e preserve funcionalidades existentes. Se uma alteração exigir remover comportamento ou causar incompatibilidade, explique o impacto e obtenha aprovação.
- Prefira código legível, reutilizável e consistente com os padrões adequados do projeto. Evite duplicação de lógica.
- Não instale dependências nem remova bibliotecas sem justificativa técnica e avaliação de impacto.

## Identidade, conteúdo e internacionalização

- Preserve a identidade visual de tema escuro com detalhes em ciano, salvo solicitação explícita.
- Escreva conteúdo profissional claro e verificável. Não invente experiências, qualificações, clientes, depoimentos, resultados, projetos ou funcionalidades.
- Mantenha português brasileiro e inglês consistentes, usando a estrutura de i18n e as traduções existentes. Ao alterar textos ou interfaces, considere ambos os idiomas, inclusive mensagens de erro e acessibilidade.

## Interface e acessibilidade

- Considere responsividade em diferentes tamanhos de tela e preserve a navegação existente.
- Use HTML semântico, rótulos associados aos campos, foco visível, navegação por teclado e mensagens compreensíveis.
- Respeite a preferência por movimento reduzido, inclusive em animações controladas por JavaScript. Avalie contraste e textos alternativos conforme o contexto.
- Preserve uma experiência clara para estados de carregamento, vazio, sucesso e erro quando aplicáveis.

## Segurança, privacidade e integrações

- Valide entradas nas fronteiras disponíveis; validação no navegador não substitui validação no servidor ou no serviço responsável.
- Não exponha segredos, credenciais ou dados pessoais em código, logs, documentação ou respostas. Variáveis `VITE_` são acessíveis no frontend e não devem conter segredos.
- Minimize coleta, armazenamento e envio de dados. Ao alterar integrações, persistência ou consentimento, confira os fluxos efetivos e a política de privacidade; não afirme conformidade sem evidências.
- Em formulários e integrações externas, trate carregamento, sucesso e erro conforme o resultado real da operação. Não esconda falhas nem faça envios reais de teste sem autorização.
- Não presuma que controles de segurança ou serviços estejam ativos apenas porque são mencionados na documentação; confira código e configuração aplicáveis.

## SEO, desempenho e deploy

- Preserve rotas, metadados, acessibilidade de conteúdo e compatibilidade com a configuração de deploy existente. Avalie o impacto de mudanças em URLs, canonical, sitemap e compartilhamento social.
- Considere carregamento de imagens, recursos externos e animações; meça antes de afirmar ganhos ou regressões de desempenho.
- Evite dependências e complexidade adicionais quando as ferramentas existentes atenderem à necessidade.

## Verificação e comunicação

- Descubra os comandos disponíveis no `package.json` e execute as verificações pertinentes ao escopo, quando possível. Não afirme que testes, acessibilidade ou desempenho foram validados sem evidência.
- Atualize a documentação diretamente relacionada quando o comportamento mudar.
- Ao concluir, informe alterações, verificações realizadas, resultados e limitações. Diferencie o que foi confirmado do que precisa de validação.
