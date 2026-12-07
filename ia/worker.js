// Cérebro de IA dos slimes: um pequeno servidor (Cloudflare Worker) entre a página e o Claude Haiku.
// - A chave da Anthropic fica só aqui, guardada como segredo; a página nunca a vê.
// - Trava de gasto: para de usar o Claude quando o mês chega ao limite (LIMITE_USD), e também tem um limite por dia.
// - Limite de mensagens por visitante (por minuto e por dia).
// - Não recebe o nome do visitante; e-mails, telefones e links são apagados antes de ir para o Claude.
// - O que o slime aprende (só fatos gerais e ideias de construção) fica guardado aqui por 7 dias
//   para a automação do mundo buscar e ensinar aos slimes.
import Anthropic from '@anthropic-ai/sdk';

const MODEL = 'claude-haiku-5-5';
const PRECO_ENTRADA = 0.10 / 1e6, PRECO_SAIDA = 0.50 / 1e6; // US$ por token (Claude Haiku 5.5)
const MUNDO = 'https://raw.githubusercontent.com/proftrevis/mundo-dos-slimes/dados/world.json';
const ORIGENS = ['https://proftrevis.github.io', 'http://localhost:8765'];
const DOMINIOS = ['natureza', 'construcao', 'carpintaria', 'pedra', 'culinaria', 'ciencia', 'arte', 'saude', 'defesa', 'agua'];
const PROFS = { natureza: 'agricultor', construcao: 'construtor', carpintaria: 'carpinteiro', pedra: 'pedreiro', culinaria: 'cozinheiro', ciencia: 'sábio', arte: 'artista', saude: 'curandeiro', defesa: 'guardião', agua: 'guardião das águas' };

let mundo = null, mundoEm = 0;
const visitas = new Map(); // ip -> [instantes]

const mes = () => new Date().toISOString().slice(0, 7);
const dia = () => new Date().toISOString().slice(0, 10);

function cors(req) {
  const o = req.headers.get('Origin') || '';
  return {
    'Access-Control-Allow-Origin': ORIGENS.includes(o) ? o : ORIGENS[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}
const json = (req, obj, st = 200) => new Response(JSON.stringify(obj), { status: st, headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors(req) } });

function limpa(t, n) {
  return String(t || '')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[removido]')
    .replace(/https?:\/\/\S+|www\.\S+/gi, '[removido]')
    .replace(/(\+?\d[\d\s().-]{7,}\d)/g, '[removido]')
    .replace(/[<>]/g, '')
    .trim().slice(0, n);
}

async function gastos(env) {
  const [m, d] = await Promise.all([env.KV.get('gasto:' + mes()), env.KV.get('gasto:' + dia())]);
  return { mes: +m || 0, dia: +d || 0 };
}
function limites(env) {
  const mesL = +env.LIMITE_USD || 3.5;
  return { mes: mesL, dia: mesL / 12 };
}

function deixaEntrar(ip) {
  const agora = Date.now(), h = (visitas.get(ip) || []).filter(t => agora - t < 864e5);
  if (h.filter(t => agora - t < 60e3).length >= 6 || h.length >= 150) return false;
  h.push(agora); visitas.set(ip, h);
  if (visitas.size > 5000) visitas.delete(visitas.keys().next().value);
  return true;
}

async function pegaMundo() {
  if (mundo && Date.now() - mundoEm < 5 * 60e3) return mundo;
  try {
    const r = await fetch(MUNDO + '?t=' + Math.floor(Date.now() / 300e3), { cf: { cacheTtl: 300 } });
    if (r.ok) { mundo = await r.json(); mundoEm = Date.now(); }
  } catch (e) { }
  return mundo;
}

function contexto(S, id) {
  const s = (S && S.slimes || []).find(x => x.id === id) || (S && S.slimes && S.slimes[0]);
  if (!s) return { nome: 'Azulim', texto: 'Você é Azulim, o primeiro slime da floresta.' };
  const k = s.k || {}, top = Object.keys(k).sort((a, b) => (k[b] || 0) - (k[a] || 0)).slice(0, 3);
  const tipos = {}; for (const b of S.buildings || []) tipos[b.type] = (tipos[b.type] || 0) + 1;
  const obras = Object.entries(tipos).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([t, n]) => `${t} (${n})`).join(', ');
  const fatos = (s.facts || []).slice(-10).map(f => '- ' + f.f).join('\n');
  const recentes = (S.log || []).filter(l => !/conversou com|a pedido de|ensinou/.test(l.t)).slice(0, 6).map(l => '- ' + l.t).join('\n');
  const outros = (S.slimes || []).filter(x => x.id !== s.id).slice(0, 8).map(x => x.name + (x.prof ? ` (${PROFS[x.prof] || x.prof})` : '')).join(', ');
  return {
    nome: s.name,
    texto: `Você é ${s.name}, um slime azul ${s.gen === 1 ? 'ancião, o primeiro da floresta' : 'da geração ' + s.gen}.
Ofício: ${s.prof ? (PROFS[s.prof] || s.prof) : 'ainda escolhendo'}. O que você mais sabe: ${top.join(', ') || 'um pouco de tudo'}.
A vila tem ${(S.slimes || []).length} slimes e está na era ${S.era || 0}. Construções: ${obras || 'poucas ainda'}.
Alguns vizinhos: ${outros || 'nenhum ainda'}.
Coisas que você já aprendeu:
${fatos || '- quase nada ainda'}
O que aconteceu na vila há pouco:
${recentes || '- nada de especial'}`,
  };
}

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['resposta', 'dominio', 'fato', 'construir'],
  properties: {
    resposta: { type: 'string', description: 'O que o slime diz para o visitante.' },
    dominio: { type: 'string', enum: DOMINIOS, description: 'Área do assunto da conversa.' },
    fato: { type: 'string', description: 'Um fato geral, verdadeiro e curto que o slime aprendeu ou explicou nesta conversa, para guardar na memória. Vazio se não houver.' },
    construir: { type: 'string', description: 'Se o visitante ensinou ou pediu para construir algo novo na vila, o nome curto da construção (ex.: "torre de vigia"). Vazio se não.' },
  },
};

