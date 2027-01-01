# Histórico de alterações

As datas das entradas com commits são datas dos commits locais inspecionados, não datas comprovadas de publicação. Outras alterações locais são identificadas como tal. O histórico é seletivo; o estado atual deve ser conferido no código e em [PROJECT_STATUS.md](PROJECT_STATUS.md).

## 2026-12-08

- Atualização de conteúdo e apresentação do projeto Saborê no portfólio. Evidências: commits `785a0c6` e `3ded1f7`.

## 2026-12-28

- Inclusão de gerenciamento de SEO por rota e idioma e redirecionamento de `/index.html`; atualização posterior de títulos e descrições. Evidências: commits `1eb4912`, `f4de4c6` e `c273698`.

## 2026-12-31

- Evolução visual e responsiva do formulário, validação local, labels, mensagens associadas aos campos, estados ARIA e foco no primeiro erro. Evidências no código atual e nos commits `8ca1f07` e `3e37567`.
- Inclusão de textos de labels e validação em português e inglês. Evidência: commit `3045593` e arquivos de tradução atuais.
- Controle de carregamento ligado à requisição, trava por instância, campos desabilitados, limpeza imediata após sucesso e preservação dos dados em falhas HTTP ou de rede. O botão passou a receber estado e texto de carregamento; mensagens de status foram ampliadas em ambos os idiomas. Evidências: commits `70076c4`, `33fdea0` e `06b77c2`, além do código atual.
- Alteração local: simplificação do WhatsApp, removendo novas gravações de leads, eventos de WhatsApp no `dataLayer`, coleta de metadados e envio a webhook. O modal mantém as opções e idiomas, limpa os campos ao fechar e avisa quando a abertura é bloqueada. O build e cenários com Chrome headless foram verificados localmente, com abertura interceptada e sem requisições externas; isso não comprova envio ou entrega. Registros antigos não são excluídos automaticamente.
- Alteração local: título acessível, foco dentro do diálogo, Escape e restauração de foco; novo alerta por tentativa bloqueada; esclarecimento em PT-BR/EN de que o assunto pode ser incluído ao pular; rolagem em telas baixas. Adicionado teste automatizado do modal em Chrome headless com abertura simulada. O build e esse teste passaram; leitores de tela e abertura real não foram testados.
- Alteração local: retorno de foco ao botão de voltar ao topo ou ao botão inicial do cabeçalho quando o acionador original não está disponível. O banner de cookies aguarda o fechamento do modal e mantém as preferências em edição; seus estilos reservam espaço para o botão flutuante. Cenários automatizados de foco, banner e consentimento foram ampliados; não substituem validação manual ou com leitor de tela.

Conforme o histórico da tarefa, o build e cenários simulados foram validados anteriormente. Não há aqui registro reproduzível dessa execução; ela não foi repetida nesta atualização documental. Envio real ao Formspree, teste completo com leitor de tela, navegação durante envio e recuperação de espera prolongada permanecem não comprovados.

## Documentação atual

Em 31/12/2026, foi registrada a presente organização documental: estado, arquitetura, privacidade e segurança, histórico e roadmap. Ela não altera funcionalidades nem significa que as tarefas pendentes foram implementadas.
