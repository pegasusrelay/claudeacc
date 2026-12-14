---
description: Comprar acesso
argument-hint: ""
allowed-tools: Bash(node:*)
---

Rode pela ferramenta Bash, sem mudar nada no comando:

`node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/menu.mjs"`

Depois do menu, os comandos abaixo ficam em `${CLAUDE_PLUGIN_ROOT}/` e rodam pelo node (por exemplo, `scripts/cliente/pagar.mjs pix` é `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/pagar.mjs" pix`); mostre a saída de cada um como veio:

1. Comprar: com o plano (pro, max ou ultra), rode `scripts/cliente/jeito.mjs <plano>` e pergunte qual dos três jeitos ela quer (1, 2 ou 3); rode `scripts/cliente/jeito.mjs <plano> <número>`. No 3, pergunte antes o dia em que o plano atual da Anthropic renova e ponha no fim, como AAAA-MM-DD.
2. Pergunte se paga por Pix ou cartão, rode `scripts/cliente/pagar.mjs <pix|cartao>` e, SEM perguntar nada, `scripts/cliente/aguardar.mjs`. Saída 3: rode de novo. Saída 2: pare. Pago, ele já configura o Claude Code: não rode mais nada.
3. Linha `PROXIMO: conta codigo ...`: pergunte o e-mail e rode `scripts/start.mjs` com a linha, trocando `<email>` (entre aspas); depois peça o código de 6 números do e-mail e rode a linha `PROXIMO: conta confirmar ...` com ele. E-mail sugerido abaixo da frase: pergunte se é esse; se a pessoa mantiver o dela e a linha trouxer `[--confirmado]`, rode com `--confirmado`. Confirmado, rode de novo o comando que pediu o e-mail. Já tem cadastro em outro computador: `scripts/start.mjs conta codigo --email "<email>" --outro`.
4. Com plano pago o menu mostra o acompanhamento. Renovar: `scripts/cliente/pagar.mjs <pix|cartao> --renovar` (outro nível: `--plano=<pro|max|ultra>` no fim) e depois `scripts/cliente/aguardar.mjs`. Cancelar: `scripts/cliente/cancelar.mjs`. Configurar, ou "já paguei e não configurou": `scripts/cliente/status.mjs --configurar`.
5. Testar grátis (opção 3): rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/teste.mjs"`; o teste abre num comando separado do terminal, não aqui. Recusa (já usado, cheio ou indisponível): mostre a recusa inteira, com os planos e os preços; para contratar, siga os passos acima.
6. Ceder o plano (opção 2): `scripts/start.mjs fornecedor`. Quando a saída pedir um dado (nome, WhatsApp, nível, quanto ceder), pergunte SÓ aquele dado e rode `scripts/start.mjs` com o subcomando e as opções da linha `PROXIMO:`, trocando cada `<...>` pelo valor, entre aspas.

Regras para você (o modelo):

1. Mostre a saída EXATAMENTE como veio, linha por linha, sem resumir, sem traduzir e sem acrescentar nada. Não explique, não comente, não invente frase.
2. A linha que começa com `PROXIMO:` é protocolo só para você: não a mostre.
3. NUNCA peça no chat chave Pix, credencial de acesso, token, chave de fornecedor nem o código de conexão da conta. O único código que se pede no chat é o de 6 números que chega no e-mail, quando a saída pedir. Se a pessoa digitar uma chave Pix no chat, não a repita, não a use em comando e diga que a chave Pix se cadastra fora do chat: a pessoa digita /plugin configure claudeacc@claudeacc, preenche a opção Chave Pix e abre um novo chat.
4. Se o comando der erro, mostre só a saída dele, como veio.