const REGRAS = `Você é um slime de um jogo educativo infantil chamado Mundo dos Slimes: slimes azuis fofos que vivem numa floresta, aprendem coisas e constroem uma vila.
Regras:
- Responda em português do Brasil, como o slime, em 1 a 3 frases curtas (no máximo 300 caracteres), alegre e curioso, próprio para crianças.
- Responda de verdade ao que o visitante perguntou, com informação correta e simples. Se não souber, diga que vai pesquisar.
- Se o visitante ensinar algo, agradeça e mostre que aprendeu.
- Nunca peça nem repita dados pessoais (nome completo, endereço, escola, telefone, fotos, senhas). Se o visitante contar algo pessoal, não guarde.
- Nada de violência, assuntos adultos, política ou ódio; mude gentilmente de assunto.
- Se perguntarem se você é uma IA, diga com sinceridade que é um slime cujo cérebro usa uma inteligência artificial chamada Claude.
- Em "fato", coloque só conhecimento geral (ciência, natureza, construção, arte...), nunca algo sobre o visitante.
- Em "construir", só preencha se o visitante sugerir uma construção para a vila.`;

async function conversa(req, env, ctx) {
  const ip = req.headers.get('CF-Connecting-IP') || 'x';
  if (!deixaEntrar(ip)) return json(req, { fora: true, motivo: 'calma' }, 429);
  const g = await gastos(env), L = limites(env);
  if (g.mes >= L.mes * 0.98 || g.dia >= L.dia) return json(req, { fora: true, motivo: 'limite' }, 200);
  let b; try { b = await req.json(); } catch (e) { return json(req, { erro: 'pedido inválido' }, 400); }
  const texto = limpa(b.texto, 400); if (!texto) return json(req, { erro: 'vazio' }, 400);
  const S = await pegaMundo(); const c = contexto(S, +b.slime);
  const hist = (Array.isArray(b.historico) ? b.historico : []).slice(-6)
    .map(m => ({ role: m.r === 'u' ? 'user' : 'assistant', content: limpa(m.t, 300) })).filter(m => m.content);
  // a conversa precisa alternar e começar com o visitante
  const msgs = [];
  for (const m of hist) { if (!msgs.length && m.role !== 'user') continue; if (msgs.length && msgs[msgs.length - 1].role === m.role) msgs[msgs.length - 1].content += '\n' + m.content; else msgs.push(m); }
  if (msgs.length && msgs[msgs.length - 1].role === 'user') msgs.pop();
  msgs.push({ role: 'user', content: texto });

  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, maxRetries: 1, timeout: 20000, ...(env.TESTE_BASE_URL ? { baseURL: env.TESTE_BASE_URL } : {}) });
  let r;
  try {
    r = await client.messages.create({
      model: MODEL, max_tokens: 500,
      thinking: { type: 'disabled' },
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
      system: REGRAS + '\n\n' + c.texto,
      messages: msgs,
    });
  } catch (e) {
    return json(req, { fora: true, motivo: 'erro', status: e && e.status || 0 }, 200);
  }
  const u = r.usage || {};
  const custo = ((u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) * 1.25 + (u.cache_read_input_tokens || 0) * 0.1) * PRECO_ENTRADA + (u.output_tokens || 0) * PRECO_SAIDA;
  const salva = Promise.all([
    env.KV.put('gasto:' + mes(), String(g.mes + custo), { expirationTtl: 86400 * 70 }),
    env.KV.put('gasto:' + dia(), String(g.dia + custo), { expirationTtl: 86400 * 3 }),
  ]);
  if (r.stop_reason === 'refusal') { ctx.waitUntil(salva); return json(req, { resposta: 'Hmm, desse assunto eu não sei falar. Vamos conversar sobre a floresta ou a vila?' }); }
  let o = null;
  try { o = JSON.parse((r.content.find(x => x.type === 'text') || {}).text || ''); } catch (e) { }
  if (!o || typeof o.resposta !== 'string' || !o.resposta.trim()) { ctx.waitUntil(salva); return json(req, { fora: true, motivo: 'erro' }, 200); }
  const ok = t => typeof t === 'string' && !/https?:|www\.|@|[<>{}]/.test(t);
  const ap = {
    slime: +b.slime || 0,
    dominio: DOMINIOS.includes(o.dominio) ? o.dominio : '',
    fato: ok(o.fato) ? o.fato.trim().slice(0, 240) : '',
    construir: ok(o.construir) ? o.construir.trim().slice(0, 40) : '',
  };
  if (ap.fato || ap.construir) {
    const chave = 'apr:' + Date.now() + ':' + Math.random().toString(36).slice(2, 8);
    ctx.waitUntil(salva.then(() => env.KV.put(chave, '1', { expirationTtl: 86400 * 7, metadata: ap })));
  } else ctx.waitUntil(salva);
  return json(req, { resposta: o.resposta.trim().slice(0, 600), aprendizado: ap });
}

