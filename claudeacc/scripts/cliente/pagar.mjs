#!/usr/bin/env node
import { chamar, faltaEmail, fraseDaFalha, gravarEstado, imprimir, lerEstado } from './lib.mjs';
async function principal() {
const [metodo, ...resto] = process.argv.slice(2);
const renovar = resto.includes('--renovar');
const plano = (resto.find((a) => a.startsWith('--plano=')) || '').slice(8) || undefined;
const estado = lerEstado();
if (!estado.chave) { imprimir(fraseDaFalha({ corpo: null })); return 1; }
if (await faltaEmail('cliente', estado.chave)) return 1;
const corpo = { metodo, ...(plano || estado.plano ? { plano: plano || estado.plano } : {}), ...(!renovar && estado.jeito === 'renovacao' && estado.renovaEm ? { inicio: `${estado.renovaEm}T00:00:00-03:00` } : {}) };
const r = await chamar('POST', '/v1/pedidos', { chave: estado.chave, corpo });
if ((r.status !== 200 && r.status !== 201) || !r.corpo) { imprimir(fraseDaFalha(r)); return 1; }
gravarEstado({ ...estado, pedidoId: r.corpo.id });
imprimir(r.corpo.frase);
const i = r.corpo.instrucao;
if (i) imprimir(i.copiaECola ?? i.url);
return 0;
}
process.exitCode = await principal();
