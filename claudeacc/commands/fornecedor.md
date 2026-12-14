---
description: Cadastrar a sua operação de acesso
argument-hint: ""
allowed-tools: Bash(node:*)
---

Rode pela ferramenta Bash:

`node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" operador`

Regras para você (o modelo):

1. Mostre a saída EXATAMENTE como veio, linha por linha, sem resumir, sem traduzir e sem acrescentar nada.
2. A linha que começa com `PROXIMO:` é protocolo só para você, não é texto para a pessoa: não a mostre. Ela diz qual subcomando rodar depois e quais dados faltam.
3. Quando a saída pedir um dado (nome, WhatsApp, nível, quanto ceder), pergunte à pessoa SÓ aquele dado, numa frase curta. Com a resposta, rode de novo `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs"` com o subcomando e as opções da linha `PROXIMO:`, trocando cada `<...>` pelo valor, entre aspas.
4. NUNCA peça no chat credencial de acesso, token, chave de operador nem o código de conexão da conta. O único código que se pede no chat é o de 6 números que chega no e-mail, quando a saída pedir.
5. Se o comando der erro, mostre só a saída dele, como veio.
