/**
 * Varredura de conteúdo — Fase 5 do Ciclo de Leads Orgânicos.
 * Ver docs/leads-organicos/README.md
 *
 * Princípio (custou 3 meses no projeto de origem): esta varredura NUNCA é uma
 * lista de páginas a conferir. Ela varre tudo que existe em dist/, e quem quer
 * ficar de fora precisa aparecer pelo nome em EXCECOES, com o dado que justifica.
 * Uma lista de páginas deixaria uma página nova passar despercebida para sempre.
 *
 * Dois níveis:
 *   ERRO  — quebra mecânica, verdadeira independente de dado. Falha o comando.
 *   AVISO — hipótese não medida ainda. Vira pergunta do próximo ciclo, não falha.
 *
 * Uso: npm run check   (roda o build antes)
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
const LLMS = 'public/llms.txt';
const PENDENCIAS = 'docs/leads-organicos/pendencias-indexacao.md';
const CONGELADAS = 'docs/leads-organicos/linhas-congeladas.md';

/**
 * Exceções nominais. Cada entrada exige: a regra, o alvo, o motivo e a data.
 * Sem o motivo escrito, daqui a dois meses ninguém lembra por que foi liberado.
 */
const EXCECOES = [
  {
    regra: 'llms-txt',
    alvo: '/404',
    motivo: 'Página de erro, marcada noindex — não deve ser listada para IAs.',
    data: '2026-09-03',
  },
  {
    regra: 'data-vencida',
    alvo: '/blog/revisao-matematica-enem-2026-ultimas-semanas',
    motivo: 'As datas de 2026 estão marcadas no texto como exemplo da edição. Rever quando sair o edital do ENEM 2027.',
    data: '2026-12-23',
  },
];

const isento = (regra, alvo) => EXCECOES.some((e) => e.regra === regra && e.alvo === alvo);

const erros = [];
const avisos = [];
const erro = (regra, alvo, msg) => { if (!isento(regra, alvo)) erros.push({ regra, alvo, msg }); };
const aviso = (regra, alvo, msg) => { if (!isento(regra, alvo)) avisos.push({ regra, alvo, msg }); };

// ---------- coleta ----------
function htmlFiles(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? htmlFiles(p) : n.endsWith('.html') ? [p] : [];
  });
}

const rota = (f) => {
  const r = '/' + relative(DIST, f).split(sep).join('/').replace(/\.html$/, '');
  return r === '/index' ? '/' : r;
};

const pega = (html, re) => (html.match(re)?.[1] ?? '').trim();
const decodeEnt = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
   .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#(\d+);/g, (_, d) => String.fromCharCode(+d));

if (!existsSync(DIST)) {
  console.error('dist/ não existe. Rode `npm run build` antes.');
  process.exit(1);
}

