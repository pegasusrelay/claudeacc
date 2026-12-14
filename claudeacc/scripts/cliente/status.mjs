#!/usr/bin/env node
import { chamar, fraseDaFalha, imprimir, lerEstado } from './lib.mjs';
async function principal() {
const { chave } = lerEstado();
if (!chave) { imprimir(fraseDaFalha({ corpo: null })); return 1; }
const me = await chamar('GET', '/v1/me', { chave });
const ped = await chamar('GET', '/v1/pedidos', { chave });
if (me.status === 200 && me.corpo) for (const f of me.corpo.frases ?? []) imprimir(f); else imprimir(fraseDaFalha(me));
if (ped.status === 200 && ped.corpo) for (const f of ped.corpo.frases ?? []) imprimir(f);
return me.status === 200 || ped.status === 200 ? 0 : 1;
}
process.exitCode = await principal();
