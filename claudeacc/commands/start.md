---
description: Abre o menu: comprar acesso, testar grátis ou cadastrar a sua conta de fornecedor
argument-hint: [subcomando]
allowed-tools: Bash(node:*)
---

Rode pela ferramenta Bash, sem mudar nada no comando:

`node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" $ARGUMENTS`

Sem subcomando (nada depois de `/claudeacc:start`), rode em vez disso o menu da compra, também sem mudar nada:

`node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/menu.mjs"`

Se, depois do menu, a pessoa escolher testar grátis (a opção 3) ou pedir para testar (`/claudeacc:testar`), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/teste.mjs"` e mostre a saída como veio. Ela abre o teste num comando separado do terminal, sem mexer no Claude Code da pessoa. Os pedidos sugeridos do menu são para a pessoa mandar nesse comando: não os faça aqui; se ela mandar aqui o pedido, rode de novo o `teste.mjs` e mostre a saída como veio. Se a saída for uma recusa (teste já usado, cheio ou indisponível), mostre-a inteira, com os planos e os preços que vierem nela, e, se a pessoa quiser contratar, siga o caminho de comprar abaixo. Quando a pessoa disser que o teste acabou, rode o menu de novo e siga o caminho de comprar: quem testou compra com o mesmo cadastro.

Se, depois do menu, a pessoa escolher comprar e disser o plano (pro, max ou ultra), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/jeito.mjs" <plano>`, mostre as três frases como vieram e pergunte qual jeito ela quer (1, 2 ou 3). Com a resposta, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/jeito.mjs" <plano> <número>`. No 3, pergunte antes a data em que o plano atual da Anthropic renova (dia, mês e ano) e rode com ela no formato AAAA-MM-DD no fim do comando. Mostre a frase que sair, como veio.

Depois do jeito, pergunte se paga por Pix ou cartão e rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/pagar.mjs" <pix|cartao>`; mostre a saída como veio (a frase e, na linha de baixo, o código ou o link de pagamento) e, SEM perguntar nada, rode logo depois `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/aguardar.mjs"`. Saída 3 (ainda aguardando): rode de novo. Saída 2 (não pagou): mostre a frase e pare. Pago, o próprio `aguardar.mjs` já configura o Claude Code do jeito escolhido e imprime a frase de pronto: não rode mais nada nem pergunte nada.

Se a saída pedir o e-mail (`PROXIMO: conta codigo ...`), pergunte o e-mail e rode a linha; depois peça o código de 6 números que chegou no e-mail e rode a linha `PROXIMO: conta confirmar ...` com ele. Se vier um e-mail sugerido abaixo da frase, pergunte se é esse: com o sim, rode de novo com ele; se a pessoa disser que o dela está certo e a linha trouxer `[--confirmado]`, rode com o dela e `--confirmado`. Confirmado o e-mail, rode de novo o comando que o pediu (o `pagar.mjs`, por exemplo). Se a pessoa disser que já tem cadastro (em outro computador), pergunte o e-mail e rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" conta codigo --email "<email>" --outro` (com `--papel fornecedor` antes do `--email` se ela cede a conta) e siga as linhas.

Se a pessoa pedir para desfazer, voltar ao normal ou tirar a configuração, inclusive a do teste grátis (`/claudeacc:desfazer`), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/desfazer.mjs"` e mostre a saída como veio.

Se a pessoa já tem plano pago, o menu mostra o acompanhamento (plano, uso, vencimento e as opções). Se pedir para renovar, pergunte se paga por Pix ou cartão e rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/pagar.mjs" <pix|cartao> --renovar` (para outro nível, acrescente `--plano=<pro|max|ultra>` no fim), mostre a saída como veio e rode logo depois `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/aguardar.mjs"`. Se pedir para cancelar, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/cancelar.mjs"` e mostre a saída como veio. Se a pessoa pedir para configurar, ou disser que já pagou e o Claude Code dela não ficou configurado, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/status.mjs" --configurar` e mostre a saída como veio.

Se a pessoa perguntar em qual ambiente está ou como trocar (`/claudeacc:ambiente`), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/ambiente.mjs"` e mostre a saída como veio.

