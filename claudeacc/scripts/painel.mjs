#!/usr/bin/env node
import { cabecalhos } from './instalacao.mjs';
import { lerChave, texto } from './lib.mjs';
import { chamar, fraseDaFalha, imprimir, lerEstado, servidor } from './cliente/lib.mjs';
const TEMPO_MS = 15_000;
async function principal(qual) {
const cliente = lerEstado().chave;
const fornecedor = lerChave();
const chave = qual === 'fornecedor' ? fornecedor || cliente : cliente || fornecedor;
if (!chave) { imprimir(texto('p_entrar_pelo_chat')); return 1; }
let r;
try {
r = await fetch(servidor() + '/painel/v1/link', { method: 'POST', headers: { ...cabecalhos(), authorization: `Bearer ${chave}`, 'x-painel': '1' }, signal: AbortSignal.timeout(TEMPO_MS) });
} catch {
imprimir(texto('casca_sem_conexao'));
return 1;
}
let corpo = null;
try { corpo = await r.json(); } catch { }
if (r.status !== 201 || !corpo || typeof corpo.url !== 'string') { imprimir(fraseDaFalha({ corpo })); return 1; }
const a = await chamar('POST', '/conta/v1/acesso', { chave });
const ok = a.status === 200 && a.corpo && Array.isArray(a.corpo.mensagens);
const m = ok ? a.corpo.mensagens : a.status === 429 ? [fraseDaFalha(a)] : [];
const pede = ok && a.corpo.emailLigado === false;
if (ok && !pede && m.length > 0) imprimir(m.shift());
imprimir(texto('p_link_abrir'));
imprimir(corpo.url);
for (const l of m) imprimir(l);
if (pede) imprimir(`PROXIMO: conta codigo --papel ${chave.startsWith('fk_') ? 'fornecedor' : 'cliente'} --email <email>`);
return 0;
}
process.exitCode = await principal(process.argv[2]);
