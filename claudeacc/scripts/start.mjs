#!/usr/bin/env node
import { conectar, imprimirEstado } from './conectar.mjs';
import { chamar, gravarChave, imprimir, lerChave, texto } from './lib.mjs';
const [sub = 'menu', ...resto] = process.argv.slice(2);
function opcoes(args) {
const o = {};
for (let i = 0; i < args.length; i++) if (args[i].startsWith('--')) o[args[i].slice(2)] = args[++i];
return o;
}
const numeroDaConta = (txt) => (/^[1-9]\d{0,2}$/.test(txt ?? '') ? txt : '0');
async function alterarConta(metodo, sufixo, numero, corpo) {
const r = await chamar(metodo, `/fornecedor/v1/contas/${numeroDaConta(numero)}${sufixo}`, corpo);
if (!r.ok) return 1;
imprimir(r.json.mensagem);
return 0;
}
const estadoAtual = imprimirEstado;
async function principal() {
switch (sub) {
case 'menu':
case 'comprar':
imprimir(texto('forn_menu'));
return 0;
case 'fornecedor':
if (lerChave()) return estadoAtual();
imprimir(texto('forn_abertura'));
imprimir(texto('forn_regra_pagamento'));
imprimir('PROXIMO: cadastrar --nome <nome> --whatsapp <numero>');
return 0;
case 'cadastrar': {
if (lerChave()) return estadoAtual();
const { nome, whatsapp } = opcoes(resto);
const r = await chamar('POST', '/fornecedor/v1/cadastro', { nome, whatsapp });
if (!r.ok) return 1;
gravarChave(r.json.chave);
imprimir(r.json.mensagem);
imprimir('PROXIMO: conectar --nivel <pro|max|ultra> --cede <10..90>');
return 0;
}
case 'conectar':
return conectar(opcoes(resto));
case 'trocar-pix':
case 'pix': {
const chave = (process.env.CLAUDE_PLUGIN_OPTION_PIX || process.env.CONTAS_PIX || '').trim();
if (!chave) { imprimir(texto('forn_pix_ausente')); return 1; }
const r = await chamar('PUT', '/fornecedor/v1/pix', { chave });
if (!r.ok) return 1;
imprimir(r.json.mensagem);
imprimir('PROXIMO: concluir');
return 0;
}
case 'concluir': {
const r = await chamar('POST', '/fornecedor/v1/concluir');
if (!r.ok) return 1;
imprimir(r.json.mensagem);
return 0;
}
case 'painel': {
if (!lerChave()) {
imprimir(texto('forn_abertura'));
imprimir(texto('forn_regra_pagamento'));
imprimir('PROXIMO: cadastrar --nome <nome> --whatsapp <numero>');
return 0;
}
const r = await chamar('GET', '/fornecedor/v1/painel');
if (!r.ok) return 1;
for (const linha of r.json.mensagens) imprimir(linha);
return 0;
}
case 'ceder':
return alterarConta('PATCH', '', resto[0], { cedePct: /^\d{1,3}$/.test(resto[1] ?? '') ? Number(resto[1]) : null });
case 'pausar':
return alterarConta('PATCH', '', resto[0], { pausada: true });
case 'retomar':
return alterarConta('PATCH', '', resto[0], { pausada: false });
case 'remover':
return alterarConta('DELETE', '', resto[0]);
case 'cancelar-pedido':
return alterarConta('DELETE', '/pedido', resto[0]);
case 'historico': {
const r = await chamar('GET', '/fornecedor/v1/historico');
if (!r.ok) return 1;
for (const linha of r.json.mensagens) imprimir(linha);
return 0;
}
default:
imprimir(texto('forn_menu'));
return 1;
}
}
process.exitCode = await principal();
