#!/usr/bin/env node
import { cabecalhos } from './instalacao.mjs';
import { lerChave, texto } from './lib.mjs';
import { fraseDaFalha, imprimir, lerEstado, servidor } from './cliente/lib.mjs';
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
imprimir(texto('p_link_abrir'));
imprimir(corpo.url);
return 0;
}
process.exitCode = await principal(process.argv[2]);
