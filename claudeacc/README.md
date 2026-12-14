# claudeacc

Gerenciador de acesso e níveis para o Claude Code.

Precisa do Claude Code no terminal (o comando `claude`) e do Node 18 ou mais novo (o comando `node`).

Três caminhos. Escolha um.

**Num terminal (Mac: Terminal; Windows: PowerShell), uma linha só:**

```
claude plugin install claudeacc --marketplace pegasusrelay/claudeacc
```

**Dentro do chat do Claude Code, dois comandos, um de cada vez:**

```
/plugin marketplace add pegasusrelay/claudeacc
```

```
/plugin install claudeacc@claudeacc
```

**No app de computador do Claude:** botão **+** ao lado da caixa de mensagem → **Plugins** → **Add marketplace** com `pegasusrelay/claudeacc` → **Add plugin**.

Depois, para abrir (com um chat já aberto, digite antes `/reload-plugins`):

```
/claudeacc:start
```
