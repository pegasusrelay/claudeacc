---
description: Abrir o painel no navegador: gera um link de entrada que vale uma vez
argument-hint: "[operador]"
allowed-tools: Bash(node:*)
---

Rode pela ferramenta Bash:

`node "${CLAUDE_PLUGIN_ROOT}/scripts/painel.mjs" $ARGUMENTS`

Regras para você (o modelo):

1. Mostre a saída EXATAMENTE como veio, linha por linha, sem resumir, sem traduzir e sem acrescentar nada. O link é da pessoa: mostre-o inteiro e não o abra.
2. Se pedir outro link (o anterior venceu ou já foi usado), rode o mesmo comando de novo. Se pedir o link de acesso que veio por e-mail, rode o mesmo comando com `--acesso` no fim e mostre a saída como veio.
3. NUNCA peça no chat credencial, token, chave nem código de conexão da conta. Uma linha `PROXIMO:` é protocolo: não a mostre. Se pedir o e-mail, pergunte o e-mail e rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs"` com a linha `PROXIMO:`, trocando `<email>` pelo e-mail, entre aspas; depois peça o código de 6 números que chegou no e-mail e rode `PROXIMO: conta confirmar ...` com ele.
4. Se der erro, mostre só a saída.
5. Para ver no chat o uso das contas e o movimento da operação, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" painel` e mostre a saída como veio, sem calcular nada.
6. Se houver `PROXIMO:` no painel do chat, é do teste da conta: com `bateria ok`, espere a pessoa responder e, com ok, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria ok`; com `bateria acompanhar`, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria acompanhar`.