const paginas = htmlFiles(DIST).map((f) => {
  const html = readFileSync(f, 'utf8');
  const waMsgs = [...html.matchAll(/wa\.me\/\d+\?text=([^"'\s]*)/g)]
    .map((m) => decodeURIComponent(decodeEnt(m[1])));
  return {
    rota: rota(f),
    arquivo: f,
    html,
    titulo: decodeEnt(pega(html, /<title>([\s\S]*?)<\/title>/)),
    descricao: decodeEnt(pega(html, /<meta name="description" content="([^"]*)"/)),
    canonical: pega(html, /<link rel="canonical" href="([^"]*)"/),
    noindex: /<meta name="robots" content="[^"]*noindex/.test(html),
    waMsgs,
  };
});

const indexaveis = paginas.filter((p) => !p.noindex);

/**
 * Links internos que cada página EMITE, já normalizados em rota.
 *
 * Só conta `href` de mesma origem: caminho começando em `/`, sem `//`, sem
 * protocolo. Âncora, query e `.html` saem fora — é a mesma normalização do
 * `leadMessage`, e pelo mesmo motivo de sempre (com `build.format: 'file'` a
 * rota real e o href escrito não são a mesma string).
 */
const linksInternos = (html) =>
  new Set(
    [...html.matchAll(/href="(\/[^"#?]*)/g)]
      .map((m) => m[1])
      .filter((h) => !h.startsWith('//'))
      .map((h) => {
        const r = ('/' + h.replace(/^\/+|\/+$/g, '')).replace(/\.html$/, '').replace(/\/index$/, '/');
        return r === '/' || r === '' ? '/' : r;
      }),
  );

for (const p of paginas) p.links = linksInternos(p.html);

// ---------- R1 · título e descrição existem e são únicos ----------
const vistos = { titulo: new Map(), descricao: new Map() };
for (const p of paginas) {
  for (const campo of ['titulo', 'descricao']) {
    const v = p[campo];
    if (!v) { erro(`${campo}-presente`, p.rota, `sem ${campo}`); continue; }
    const antes = vistos[campo].get(v);
    if (antes) erro(`${campo}-unico`, p.rota, `${campo} idêntico ao de ${antes}`);
    else vistos[campo].set(v, p.rota);
  }
}

// ---------- R2 · canonical presente e coerente com a rota ----------
for (const p of indexaveis) {
  if (!p.canonical) { erro('canonical', p.rota, 'sem canonical'); continue; }
  const esperado = new URL(p.rota, 'https://aulasdematematicabh.com.br').toString().replace(/\/$/, '') || '/';
  const obtido = p.canonical.replace(/\/$/, '');
  if (obtido !== esperado && !(p.rota === '/' && /aulasdematematicabh\.com\.br\/?$/.test(p.canonical)))
    erro('canonical', p.rota, `canonical ${p.canonical} não corresponde à rota`);
}

// ---------- R3 · atribuição de lead (funil sem backend) ----------
// Toda página precisa de pelo menos um WhatsApp; todos os links da mesma página
// carregam a MESMA mensagem; e nenhuma mensagem se repete entre páginas —
// senão não há como saber de onde veio o lead.
const msgPorPagina = new Map();
for (const p of paginas) {
  if (p.waMsgs.length === 0) { erro('atribuicao-existe', p.rota, 'nenhum link de WhatsApp'); continue; }
  const distintas = [...new Set(p.waMsgs)];
  if (distintas.length > 1)
    erro('atribuicao-coerente', p.rota, `${distintas.length} mensagens diferentes na mesma página`);
  const chave = distintas[0];
  const antes = msgPorPagina.get(chave);
  if (antes) erro('atribuicao-unica', p.rota, `mensagem de WhatsApp idêntica à de ${antes}`);
  else msgPorPagina.set(chave, p.rota);
}

// ---------- R4 · promessa sem prova ----------
// Educação é área sensível: nada de garantia de resultado.
const PROIBIDOS = [
  /garant\w*\s+(de\s+)?(aprova|resultado|nota)/i,
  /aprova(ção|do)\s+garantid/i,
  /100\s*%\s+de\s+aprova/i,
  /melhor\s+profess\w+\s+d[eo]\s/i,
  /resultado\s+garantid/i,
];
// Preço. A regra mudou em 2026-09-06: antes proibia qualquer R$ na página.
// A Fase 3 mostrou que o preço já era público no perfil do Superprof e que as
// IAs já o citavam — não publicar não criava discrição, criava divergência
// entre canais. Agora a regra é outra: preço PODE aparecer, mas a página
// precisa declarar desde quando aquele valor vale. Preço sem data envelhece em
// silêncio e vira informação falsa.
const PRECO = /R\$\s*\d/;
const VIGENCIA = /data-preco-vigencia="\d{4}-\d{2}"/;
for (const p of paginas) {
  const texto = p.html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ');
  for (const re of PROIBIDOS)
    if (re.test(texto)) erro('promessa-sem-prova', p.rota, `promessa de resultado: ${re}`);
  if (PRECO.test(texto) && !VIGENCIA.test(p.html))
    erro(
      'preco-sem-vigencia',
      p.rota,
      'a página exibe R$ sem declarar data-preco-vigencia="AAAA-MM" — preço sem data vira mentira silenciosa',
    );
}

// ---------- R4b · preço escrito à mão que diverge do oficial ----------
// Em 09/10/2026 o preço mudou (online R$ 45 → 60) e três artigos de prova de
// admissão traziam "R$ 45" escrito no texto, anunciando o preço velho em
// silêncio. Em 23/12/2026 voltou a R$ 60. Em 18/11/2026 mudou de novo (online R$ 80) e o presencial saiu do
// ar. A fonte do valor oficial é o JSON-LD da home (`Offer.price` do online),
// que sai de `site.preco`; qualquer frase "aula online … R$ X" que divirja
// dele falha. Faixas de mercado ("R$ 50 a R$ 150") não casam com o padrão,
// porque não falam da aula daqui.
const home = paginas.find((p) => p.rota === '/');
const precoOficial = {
  online: Number(pega(home?.html ?? '', /"name":"Aula online","price":(\d+)/)),
};
if (!precoOficial.online)
  erro('preco-oficial', '/', 'não achei o preço oficial no JSON-LD da home — a regra de preço divergente ficou cega');
else
  for (const p of paginas) {
    const texto = decodeEnt(p.html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ');
    for (const m of texto.matchAll(/aula online[^.]{0,40}?R\$\s?(\d+)/gi))
      if (+m[1] !== precoOficial.online)
        erro('preco-divergente', p.rota, `"${m[0]}" — o online oficial é R$ ${precoOficial.online}`);
  }

// ---------- R4b' · o atendimento presencial acabou ----------
// Decidido em 18/11/2026 pela dona do projeto: só aula online, e o valor passou
// a R$ 80. A página de BH (presencial) saiu do ar e responde 301. Esta regra
// impede que o presencial volte por esquecimento — em texto visível, FAQ,
// schema ou link. Dizer "não há aula presencial" e citar o presencial como
// categoria de mercado (tabela de preços, comparação genérica) continua
// permitido: os padrões abaixo pegam só a OFERTA (raio, casa do aluno, local
// público, "atendo presencialmente", oferta com preço no JSON-LD).
const OFERTA_PRESENCIAL = [
  /atend\w*\s+(também\s+)?presencialmente/i,
  /(?:raio|até)\s+(?:de\s+)?\d+\s*km/i,
  /na casa do aluno/i,
  /local público/i,
  /presenciais?\s+em\s+(?:BH|Belo Horizonte)/i,
  /presencial[^.]{0,60}a partir de R\$/i,
];
for (const p of paginas) {
  const texto = decodeEnt(p.html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ');
  for (const re of OFERTA_PRESENCIAL) {
    const m = texto.match(re);
    if (m) erro('presencial-encerrado', p.rota, `"${m[0]}" — o atendimento presencial foi encerrado em 18/11/2026`);
  }
  if (/"name":"Aula presencial"|"serviceArea"|"geoRadius"/.test(p.html))
    erro('presencial-encerrado', p.rota, 'JSON-LD ainda declara oferta ou raio presencial (serviceArea/geoRadius/Aula presencial)');
}

// ---------- R4c · pauta nova sem âncora ----------
// Decidido em 09/10/2026, a partir do Search Console de 3 meses: os 4 artigos
// com escola, prova ou data (CEFET-MG, Coltec, Colégio Militar, Cálculo 1 UFMG)
// têm TODOS os 13 cliques do blog; os 11 genéricos somam 452 impressões e zero
// clique, e o de `atividades de matemática` (50 mil buscas/mês) não teve nem
// impressão. Daí a regra: artigo publicado a partir de 09/10 precisa ter no
// título uma prova, uma instituição, um ano escolar ou um ano-calendário.
// Artigos anteriores ficam de fora — a regra vale para pauta nova, não
// reescreve o que já existe. Ver plano-maquina-de-alunos-2026-10-09.md.
const REGRA_PAUTA_DESDE = '2026-10-09';
const ANCORA =
  /\b20\d\d\b|\d+º\s*ano|\bENEM\b|ENCCEJA|UFMG|PUC|CEFET|Coltec|Colégio Militar|\bGAAL\b|Cálculo|recupera|vestibular|edital|prova final/i;
for (const p of indexaveis) {
  if (!p.rota.startsWith('/blog/')) continue;
  const publicado = pega(p.html, /"@type":"BlogPosting"[^]*?"datePublished":"(\d{4}-\d{2}-\d{2})/);
  if (publicado && publicado >= REGRA_PAUTA_DESDE && !ANCORA.test(p.titulo))
    erro(
      'pauta-sem-ancora',
      p.rota,
      `artigo de ${publicado} sem prova, instituição, ano escolar ou data no título — pauta genérica não gerou clique (Search Console, 09/10)`,
    );
}

// ---------- R5 · avaliação inventada no JSON-LD ----------
// Três vezes em 2026-09-06 essa marcação tentou entrar: no pedido de
// depoimentos fabricados, num `nota ?? 5` que eu mesmo escrevi, e como
// "erro a corrigir" no relatório de Snippets do Search Console.
//
// `review` e `aggregateRating` no schema deste site significam derivar nota
// de mensagem de agradecimento — dado de avaliação inventado, que o Google
// trata como spam estruturado. E não há ganho: ele não exibe estrela para
// avaliação que o próprio negócio coleta e publica.
//
// Os depoimentos ficam VISÍVEIS na página. Só a marcação é proibida.
// O lugar da nota é o Google Business Profile.
for (const p of paginas) {
  for (const bloco of p.html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  )) {
    if (/"(review|aggregateRating)"\s*:/.test(bloco[1]))
      erro(
        'avaliacao-no-schema',
        p.rota,
        'JSON-LD contém review/aggregateRating — nota derivada de depoimento é dado de avaliação inventado; ver docs/leads-organicos/registro-ciclos.md',
      );
  }
}

// ---------- R6 · linhas congeladas ----------
// Padrões declarados em linhas-congeladas.md como `- rota: <glob>`
if (existsSync(CONGELADAS)) {
  const globs = [...readFileSync(CONGELADAS, 'utf8').matchAll(/^-\s*rota:\s*(\S+)/gm)].map((m) => m[1]);
  for (const g of globs) {
    const re = new RegExp('^' + g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*') + '$');
    for (const p of paginas)
      if (re.test(p.rota))
        erro('linha-congelada', p.rota, `página em linha congelada (${g}) — reabrir exige decisão escrita`);
  }
}

// ---------- R7 · toda página indexável está no llms.txt e nas pendências ----------
const llms = existsSync(LLMS) ? readFileSync(LLMS, 'utf8') : '';
const pend = existsSync(PENDENCIAS) ? readFileSync(PENDENCIAS, 'utf8') : '';
for (const p of indexaveis) {
  if (llms && !llms.includes(p.rota === '/' ? 'com.br/)' : p.rota))
    erro('llms-txt', p.rota, 'ausente de public/llms.txt');
  if (pend && !pend.includes(p.rota))
    erro('pendencias-indexacao', p.rota, `ausente de ${PENDENCIAS} — toda página entra na lista na mesma entrega que a cria`);
}

// ---------- R7 · atribuição de lead por CANAL externo ----------
// Ampliar o leque de canais só produz aprendizado se cada canal chegar
// identificado. A varredura lê os dois mapas de src/config/site.ts e falha se
// duas frases se repetirem — entre canais, ou contra a de alguma página.
// Ver docs/leads-organicos/canais.md
const CONFIG = 'src/config/site.ts';
if (existsSync(CONFIG)) {
  const cfg = readFileSync(CONFIG, 'utf8');
  const bloco = (nome) => {
    const i = cfg.indexOf(`export const ${nome}`);
    return i === -1 ? '' : cfg.slice(i, cfg.indexOf('\n};', i));
  };
  const pares = (txt) =>
    [...txt.matchAll(/(['"])([^'"\n]+)\1\s*:\s*\n?\s*'((?:[^'\\]|\\.)*)'/g)].map((m) => [m[2], m[3]]);

  const frases = new Map();
  for (const [chave, frase] of pares(bloco('leadMessages')))
    frases.set(frase, `página ${chave}`);

  const canais = pares(bloco('canaisLead'));
  if (canais.length === 0)
    erro('atribuicao-canal', CONFIG, 'canaisLead vazio ou não encontrado — nenhum canal externo é atribuível');
  for (const [canal, frase] of canais) {
    const antes = frases.get(frase);
    if (antes) erro('atribuicao-canal', `canal ${canal}`, `frase idêntica à de ${antes}`);
    else frases.set(frase, `canal ${canal}`);
  }
}

// ---------- AVISOS · hipóteses ainda não medidas ----------
// A iniciativa derrubou "título longo mata o clique" com dado de campo.
// Aqui ainda não há dado, então isto NÃO falha: vira pergunta do Ciclo 1.
for (const p of indexaveis) {
  if (p.titulo.length > 60)
    aviso('titulo-comprimento', p.rota, `título com ${p.titulo.length} caracteres (Google mostra ~60)`);
  if (p.descricao.length > 160)
    aviso('descricao-comprimento', p.rota, `descrição com ${p.descricao.length} caracteres (Google corta ~160)`);
  if (!/\d/.test(p.titulo))
    aviso('titulo-sem-numero', p.rota, 'título sem número concreto — o sinal que mais separou CTR no projeto de origem');
}

// ---------- R · prazo vencido escrito como se ainda fosse chegar ----------
// Cinco artigos ficaram no ar falando de prova passada no futuro (Colégio
// Militar, ENEM, CEFET-MG, Coltec e recuperação, dez/2026). AVISO, e não erro,
// porque depende do dia: falhar faria um conserto urgente travar por uma data
// que venceu ontem. Data sem ano assume o ano do dateModified da página. É uma
// rede de malha larga: pega verbo no presente ou futuro logo antes da data.
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const FUTURO = new RegExp(
  '(?<![\\p{L}])(?:é em|é n[oa]|será|serão|sai|saem|vai|vão|acontece|acontecem|começa|começam|termina|terminam|abre|abrem|encerra|encerram|faltam)' +
    '(?![\\p{L}])[^.!?|:(]{0,45}?(\\d{1,2})º? de (' + MESES.join('|') + ')(?: de (20\\d{2}))?', 'giu');
const hoje = new Date().toISOString().slice(0, 10);
for (const p of indexaveis) {
  const anoDaPagina = pega(p.html, /"dateModified":"(\d{4})/);
  const texto = decodeEnt(p.html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
  for (const m of texto.matchAll(FUTURO)) {
    const ano = m[3] ?? anoDaPagina;
    if (!ano) continue;
    const data = `${ano}-${String(MESES.indexOf(m[2].toLowerCase()) + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
    if (data < hoje) aviso('data-vencida', p.rota, `"${m[0]}" — a data já passou`);
  }
}

// ---------- R · título principal com palavras grudadas ----------
// O compilador come a quebra de linha antes de <em>: seis páginas do superior
// foram ao ar com "Aula particular deCálculo I." (visto em 23/12/2026).
for (const p of paginas) {
  const h1 = pega(p.html, /<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (/[\p{L}\d]<(?:em|strong|span)[^>]*>[\p{L}\d]/u.test(h1)) erro('h1-grudado', p.rota, 'faltou espaço antes de uma tag no título principal');
}

// ---------- saída ----------
const fmt = (l) => l.map((x) => `  [${x.regra}] ${x.alvo} — ${x.msg}`).join('\n');
console.log(`Varredura de ${paginas.length} páginas (${indexaveis.length} indexáveis).\n`);
if (avisos.length) console.log(`AVISOS (${avisos.length}) — perguntas para o próximo ciclo, não falham:\n${fmt(avisos)}\n`);
if (erros.length) {
  console.error(`ERROS (${erros.length}):\n${fmt(erros)}\n`);
  console.error('Corrija, ou registre exceção nominal em EXCECOES com motivo e data.');
  process.exit(1);
}
console.log('Sem erros.');
