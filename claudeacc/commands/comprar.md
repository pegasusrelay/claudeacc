---
description: Comprar acesso
argument-hint: ""
allowed-tools: Bash(node:*)
---

Rode pela ferramenta Bash, sem mudar nada no comando:

`node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/menu.mjs"`

Regras para você (o modelo):

1. Mostre a saída EXATAMENTE como veio, linha por linha, sem resumir, sem traduzir e sem acrescentar nada. Não explique, não comente, não invente frase.
2. A linha que começa com `PROXIMO:` é protocolo só para você, não é texto para a pessoa: não a mostre. Ela diz qual subcomando rodar depois e quais dados faltam (por exemplo `PROXIMO: cadastrar --nome <nome> --whatsapp <numero>`).
3. Quando a saída pedir um dado (nome, WhatsApp, nível, quanto ceder), pergunte à pessoa SÓ aquele dado, numa frase curta. Com a resposta, rode de novo `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs"` com o subcomando e as opções da linha `PROXIMO:`, trocando cada `<...>` pelo valor, entre aspas.
4. NUNCA peça no chat chave Pix, credencial de acesso, token, chave de fornecedor nem código de confirmação. Se a pessoa digitar uma chave Pix no chat, não a repita, não a use em comando e diga que a chave Pix se cadastra na opção "pix" do pacote (configurações do pacote), fora do chat.
5. Se o comando der erro, mostre só a saída dele, como veio.
6. Se a pessoa escolher testar grátis (a opção 3), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/teste.mjs"` e siga as regras do `/claudeacc:testar`: a saída como veio, o pedido de teste vai no comando separado que ela indica, e a recusa aparece inteira, com os planos.