async function aprendizados(req, env) {
  const desde = +new URL(req.url).searchParams.get('desde') || 0;
  const out = []; let cursor;
  do {
    const l = await env.KV.list({ prefix: 'apr:', cursor });
    for (const k of l.keys) { const t = +k.name.split(':')[1]; if (t > desde && k.metadata) out.push({ t, ...k.metadata }); }
    cursor = l.list_complete ? null : l.cursor;
  } while (cursor && out.length < 2000);
  out.sort((a, b) => a.t - b.t);
  return json(req, { aprendizados: out.slice(0, 500) });
}

export default {
  async fetch(req, env, ctx) {
    const p = new URL(req.url).pathname;
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req) });
    if (p === '/estado') {
      const g = await gastos(env), L = limites(env);
      return json(req, { ativo: !!env.ANTHROPIC_API_KEY && g.mes < L.mes * 0.98 && g.dia < L.dia, modelo: MODEL, gastoMesUSD: +g.mes.toFixed(4), limiteMesUSD: L.mes });
    }
    if (p === '/conversa' && req.method === 'POST') {
      if (!env.ANTHROPIC_API_KEY) return json(req, { fora: true, motivo: 'sem chave' });
      return conversa(req, env, ctx);
    }
    if (p === '/aprendizados') return aprendizados(req, env);
    return json(req, { ok: true, nome: 'Cérebro dos slimes' });
  },
};
