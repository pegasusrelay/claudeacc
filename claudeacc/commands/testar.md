---
description: Avaliar acesso, sem mexer no seu Claude Code
argument-hint: ""
allowed-tools: Bash(node:*)
---

Rode pela ferramenta Bash:

`node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/teste.mjs"`

Regras para você (o modelo):

1. Mostre a saída EXATAMENTE como veio, linha por linha, sem resumir, sem traduzir e sem acrescentar nada.
2. O teste roda num comando separado do terminal, não aqui: não faça aqui o pedido que a pessoa quer avaliar. Se ela mandar aqui, rode de novo o mesmo comando e mostre a saída como veio.
3. Se a saída for recusa (já usado, cheio ou indisponível), mostre-a inteira, com os níveis e os valores. Para ativar, siga o caminho de `/claudeacc:start`.
4. Para desfazer o teste, rode `node "${CLAUDE_PLUGIN_ROOT}/scripts/cliente/desfazer.mjs"` e mostre a saída como veio.
5. NUNCA peça no chat credencial, token, chave ou código de confirmação.
6. Se der erro, mostre só a saída.
