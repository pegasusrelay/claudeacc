#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chamar, fraseDaFalha, gravarEstado, imprimir, lerEstado, texto } from './lib.mjs';
const INTERVALO_MS = Number(process.env.CONTAS_INTERVALO_MS) || 5000;
const LIMITE_MS = Number(process.env.CONTAS_ESPERA_MS) || 600_000;
const dormir = (ms) => new Promise((ok) => setTimeout(ok, ms));
function configurar(jeito) {
const arg = jeito === 'substituir' ? 'substituir' : jeito === 'renovacao' ? 'renovacao' : jeito === 'dois' ? 'dois' : undefined;
if (!arg) return 0;
try {
execFileSync(process.execPath, [fileURLToPath(new URL('./configurar.mjs', import.meta.url)), arg], { env: process.env, stdio: 'inherit' });
} catch (e) { return (e && e.status) || 1; }
return 0;
}
async function sairDoTeste(estado) {
if (estado.leaseId) await chamar('DELETE', `/v1/leases/${encodeURIComponent(estado.leaseId)}`, { chave: estado.chave });
const { leaseId, passe, passeAte, teste, ...resto } = lerEstado();
void leaseId; void passe; void passeAte; void teste;
gravarEstado(resto);
}
async function principal() {
const estado = lerEstado();
if (!estado.chave || !estado.pedidoId) { imprimir(fraseDaFalha({ corpo: null })); return 1; }
const fim = Date.now() + LIMITE_MS;
let avisou = false;
for (;;) {
const r = await chamar('GET', `/v1/pedidos/${encodeURIComponent(estado.pedidoId)}`, { chave: estado.chave });
if (r.status !== 200 || !r.corpo) { imprimir(fraseDaFalha(r)); return 1; }
const e = r.corpo.estado;
if (e === 'pago') {
imprimir(r.corpo.frase);
if (estado.teste) await sairDoTeste(estado);
return configurar(estado.jeito);
}
if (e === 'expirado' || e === 'cancelado') { imprimir(texto('c_nao_pagou')); return 2; }
if (!avisou) { imprimir(texto('c_aguardando')); avisou = true; }
if (Date.now() >= fim) break;
await dormir(INTERVALO_MS);
}
return 3;
}
process.exitCode = await principal();