Se, depois do menu, a pessoa disser que quer cadastrar a conta dela para ceder (e não comprar), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" fornecedor`.

Regras para você (o modelo):

1. Mostre a saída EXATAMENTE como veio, linha por linha, sem resumir, sem traduzir e sem acrescentar nada. Não explique, não comente, não invente frase.
2. A linha que começa com `PROXIMO:` é protocolo só para você, não é texto para a pessoa: não a mostre. Ela diz qual subcomando rodar depois e quais dados faltam (por exemplo `PROXIMO: cadastrar --nome <nome> --whatsapp <numero>`).
3. Quando a saída pedir um dado (nome, WhatsApp, nível, quanto ceder), pergunte à pessoa SÓ aquele dado, numa frase curta. Com a resposta, rode de novo `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs"` com o subcomando e as opções da linha `PROXIMO:`, trocando cada `<...>` pelo valor, entre aspas.
4. NUNCA peça no chat chave Pix, credencial de acesso, token, chave de fornecedor nem o código de conexão da conta. O único código que se pede no chat é o de 6 números que chega no e-mail, quando a saída pedir. Se a pessoa digitar uma chave Pix no chat, não a repita, não a use em comando e diga que a chave Pix se cadastra fora do chat: a pessoa digita /plugin configure claudeacc@claudeacc, preenche a opção Chave Pix e abre um novo chat.
5. Se o comando der erro, mostre só a saída dele, como veio.
6. `/claudeacc:painel` gera o link de entrada do painel no navegador: rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/painel.mjs"` e mostre a saída como veio. Para o fornecedor acompanhar a conta no chat (uso e ganhos), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" painel` e mostre a saída como veio. Não calcule, não some e não arredonde nenhum número por conta própria: os valores são os que o servidor devolveu. Quando a pessoa pedir para atualizar, rode o comando de novo.
7. Alterações da conta do fornecedor (só com o cadastro feito). Quando a pessoa pedir uma destas coisas, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs"` com o subcomando e mostre a saída como veio. O `<n>` é o número da conta, como o painel mostra:
   - `ceder <n> <pct>`: muda a parte cedida da conta (de 10 a 90).
   - `pausar <n>` e `retomar <n>`: pausa a conta (espera quem está usando sair) e volta a usar.
   - `remover <n>`: pede para tirar a conta (espera quem está usando sair). ANTES de rodar, pergunte à pessoa, numa única pergunta, se ela confirma a remoção da conta <n>, e só rode com o "sim" dela.
   - `cancelar-pedido <n>`: cancela um pedido de pausa ou de remoção que ainda espera.
   - `historico`: mostra as últimas ações do cadastro.
   - trocar a chave Pix: a pessoa troca fora do chat, em /plugin configure claudeacc@claudeacc (opção Chave Pix), e abre um novo chat; a chave nova segue sozinha. Nunca peça a chave no chat.
8. O teste da conta (o servidor mede a conta conectada antes de ela entrar em uso). Quando a linha `PROXIMO:` for `bateria ok`, a saída pediu um ok (para começar o teste ou para testar de novo): espere a pessoa responder. Com ok (ou sim), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria ok`; com não, não rode nada (a conta fica fora de uso até o teste). Quando a linha `PROXIMO:` for `bateria acompanhar`, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria acompanhar` sem perguntar nada e mostre a saída como veio; repita enquanto a linha continuar `bateria acompanhar`. A qualquer momento, se a pessoa pedir para parar o teste, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria parar`; para ver como ele está, `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria`. Se a saída disser que a conexão de uma conta não funcionou e a pessoa quiser conectar de novo, pergunte, numa única pergunta, se ela confirma remover a conta <n>; com o sim, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" remover <n>` e depois `conectar --nivel <pro|max|ultra> --cede <10..90>`, perguntando o nível e quanto ceder.
9. O subcomando `conectar` espera a pessoa aprovar a conexão no navegador, por até 9 minutos: rode-o pela ferramenta Bash com timeout de 600000 ms e espere ele terminar, sem rodar outro comando no meio.
