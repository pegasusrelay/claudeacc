#!/usr/bin/env node
import { cabecalhos } from './instalacao.mjs';
import { lerChave, servidor } from './lib.mjs';
const LIMITE_MS = 3_000;
const FIM = Date.now() + 4_500;
setTimeout(() => process.exit(0), 4_500);
async function pedir(metodo, caminho, chave, corpo) {
const r = await fetch(servidor() + caminho, {
method: metodo,
headers: { ...cabecalhos(), authorization: `Bearer ${chave}`, ...(corpo === undefined ? {} : { 'content-type': 'application/json' }) },
body: corpo === undefined ? undefined : JSON.stringify(corpo),
signal: AbortSignal.timeout(Math.max(100, Math.min(LIMITE_MS, FIM - Date.now()))),
});
if (!r.ok) throw new Error('falhou');
return r.json();
}
try {
const chave = lerChave();
if (chave) {
const { avisos, ate } = await pedir('GET', '/fornecedor/v1/avisos', chave);
const linhas = Array.isArray(avisos) ? avisos.filter((l) => typeof l === 'string' && l !== '').slice(0, 3) : [];
if (linhas.length > 0 && Number.isFinite(ate)) {
await pedir('POST', '/fornecedor/v1/avisos/vistos', chave, { ate });
process.stdout.write(linhas.join('\n') + '\n');
}
}
} catch { }
process.exit(0);
