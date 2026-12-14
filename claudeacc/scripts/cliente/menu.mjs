#!/usr/bin/env node
import { chamar, fraseDaFalha, imprimir, lerEstado, texto } from './lib.mjs';
async function principal() {
const estado = lerEstado();
if (estado.chave) {
const p = await chamar('GET', '/v1/pedidos', { chave: estado.chave });
if (p.status === 200 && p.corpo && (p.corpo.frases ?? []).length > 0) {
await import('./status.mjs');
return process.exitCode ?? 0;
}
}
const [r, t] = await Promise.all([chamar('GET', '/v1/planos'), chamar('GET', '/teste/v1/entrada')]);
if (r.status !== 200 || !r.corpo) { imprimir(fraseDaFalha(r)); return 1; }
imprimir(r.corpo.frases.produto);
for (const p of r.corpo.planos) imprimir(p.frase);
imprimir(r.corpo.frases.pergunta);
const teste = t.status === 200 && t.corpo && t.corpo.ligado === true && !estado.teste && !estado.pedidoId ? t.corpo : null;
if (!teste) { imprimir(texto('c_menu_opcoes')); return 0; }
imprimir(texto('teste_menu_opcoes'));
imprimir(teste.descricao);
for (const s of Array.isArray(teste.sugestoes) ? teste.sugestoes.slice(0, 3) : []) imprimir(s);
return 0;
}
process.exitCode = await principal();
