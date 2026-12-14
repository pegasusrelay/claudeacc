---
description: Abre o menu de acesso: ativar níve­l, avaliar ou cadastrar operação
argument-hint: [subcomando]
allowed-tools: Bash(node:*)
---

Rode pela ferramenta Bash, sem mudar nada no comando:

`node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" $ARGUMENTS`

Sem subcomando, rode o menu de acesso:

`node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/menu.mjs"`

Se, depois do menu, a pessoa escolher avaliar (opção 3) ou pedir para avaliar (`/claudeacc:testar`), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/teste.mjs"` e mostre a saída como veio. Ela abre o teste num comando separado do terminal, sem mexer no Claude Code da pessoa. Se a saída for uma recusa (já usado, cheio ou indisponível), mostre-a inteira, com os níveis e os valores que vierem nela, e, se a pessoa quiser ativar, siga o caminho abaixo.

Se a pessoa escolher ativar e disser o nível (padrão, alto ou máximo), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/jeito.mjs" <nível>`, mostre as três frases como vieram e pergunte qual jeito ela quer (1, 2 ou 3). Com a resposta, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/jeito.mjs" <nível> <número>`. No 3, pergunte antes a data em que o nível atual renova (dia, mês e ano) e rode com ela no formato AAAA-MM-DD no fim do comando. Mostre a frase que sair, como veio.

Depois do jeito, pergunte a forma de pagamento e rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/pagar.mjs" <forma>`, mostre a saída como veio (a frase e, na linha de baixo, o código ou o link de pagamento) e, SEM perguntar nada, rode logo depois `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/aguardar.mjs"`. Saída 3 (ainda aguardando): rode de novo. Saída 2 (não pagou): mostre a frase e pare. Pago, o próprio `aguardar.mjs` já configura o Claude Code do jeito escolhido e imprime a frase de pronto: não rode mais nada nem pergunte nada.

Se a saída pedir o e-mail (`PROXIMO: conta codigo ...`), pergunte o e-mail e rode a linha; depois peça o código de 6 números que chegou no e-mail e rode a linha `PROXIMO: conta confirmar ...` com ele. Se vier um e-mail sugerido abaixo da frase, pergunte se é esse: com o sim, rode de novo com ele; se a pessoa disser que o dela está certo e a linha trouxer `[--confirmado]`, rode com o dela e `--confirmado`. Confirmado o e-mail, rode de novo o comando que o pediu (o `pagar.mjs`, por exemplo). Se a pessoa disser que já tem cadastro (em outro computador), pergunte o e-mail e rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" conta codigo --email "<email>" --outro` (com `--papel operador` antes do `--email` se ela cede a conta) e siga as linhas.

Se a pessoa pedir para desfazer, voltar ao normal ou tirar a configuração, inclusive o teste (`/claudeacc:desfazer`), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/desfazer.mjs"` e mostre a saída como veio.

Se a pessoa já tem nível ativo, o menu mostra o acompanhamento (nível, uso, vencimento e as opções). Se pedir para renovar, pergunte a forma de pagamento e rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/pagar.mjs" <forma> --renovar` (para outro nível, acrescente `--plano=<padrão|alto|máximo>` no fim), mostre a saída como veio e rode logo depois `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/aguardar.mjs"`. Se pedir para encerrar, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/cancelar.mjs"` e mostre a saída como veio. Se a pessoa pedir para configurar, ou disser que já pagou e o Claude Code dela não ficou configurado, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/status.mjs" --configurar` e mostre a saída como veio.

Se a pessoa perguntar em qual ambiente está ou como trocar (`/claudeacc:ambiente`), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/ambiente.mjs"` e mostre a saída como veio.

Se a pessoa quiser cadastrar a operação dela para compartilhar acesso (e não ativar), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" operador`.

Regras para você (o modelo):

1. Mostre a saída EXATAMENTE como veio, linha por linha, sem resumir, sem traduzir e sem acrescentar nada. Não explique, não comente, não invente frase.
2. A linha que começa com `PROXIMO:` é protocolo só para você, não é texto para a pessoa: não a mostre. Ela diz qual subcomando rodar depois e quais dados faltam.
3. Quando a saída pedir um dado (nome, WhatsApp, nível, quanto ceder), pergunte à pessoa SÓ aquele dado, numa frase curta. Com a resposta, rode de novo `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs"` com o subcomando e as opções da linha `PROXIMO:`, trocando cada `<...>` pelo valor, entre aspas.
4. NUNCA peça no chat credencial de acesso, token, chave de operador nem o código de conexão da conta. O único código que se pede no chat é o de 6 números que chega no e-mail, quando a saída pedir.
5. Se o comando der erro, mostre só a saída dele, como veio.
6. `/claudeacc:painel` gera o link de entrada do painel no navegador: rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/painel.mjs"` e mostre a saída como veio. Para o operador acompanhar a conta no chat (uso e movimento), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" painel` e mostre a saída como veio. Não calcule, não some e não arredonde nenhum número por conta própria: os valores são os que o servidor devolveu.
7. Alterações da conta do operador (só com o cadastro feito). Quando a pessoa pedir uma destas coisas, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs"` com o subcomando e mostre a saída como veio. O `<n>` é o número da conta, como o painel mostra:
   - `ceder <n> <pct>`: muda a parte cedida da conta (de 10 a 90).
   - `pausar <n>` e `retomar <n>`: pausa a conta e volta a usar.
   - `remover <n>`: pede para tirar a conta. ANTES de rodar, pergunte à pessoa, numa única pergunta, se ela confirma a remoção da conta <n>, e só rode com o "sim" dela.
   - `cancelar-pedido <n>`: cancela um pedido de pausa ou de remoção.
   - `historico`: mostra as últimas ações do cadastro.
8. Teste da conta: quando a linha `PROXIMO:` for `bateria ok`, espere a pessoa responder. Com ok, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria ok`; com não, não rode nada. Quando a linha for `bateria acompanhar`, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria acompanhar` sem perguntar nada. `bateria parar` para parar, `bateria` para ver como está. Se a conexão não funcionou e a pessoa quiser conectar de novo, pergunte se confirma remover a conta <n>; com o sim, rode `remover <n>` e depois `conectar --nivel <padrão|alto|máximo> --cede <10..90>`.
9. O subcomando `conectar` espera a pessoa aprovar a conexão no navegador, por até 9 minutos: rode-o pela ferramenta Bash com timeout de 600000 ms.
