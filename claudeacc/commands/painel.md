---
description: Abrir o painel no navegador: gera um link de entrada que vale uma vez
argument-hint: "[fornecedor]"
allowed-tools: Bash(node:*)
---

Rode pela ferramenta Bash, sem mudar nada no comando:

`node "${CLAUDE_PLUGIN_ROOT}/scripts/painel.mjs" $ARGUMENTS`

Regras para você (o modelo):

1. Mostre a saída EXATAMENTE como veio, linha por linha, sem resumir, sem traduzir e sem acrescentar nada. O link é da pessoa: mostre-o inteiro, como veio, e não o abra.
2. Se a pessoa pedir outro link (o anterior venceu ou já foi usado), rode o mesmo comando de novo.
3. NUNCA peça no chat chave Pix, credencial de acesso, token, chave de fornecedor nem o código de conexão da conta. Uma linha `PROXIMO:` é protocolo: não a mostre; pergunte o e-mail e siga as regras do `/claudeacc:start`.
4. Se o comando der erro, mostre só a saída dele, como veio.
5. Se a pessoa quiser ver no chat o uso das contas e os ganhos de fornecedor (e não abrir o painel), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" painel` e mostre a saída como veio, sem calcular nada.
