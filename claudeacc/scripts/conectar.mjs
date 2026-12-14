import { spawn } from 'node:child_process';
import { cabecalhos } from './instalacao.mjs';
import { chamar, imprimir, servidor, texto } from './lib.mjs';
const PREFIXO = ['sk', 'ant'].join('-') + '-';
const TOKEN = new RegExp(PREFIXO + 'oat[0-9]*-[A-Za-z0-9_-]+');
const PARECIDO = new RegExp(PREFIXO + '[A-Za-z0-9_-]*', 'g');
const PRAZO_MS = 10 * 60_000;
const TEMPO_MS = 10_000;
const CONECTAR = 'conectar --nivel <pro|max|ultra> --cede <10..90>';
export async function imprimirEstado() {
const r = await chamar('GET', '/fornecedor/v1/eu');
if (!r.ok) return 1;
for (const m of Array.isArray(r.json.mensagens) ? r.json.mensagens : []) if (typeof m === 'string') imprimir(m);
if (typeof r.json.proximo === 'string') imprimir(`PROXIMO: ${r.json.proximo === 'conectar' ? CONECTAR : r.json.proximo}`);
return 0;
}
function capturarToken() {
return new Promise((fim) => {
let token;
let resto = '';
let acabou = false;
const filho = spawn(process.env.CONTAS_SETUP_TOKEN_CMD || 'claude setup-token', { shell: true, stdio: ['inherit', 'pipe', 'inherit'] });
const linha = (l) => {
if (!token) token = TOKEN.exec(l)?.[0];
process.stdout.write(l.replace(PARECIDO, '[oculto]') + '\n');
};
const terminar = (erro) => {
if (acabou) return;
acabou = true;
clearTimeout(relogio);
if (filho.exitCode === null && filho.signalCode === null) filho.kill();
if (erro) { token = undefined; imprimir(texto(erro)); fim(undefined); } else fim(token);
};
const relogio = setTimeout(() => terminar(token ? undefined : 'conectar_sem_chave'), PRAZO_MS);
filho.stdout.setEncoding('utf8');
filho.stdout.on('data', (c) => {
resto += c;
for (let i = resto.indexOf('\n'); i >= 0; i = resto.indexOf('\n')) { linha(resto.slice(0, i).replace(/\r$/, '')); resto = resto.slice(i + 1); }
});
filho.on('error', () => terminar('conectar_falhou'));
filho.on('close', (codigo) => {
if (resto) { linha(resto); resto = ''; }
terminar(codigo === 0 && token ? undefined : 'conectar_falhou');
});
});
}
async function enviar(url, code, token) {
let r;
try {
r = await fetch(url, { method: 'POST', headers: { ...cabecalhos(false), 'content-type': 'application/json' }, body: JSON.stringify({ code, token }), signal: AbortSignal.timeout(TEMPO_MS) });
} catch {
imprimir(texto('casca_sem_conexao'));
return false;
}
if (r.ok) return true;
let json;
try { json = await r.json(); } catch { json = undefined; }
imprimir(json && json.error && typeof json.error.message === 'string' ? json.error.message : texto('casca_servidor_fora'));
return false;
}
export async function conectar({ nivel, cede }) {
const pedido = await chamar('POST', '/fornecedor/v1/conexoes', { nivel, cedePct: Number(cede) });
if (!pedido.ok) return 1;
let code = pedido.json.codigo;
const destino = new URL(pedido.json.enrollUrl, servidor() + '/');
if (destino.origin !== new URL(servidor()).origin && destino.protocol !== 'https:') { imprimir(texto('casca_servidor_fora')); return 1; }
imprimir(pedido.json.mensagem);
let token = await capturarToken();
if (!token) return 1;
const entrou = await enviar(destino, code, token);
token = undefined;
code = undefined;
if (!entrou) return 1;
return imprimirEstado();
}
