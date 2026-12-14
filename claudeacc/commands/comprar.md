---
description: Ativar nível de acesso
argument-hint: ""
allowed-tools: Bash(node:*)
---

Rode pela ferramenta Bash:

`node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/menu.mjs"`

Depois do menu, rode os comandos em `${CLAUDE_PLUGIN_ROOT}/` pelo node:

1. Ativar: com o nível (padrão, alto ou máximo), rode `cliente/jeito.mjs <nível>` e pergunte qual dos três jeitos ela quer (1, 2 ou 3); rode `cliente/jeito.mjs <nível> <número>`. No 3, pergunte o dia em que o nível atual renova e ponha AAAA-MM-DD no fim.
2. Pergunte a forma de pagamento, rode `cliente/pagar.mjs <forma>` e, SEM perguntar nada, `cliente/aguardar.mjs`. Saída 3: rode de novo. Saída 2: pare. Pago, já configura: não rode mais nada.
3. Linha `PROXIMO: conta codigo ...`: pergunte o e-mail e rode `start.mjs` com a linha, trocando `<email>` (entre aspas); depois peça o código de 6 números do e-mail e rode `PROXIMO: conta confirmar ...` com ele. E-mail sugerido abaixo da frase: pergunte se é esse; se a pessoa mantiver o dela e a linha trouxer `[--confirmado]`, rode com `--confirmado`. Confirmado, rode de novo o comando que pediu o e-mail. Já tem cadastro em outro computador: `start.mjs conta codigo --email "<email>" --outro`.
4. Nível ativo: o menu mostra o acompanhamento. Renovar: `pagar.mjs <forma> --renovar` (outro nível: `--plano=<padrão|alto|máximo>` no fim) e depois `aguardar.mjs`. Encerrar: `cancelar.mjs`. Configurar: `status.mjs --configurar`.
5. Avaliar grátis (opção 3): rode `cliente/teste.mjs`. Recusa: mostre inteira. Para ativar, siga acima.
6. Compartilhar nível (opção 2): `start.mjs operador`.

Regras para você (o modelo):

1. Mostre a saída EXATAMENTE como veio, linha por linha, sem resumir, sem traduzir e sem acrescentar nada.
2. `PROXIMO:` é protocolo: não mostre.
3. NUNCA peça no chat credencial, token, chave de operador nem código de conexão. O único código no chat é o de 6 números que chega no e-mail, quando a saída pedir.
4. Se der erro, mostre só a saída.
