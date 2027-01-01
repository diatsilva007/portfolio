# Portfólio pessoal — Diogo Ataide

Portfólio de [Diogo Ataide](https://github.com/diatsilva007) com apresentação profissional, projetos, serviços e formas de contato.

O endereço indicado no projeto é [diogoataide.dev](https://www.diogoataide.dev/). A disponibilidade da versão publicada não foi verificada nesta revisão.

![Demonstração atual do portfólio: apresentação, serviços, projetos e sobre](../docs/README%20files/portfolio-atual.gif)

## Funcionalidades

- Página inicial com apresentação, serviços, projetos, depoimentos e contato.
- Páginas de apresentação, serviços de desenvolvimento e política de privacidade.
- Seleção de idioma português ou inglês, com preferência salva no navegador.
- Carrossel de projetos, animações e opções de download de currículo em português e inglês.
- Formulário de contato enviado ao Formspree e botão para iniciar uma conversa pelo WhatsApp.
- Banner de preferências de cookies e metadados de SEO atualizados por rota e idioma.

O widget Tawk.to está comentado no HTML e não deve ser considerado um chat ativo. As opções de analytics e marketing do banner são pontos de integração: o código atual não carrega essas ferramentas ao selecioná-las.

## Tecnologias

- React 18, React Router e Vite.
- JavaScript, JSX e CSS.
- i18next e react-i18next para traduções.
- Framer Motion e AOS para animações; Swiper para o carrossel.
- DOMPurify para sanitização do HTML usado no rodapé.

O projeto também carrega recursos externos, incluindo ícones e partículas, a partir de CDNs.

## Estrutura

- [`src/App.jsx`](../src/App.jsx): rotas e composição das páginas.
- [`src/components/`](../src/components/): seções e componentes da interface.
- [`src/pages/`](../src/pages/): páginas de serviços, apresentação e privacidade.
- [`src/css/`](../src/css/): estilos.
- [`translations/`](../translations/): textos em português e inglês.
- [`public/`](../public/): arquivos públicos, incluindo imagens e currículos.
- [`img/`](../img/) e [`js/`](../js/): imagens e scripts existentes no repositório, incluindo arquivos legados.
- [`scripts/`](../scripts/): script demonstrativo de formatação de mensagem para WhatsApp.

## Executar localmente

É necessário ter Node.js e npm instalados. O Vite usado no projeto requer Node.js 18.x ou 20.0.0 e versões posteriores; confira também os requisitos das demais dependências.

Na raiz do repositório:

```bash
npm install
npm run dev
```

Abra a URL apresentada pelo Vite, normalmente `http://localhost:5173`. Não é necessário configurar variáveis de ambiente para iniciar a interface.

Para gerar e visualizar o build local:

```bash
npm run build
npm run preview
```

O build é gerado em `dist/`. O preview não substitui uma verificação no ambiente de hospedagem.

## Configuração e integrações

| Item | Comportamento atual |
| --- | --- |
| Formspree | O endereço do formulário está definido diretamente no componente de contato. O envio depende do serviço externo e da configuração da conta. |
| WhatsApp | A mensagem é preparada no navegador e a abertura é tentada diretamente; o código atual não envia dados a webhook. |
| `VITE_FORMSPREE_FORM_ID` | Aparece em `.env.example`, mas não é lida pelo código atual; defini-la não altera o destino do formulário. |

Variáveis `VITE_` são expostas ao código executado no navegador: não coloque segredos nelas. Para testar contato ou WhatsApp, confirme antes o destino, pois as ações podem enviar informações a serviços externos.

O arquivo [`vercel.json`](../vercel.json) contém redirecionamento de `/index.html` para `/` e uma regra de reescrita para a aplicação. Isso não comprova o estado atual do deploy nem valida a configuração de outros provedores. Em outra hospedagem, configure o atendimento das rotas da aplicação conforme a plataforma.

## Verificações

O `package.json` disponibiliza `dev`, `build` e `preview`; não há scripts de lint ou de testes automatizados configurados.

O comando abaixo imprime exemplos de formatação de mensagens:

```bash
node scripts/whatsapp-format-test.mjs
```

Trata-se de um script demonstrativo, sem asserções, que mantém sua própria implementação de formatação; sua saída não comprova o funcionamento do componente da interface.

Para verificar o modal com dados fictícios, execute na raiz do projeto:

```bash
node scripts/whatsapp-modal-test.mjs
```

Esse teste requer Node.js 22 ou posterior e Chrome/Chromium; se necessário, indique o executável pela variável `CHROME_PATH`. Ele usa um perfil temporário, bloqueia destinos externos e simula a abertura do WhatsApp. Inclui casos de retorno alternativo de foco e interação com o banner de cookies. Não substitui testes manuais, com leitores de tela ou a verificação de abertura real.

## Documentação do projeto

- [Estado do projeto](../docs/PROJECT_STATUS.md)
- [Roadmap](../docs/ROADMAP.md)
- [Histórico de alterações](../docs/CHANGELOG.md)
- [Segurança e privacidade](../docs/SECURITY-PRIVACY.md)
- [Arquitetura](../docs/ARCHITECTURE.md)

## Privacidade e limitações

- O formulário tenta enviar os dados informados ao Formspree. O fluxo atual do WhatsApp inclui na URL a mensagem preparada, sem novas gravações de leads ou envio a webhook. Registros antigos eventualmente existentes não são excluídos automaticamente; revise sua retenção e tratamento.
- O banner salva preferências no navegador, mas recursos externos já são carregados pelo HTML. As preferências e a [política de privacidade](../src/pages/PrivacyPolicy.jsx) devem ser revisadas em conjunto com os serviços efetivamente utilizados.
- A configuração do Vite define alguns cabeçalhos para o servidor de desenvolvimento; não é evidência de que estejam presentes na hospedagem. O [guia de segurança](SECURITY.md) contém recomendações e afirmações que precisam de revisão antes de serem consideradas controles implantados.
- Funcionalidade, acessibilidade e comportamento em dispositivos e integrações externas devem ser verificados no ambiente de destino; não há garantia de cobertura automatizada.

## Contribuições

Sugestões e correções podem ser enviadas por issue ou pull request. Descreva o objetivo e as verificações realizadas.

Autoria: [Diogo Ataide](https://github.com/diatsilva007) · [LinkedIn](https://www.linkedin.com/in/diatsilva/)
