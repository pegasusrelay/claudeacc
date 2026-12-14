---
description: Cadastrar a sua conta de fornecedor
argument-hint: ""
allowed-tools: Bash(node:*)
---

Rode pela ferramenta Bash, sem mudar nada no comando:

`node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" fornecedor`

Regras para você (o modelo):

1. Mostre a saída EXATAMENTE como veio, linha por linha, sem resumir, sem traduzir e sem acrescentar nada. Não explique, não comente, não invente frase.
2. A linha que começa com `PROXIMO:` é protocolo só para você, não é texto para a pessoa: não a mostre. Ela diz qual subcomando rodar depois e quais dados faltam (por exemplo `PROXIMO: cadastrar --nome <nome> --whatsapp <numero>`).
3. Quando a saída pedir um dado (nome, WhatsApp, nível, quanto ceder), pergunte à pessoa SÓ aquele dado, numa frase curta. Com a resposta, rode de novo `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs"` com o subcomando e as opções da linha `PROXIMO:`, trocando cada `<...>` pelo valor, entre aspas.
4. NUNCA peça no chat chave Pix, credencial de acesso, token, chave de fornecedor nem o código de conexão da conta. O único código que se pede no chat é o de 6 números que chega no e-mail, quando a saída pedir. Se a pessoa digitar uma chave Pix no chat, não a repita, não a use em comando e diga que a chave Pix se cadastra na opção "pix" do pacote (configurações do pacote), fora do chat.
5. Se o comando der erro, mostre só a saída dele, como veio.
6. O e-mail e o código de 6 números seguem as linhas `PROXIMO: conta ...` como os outros dados. Se a pessoa disser que já tem cadastro, pergunte o e-mail e rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" conta codigo --papel fornecedor --email "<email>" --outro`.
7. O teste da conta (o servidor mede a conta conectada antes de ela entrar em uso). Quando a linha `PROXIMO:` for `bateria ok`, a saída pediu um ok: espere a pessoa responder. Com ok (ou sim), rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria ok`; com não ou parar, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria parar`. Quando a linha `PROXIMO:` for `bateria acompanhar`, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria acompanhar` sem perguntar nada e mostre a saída como veio; repita enquanto a linha continuar `bateria acompanhar`. A qualquer momento, se a pessoa pedir para parar o teste, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria parar`; para ver como ele está, `node "${CLAUDE_PLUGIN_ROOT}/scripts/start.mjs" bateria`.
