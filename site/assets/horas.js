/* Horas · mini-sistema de atividades complementares e extensão, montado com as peças do painel do Trilho
   (casca, menu, cabeçalho, guia, barra, tabela, paginador, modal com ficha/abas/seções, formulário) portadas do Fibro+.
   Tudo em memória + localStorage. A "URL" do app fica na barra da janela (lei 10) sem mexer no endereço da página. */
(() => {
  'use strict';
  const raiz = document.getElementById('horasApp');
  if (!raiz) return;
  const CHAVE = 'trilho-horas-v1';
  const INGRESSO = '2023-02-27';
  const HOJE = new Date().toISOString().slice(0, 10);

  // ---------------- ícones (paths do Lucide) ----------------
  const P = {
    casa: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    painel: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    lista: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
    pessoas: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    livro: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    hist: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    busca: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    mais: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    lapis: '<path d="M21.17 6.81a1 1 0 0 0-3.99-3.98L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>',
    arquivo: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    restaurar: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2"/><path d="M20 8v11a2 2 0 0 1-2 2h-2"/><path d="m9 15 3-3 3 3"/><path d="M12 12v9"/>',
    ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    ampulheta: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    relogio: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    doc: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    enviar: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    alerta: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    triangulo: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    recusa: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    cal: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    camadas: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    esq: '<path d="m15 18-6-6 6-6"/>', dir: '<path d="m9 18 6-6-6-6"/>', baixo: '<path d="m6 9 6 6 6-6"/>',
    setaCima: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>', setaBaixo: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>', setaDir: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    abrirEm: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    chapeu: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    ajuda: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    plano: '<path d="M10.1 2.182a10 10 0 0 1 3.8 0"/><path d="M13.9 21.818a10 10 0 0 1-3.8 0"/><path d="M17.609 3.721a10 10 0 0 1 2.69 2.7"/><path d="M2.182 13.9a10 10 0 0 1 0-3.8"/><path d="M20.279 17.609a10 10 0 0 1-2.7 2.69"/><path d="M21.818 10.1a10 10 0 0 1 0 3.8"/><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69"/><path d="M6.391 20.279a10 10 0 0 1-2.69-2.7"/>',
    escudo: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    usuario: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    hash: '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
    clipe: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    premio: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
    alvo: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    grafico: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
    filtro: '<path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/>',
  };
  const ic = (n, s = 16) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dt = (iso) => (iso ? iso.slice(0, 10).split('-').reverse().join('/') : '');
  const dth = (iso) => { const d = new Date(iso); return `${dt(d.toISOString())} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const pl = (n, um, muitos) => `${n} ${n === 1 ? um : muitos}`;

  // ---------------- vocabulário (um mapa só, lei 8): estados = badge, coisas = chip ----------------
  const SIT = {
    planejada: { t: 'Planejada', c: '', i: 'plano' },
    aguardando_documento: { t: 'Aguardando documento', c: 'warning', i: 'ampulheta' },
    em_analise: { t: 'Em análise', c: 'info', i: 'busca' },
    validada: { t: 'Validada', c: 'success', i: 'ok' },
    recusada: { t: 'Recusada', c: 'error', i: 'recusa' },
  };
  const bdg = (cor, i, t) => `<span class="adm-badge ${cor ? 'adm-badge-' + cor : ''}">${ic(i, 12)}${esc(t)}</span>`;
  const badge = (s) => { const v = SIT[s] || { t: s, c: '', i: 'info' }; return bdg(v.c, v.i, v.t); };
  const bArq = bdg('', 'arquivo', 'Arquivada');
  const chip = (t, i = null, kind = 'ref', extra = '') => `<span class="adm-chip adm-chip-${kind}" ${extra}>${i ? ic(i, 12) : ''}${esc(t)}</span>`;
  const chipBtn = (t, i, a, v) => `<button type="button" class="adm-chip adm-chip-ref" data-a="${a}" data-v="${v}">${ic(i, 12)}${esc(t)}</button>`;
  const PERFIS = {
    estudante: { nome: 'Marina Duarte', login: 'marina.duarte', papel: 'Estudante', ini: 'MD' },
    coordenacao: { nome: 'Prof. Rafael Souza', login: 'rafael.souza', papel: 'Coordenação de atividades', ini: 'RS' },
  };

  // ---------------- dados de exemplo (fictícios) ----------------
  const GRUPOS = {
    1: { nome: 'Grupo 1 · Formação social, humana e cultural', curto: 'Formação social e cultural', min: 20, max: 30 },
    2: { nome: 'Grupo 2 · Comunitário e de interesse coletivo', curto: 'Comunitário', min: 20, max: 30 },
    3: { nome: 'Grupo 3 · Científico, tecnológico e profissional', curto: 'Científico e profissional', min: 20, max: 40 },
  };
  const TOTAL = 70;
  function semente() {
    const itens = [
      ['1.1', 1, 'Evento cultural, artístico ou esportivo (participação)', 'atividade', 2, 10],
      ['1.2', 1, 'Palestra ou seminário de formação humana (ouvinte)', 'horas', 5, 15, 4],
      ['1.3', 1, 'Curso de idioma', 'semestre', 5, 20],
      ['2.1', 2, 'Representação estudantil (centro acadêmico, colegiado)', 'semestre', 5, 10],
      ['2.2', 2, 'Trabalho em processo seletivo ou eleição (fiscal, mesário)', 'atividade', 2, 10],
      ['2.3', 2, 'Doação de sangue ou cadastro de doador de medula', 'atividade', 5, 20],
      ['2.4', 2, 'Projeto social ou voluntariado', 'semestre', 5, 15],
      ['3.1', 3, 'Semana acadêmica, congresso ou encontro (ouvinte)', 'atividade', 4, 15],
      ['3.2', 3, 'Monitoria ou estágio não obrigatório', 'semestre', 5, 20],
      ['3.3', 3, 'Iniciação científica ou tecnológica', 'semestre', 10, 20],
      ['3.4', 3, 'Prêmio, programa de inovação ou maratona', 'atividade', 5, 15],
      ['3.5', 3, 'Curso livre na área', 'horas', 2, 10, 10],
    ].map(([cod, grupo, nome, unidade, valor, teto, divisor]) => ({ id: 'i' + cod.replace('.', ''), cod, grupo, nome, unidade, valor, teto, divisor: divisor || 1 }));
    const A = (id, titulo, item, data, q, situacao, comprovante, observacao = '') => ({ id, titulo, item, data, q, situacao, comprovante, observacao, arquivada: false });
    const atividades = [
      A('a01', 'Palestra: memória dos povos originários', 'i12', '2023-04-19', 4, 'validada', 'palestra_povos_originarios_4h.pdf'),
      A('a02', 'Mostra de cinema latino-americano', 'i11', '2024-05-10', 1, 'validada', 'mostra_cinema_2024.pdf'),
      A('a03', 'Inglês intermediário no centro de línguas', 'i13', '2025-12-10', 1, 'em_analise', 'ingles_intermediario_2025-2.pdf'),
      A('a04', 'Novembro Negro: rodas de conversa', 'i12', '2026-12-04', 8, 'planejada', ''),
      A('a05', 'Centro Acadêmico: diretoria de ensino', 'i21', '2025-04-06', 2, 'validada', 'declaracao_centro_academico_2025.pdf', 'Ano letivo de 2025, dois semestres.'),
      A('a06', 'Fiscal do ENEM, dois dias de aplicação', 'i22', '2026-11-08', 2, 'aguardando_documento', '', 'Pedir a declaração com os dois dias.'),
      A('a07', 'Doação de sangue nº 1', 'i23', '2026-12-12', 1, 'planejada', ''),
      A('a08', 'Mutirão de inclusão digital no bairro', 'i24', '2026-06-14', 1, 'recusada', 'mutirao_inclusao_digital.pdf', 'Recusada: a declaração não traz o período. Peça outra com as datas.'),
      A('a09', 'Semana Acadêmica de Sistemas 2024', 'i31', '2024-10-21', 1, 'validada', 'semana_academica_2024.pdf'),
      A('a10', 'Semana Acadêmica de Sistemas 2025', 'i31', '2025-10-20', 1, 'validada', 'semana_academica_2025.pdf'),
      A('a11', 'Monitoria de Programação Orientada a Objetos', 'i32', '2025-04-09', 1, 'validada', 'monitoria_poo_2025-1.pdf'),
      A('a12', 'Monitoria de Estrutura de Dados', 'i32', '2025-08-11', 2, 'validada', 'monitoria_ed_2025-2_2026-1.pdf'),
      A('a13', 'Programa de inovação, fase 1', 'i34', '2026-09-30', 1, 'validada', 'programa_inovacao_fase1.pdf'),
      A('a14', 'Maratona de programação regional', 'i34', '2026-10-17', 1, 'em_analise', 'maratona_regional_2026.pdf'),
      A('a15', 'Curso de Docker na prática (40 h)', 'i35', '2026-02-15', 40, 'validada', 'curso_docker_40h.pdf'),
      A('a16', 'Encontro de desenvolvedores do Paraná', 'i31', '2026-08-29', 1, 'aguardando_documento', ''),
    ];
    const componentes = [
      { id: 'c1', nome: 'Disciplinas com carga extensionista', exigido: 240, desc: 'Carga de extensão que vem nas disciplinas obrigatórias do curso.' },
      { id: 'c2', nome: 'Projeto de Extensão em Sistemas (componente curricular)', exigido: 60, desc: 'Participação em equipe executora de projeto ou evento de extensão registrado.' },
    ];
    const E = (id, titulo, componente, data, horas, situacao, comprovante) => ({ id, titulo, componente, data, horas, situacao, comprovante, observacao: '', arquivada: false });
    const extensao = [
      E('e01', 'Engenharia de Software II', 'c1', '2024-12-12', 60, 'validada', 'historico_2024-2.pdf'),
      E('e02', 'Interação Humano-Computador', 'c1', '2025-07-04', 60, 'validada', 'historico_2025-1.pdf'),
      E('e03', 'Gestão de Projetos', 'c1', '2025-12-15', 60, 'validada', 'historico_2025-2.pdf'),
      E('e04', 'Olimpíada Tecnológica Regional (equipe executora)', 'c2', '2026-10-17', 40, 'em_analise', 'olimpiada_tecnologica_40h.pdf'),
    ];
    const ev = (dias, quem, tipo, alvo, nome, acao, mud = []) => ({ id: 'v' + Math.random().toString(36).slice(2, 8), em: new Date(Date.now() - dias * 864e5).toISOString(), quem, tipo, alvo, nome, acao, mud });
    const eventos = [
      ev(9, 'coordenacao', 'atividade', 'a13', 'Programa de inovação, fase 1', 'validou', [['situacao', 'em_analise', 'validada']]),
      ev(6, 'coordenacao', 'atividade', 'a08', 'Mutirão de inclusão digital no bairro', 'recusou', [['situacao', 'em_analise', 'recusada'], ['observacao', '', 'Recusada: a declaração não traz o período. Peça outra com as datas.']]),
      ev(4, 'estudante', 'atividade', 'a14', 'Maratona de programação regional', 'enviou para análise', [['situacao', 'aguardando_documento', 'em_analise'], ['comprovante', '', 'maratona_regional_2026.pdf']]),
      ev(3, 'estudante', 'extensao', 'e04', 'Olimpíada Tecnológica Regional (equipe executora)', 'criou'),
      ev(1, 'estudante', 'atividade', 'a06', 'Fiscal do ENEM, dois dias de aplicação', 'criou'),
    ];
    return { itens, atividades, componentes, extensao, eventos, perfil: 'estudante', guia: { atividades: true, extensao: true, regras: true } };
  }
  let db;
  try { db = JSON.parse(localStorage.getItem(CHAVE)) || semente(); } catch { db = semente(); }
  if (!db.guia) db.guia = {};
  const salvarDb = () => { try { localStorage.setItem(CHAVE, JSON.stringify(db)); } catch {} };
  const item = (id) => db.itens.find((i) => i.id === id);
  const comp = (id) => db.componentes.find((c) => c.id === id);
  const compCurto = (id) => (id === 'c1' ? 'Disciplinas' : 'Projeto de extensão');
  const perfil = () => PERFIS[db.perfil];
  const coord = () => db.perfil === 'coordenacao';

  // ---------------- regra de pontos ----------------
  function pontos(a) {
    const it = item(a.item);
    if (!it || !(a.q > 0)) return 0;
    return it.unidade === 'horas' ? Math.floor(a.q / it.divisor) * it.valor : a.q * it.valor;
  }
  const regraTxt = (it) => it.unidade === 'horas' ? `${it.valor} pts a cada ${it.divisor} h` : `${it.valor} pts por ${it.unidade}`;
  const unidadeRot = (it) => !it ? 'Quantidade' : it.unidade === 'horas' ? 'Horas' : it.unidade === 'semestre' ? 'Semestres' : 'Quantidade';
  const qTxt = (a) => { const it = item(a.item); if (!it) return a.q; return it.unidade === 'horas' ? `${a.q} h` : it.unidade === 'semestre' ? pl(a.q, 'semestre', 'semestres') : pl(a.q, 'atividade', 'atividades'); };
  const CONF = ['validada'];
  const PROJ = ['validada', 'em_analise', 'aguardando_documento', 'planejada'];
  function placar(sits) {
    const porItem = {};
    db.atividades.filter((a) => !a.arquivada && sits.includes(a.situacao)).forEach((a) => { porItem[a.item] = (porItem[a.item] || 0) + pontos(a); });
    const g = { 1: 0, 2: 0, 3: 0 };
    db.itens.forEach((it) => { g[it.grupo] += Math.min(porItem[it.id] || 0, it.teto); });
    let total = 0;
    [1, 2, 3].forEach((k) => { g[k] = Math.min(g[k], GRUPOS[k].max); total += g[k]; });
    return { g, total, porItem };
  }
  const extHoras = (cid, sits = ['validada']) => db.extensao.filter((e) => !e.arquivada && e.componente === cid && sits.includes(e.situacao)).reduce((s, e) => s + e.horas, 0);

  // ---------------- rota (lei 10) ----------------
  let R = { pg: 'painel', q: '', f: {}, ord: 'data', dir: 'desc', p: 1, n: 10, ver: null, aba: 'dados' };
  let F = null, C = null, EXP = null, VISTA = null, MENU = false, DROP = false, SEC = null, PASSO = null;
  function url() {
    const qs = [];
    if (R.q) qs.push('q=' + encodeURIComponent(R.q));
    Object.entries(R.f).forEach(([k, v]) => v && qs.push(`${k}=${v}`));
    if (R.p > 1) qs.push('p=' + R.p);
    if (R.n !== 10) qs.push('linhas=' + R.n);
    if (R.ver) qs.push('ver=' + R.ver);
    if (R.ver && R.aba !== 'dados') qs.push('aba=' + R.aba);
    if (F) qs.push(F.id ? 'editar=' + F.id : 'novo=1');
    return `horas.exemplo/#/${R.pg}${qs.length ? '?' + qs.join('&') : ''}`;
  }
  const atualizaUrl = () => { const u = document.getElementById('janelaUrl'); if (u) u.textContent = url(); };
  const rolagem = () => raiz.querySelector('#hzRolagem');
  function ir(pg, extra = {}) {
    R = { pg, q: '', f: {}, ord: pg === 'historico' ? 'em' : pg === 'regras' ? 'cod' : 'data', dir: pg === 'regras' ? 'asc' : 'desc', p: 1, n: R.n, ver: null, aba: 'dados', ...extra };
    EXP = null; MENU = false; PASSO = null; SEC = secaoDe(pg); render(); const r = rolagem(); if (r) r.scrollTop = 0;
  }

  // ---------------- casca: topo, menu em blocos, gaveta ----------------
  const NAV = [
    { id: 'inicio', sec: 'Início', ic: 'casa', itens: [['painel', 'Painel']] },
    { id: 'acomp', sec: 'Acompanhamento', ic: 'lista', itens: [['atividades', 'Atividades complementares'], ['extensao', 'Extensão']] },
    { id: 'consulta', sec: 'Consulta', ic: 'livro', itens: [['regras', 'Regulamento'], ['historico', 'Histórico']] },
  ];
  const secaoDe = (pg) => NAV.find((s) => s.itens.some(([p]) => p === pg))?.id;
  SEC = secaoDe(R.pg);
  function contador(pg) {
    if (pg === 'atividades') return db.atividades.filter((a) => !a.arquivada && (coord() ? a.situacao === 'em_analise' : ['aguardando_documento', 'recusada'].includes(a.situacao))).length;
    if (pg === 'extensao') return coord() ? db.extensao.filter((e) => !e.arquivada && e.situacao === 'em_analise').length : 0;
    return 0;
  }
  function menuHtml() {
    return `<nav class="adm-menu" aria-label="Menu principal">${NAV.map((s) => {
      const aberto = SEC === s.id, soma = s.itens.reduce((t, [pg]) => t + contador(pg), 0);
      return `<div class="box ${aberto ? 'open' : ''}"><button type="button" class="head" data-a="sec" data-v="${s.id}" aria-expanded="${aberto}">
        <span class="head-chip">${ic(s.ic, 14)}</span><span class="head-label">${s.sec}</span>
        ${!aberto && soma ? `<span class="item-badge" aria-label="${soma} pedem atenção">${soma}</span>` : ''}${ic('baixo', 12).replace('class="ic"', 'class="ic head-arrow"')}</button>
        ${aberto ? `<ul class="items">${s.itens.map(([pg, t]) => { const n = contador(pg); return `<li class="${R.pg === pg ? 'current' : ''}"><a href="#" data-a="nav" data-v="${pg}" ${R.pg === pg ? 'aria-current="page"' : ''}><span class="item-label">${t}</span>${n ? `<span class="item-badge" aria-label="${n} pedem atenção">${n}</span>` : ''}</a></li>`; }).join('')}</ul><div class="foot"></div>` : ''}
      </div>`;
    }).join('')}</nav><p class="hz-menu-pe">Bacharelado em Sistemas · ingresso em ${dt(INGRESSO)}. Dados fictícios, só neste navegador.</p>`;
  }
  function casca() {
    const pf = perfil();
    raiz.innerHTML = `<div class="adm hz ${MENU ? 'menu-aberto' : ''}">
      <header class="hz-topo">
        <button type="button" class="hz-hamb" data-a="menu" aria-label="Abrir menu" aria-expanded="${MENU}">${ic('menu', 20)}</button>
        <button type="button" class="hz-logo" data-a="nav" data-v="painel" aria-label="Horas, ir para o painel"><span class="hz-logo-mark">${ic('relogio', 18)}</span><span class="hz-logo-name">Horas</span></button>
        <div class="hz-titulo"><strong>Painel do curso</strong><span>${esc(pf.papel)}</span></div>
        <div class="hz-perfil">
          <button type="button" class="hz-pill" data-a="perfil" aria-haspopup="menu" aria-expanded="${DROP}"><span class="hz-pill-ic">${ic('usuario', 14)}</span><span class="hz-pill-nome">${esc(pf.nome)} (${esc(pf.login)})</span>${ic('baixo', 12).replace('class="ic"', 'class="ic hz-pill-seta"')}</button>
          ${DROP ? `<div class="hz-painel" role="menu">
            <div class="hz-who"><span class="hz-avatar">${pf.ini}</span><div class="hz-who-t"><strong>${esc(pf.nome)}</strong><span>${esc(pf.papel)} · ${esc(pf.login)}</span></div></div>
            <div class="hz-divisor"></div><p class="hz-painel-rot">Ver o sistema como</p>
            ${Object.entries(PERFIS).map(([k, v]) => `<button type="button" class="hz-pitem" role="menuitemradio" aria-checked="${db.perfil === k}" data-a="como" data-v="${k}">${ic(k === 'estudante' ? 'usuario' : 'escudo', 15)}<span>${esc(v.nome)}<small>${esc(v.papel)}</small></span>${db.perfil === k ? ic('check', 14) : ''}</button>`).join('')}
          </div>` : ''}
        </div>
      </header>
      <div class="hz-rolagem" id="hzRolagem"><div class="hz-corpo">
        <aside class="hz-lateral">${menuHtml()}</aside>
        <main class="hz-palco" id="hzPalco"></main>
      </div></div>
      <div class="hz-gaveta"><div class="hz-gaveta-fundo" data-a="menu"></div><div class="hz-gaveta-caixa" role="dialog" aria-modal="true" aria-label="Menu">
        <div class="hz-gaveta-cab">Menu<button type="button" data-a="menu" aria-label="Fechar menu">${ic('x', 18)}</button></div>
        <div class="hz-gaveta-corpo">${MENU ? menuHtml() : ''}</div></div></div>
      <div id="hzCamadas"></div>
    </div>`;
  }

  // ---------------- peças de página ----------------
  const cab = (t, sub, acoes = '') => `<header class="adm-page-header"><div class="text"><h1>${t}</h1><p>${sub}</p></div>${acoes ? `<div class="actions">${acoes}</div>` : ''}</header>`;
  const GUIAS = {
    atividades: { intro: 'Registre o que fez, anexe o comprovante e acompanhe a análise da coordenação.', passos: [
      ['cadastrar', 'Cadastrar', 'mais', '#hzNovo', 'Use “Nova atividade”: título, item do regulamento, data e quantidade. Os pontos aparecem na hora.'],
      ['achar', 'Achar na lista', 'busca', '#hzBarra', 'Busque por nome, item ou arquivo e filtre por grupo e situação. O filtro mora no endereço.'],
      ['abrir', 'Abrir a ficha', 'doc', '#hzLista', 'Clique numa linha para ver tudo, com as abas de dados e histórico. Dali você envia, edita ou arquiva.'],
      ['acompanhar', 'Acompanhar', 'grafico', '[data-v="painel"].hz-logo', 'O painel soma o que foi validado, por grupo, com mínimo e teto.'],
    ] },
    extensao: { intro: 'Horas de extensão contam separadas dos pontos, por componente curricular.', passos: [
      ['comp', 'Ver componentes', 'camadas', '#hzComps', 'Cada componente tem as horas exigidas. Clique para abrir e ver as atividades dele.'],
      ['cadastrar', 'Cadastrar', 'mais', '#hzNovo', 'Registre a atividade com as horas da declaração e o comprovante.'],
      ['abrir', 'Abrir a ficha', 'doc', '#hzLista', 'Clique numa linha para ver os dados e o histórico.'],
    ] },
    regras: { intro: 'Os itens que valem ponto, a regra de cada um e o teto.', passos: [
      ['grupos', 'Grupos', 'camadas', '#hzGrupos', 'Cada grupo tem mínimo e teto. O total exigido é 70 pontos.'],
      ['item', 'Abrir um item', 'livro', '#hzLista', 'Abra um item e use a aba Atividades: cada linha abre ali mesmo, com “Abrir em Atividades”.'],
    ] },
  };
  function guia(pg) {
    const G = GUIAS[pg]; if (!G) return '';
    if (!db.guia[pg]) return `<button type="button" class="adm-btn guia-reabrir" data-a="guia-abrir" data-v="${pg}">${ic('ajuda', 15)}Como funciona esta tela</button>`;
    const p = G.passos.find((s) => s[0] === PASSO);
    return `<section class="guia" aria-label="Como funciona esta tela"><header class="guia-topo"><div><h2>Como funciona esta tela</h2><p>${G.intro}</p></div>
      <button type="button" class="adm-btn guia-esconder" data-a="guia-fechar" data-v="${pg}">${ic('x', 14)}Entendi, esconder</button></header>
      <ol class="guia-passos">${G.passos.map(([id, t, i], k) => `<li class="guia-item"><button type="button" class="guia-passo" data-a="passo" data-v="${id}" aria-expanded="${PASSO === id}"><span class="guia-bolha">${ic(i, 18)}</span><span class="guia-num">${k + 1}</span><span>${t}</span></button></li>`).join('')}</ol>
      ${p ? `<div class="guia-texto" role="region" aria-live="polite"><strong>${p[1]}.</strong> ${p[4]} <span class="guia-dica">A parte da tela correspondente ficou destacada.</span></div>` : '<p class="guia-ajuda">Toque num passo para ver a explicação.</p>'}</section>`;
  }

  // ---------------- painel ----------------
  function pgPainel() {
    const c = placar(CONF), p = placar(PROJ);
    const falta = Math.max(0, TOTAL - c.total);
    const ext = db.componentes.reduce((s, k) => s + Math.min(extHoras(k.id), k.exigido), 0), extReq = db.componentes.reduce((s, k) => s + k.exigido, 0);
    const pendGrupo = [1, 2, 3].filter((k) => c.g[k] < GRUPOS[k].min);
    const frase = falta === 0 && !pendGrupo.length ? 'Tudo cumprido: pode montar a entrega.' : `Faltam ${falta} pontos${pendGrupo.length ? ` e o mínimo do ${pendGrupo.map((k) => 'Grupo ' + k).join(' e do ')}` : ''}.`;
    const atencao = [];
    db.atividades.filter((a) => !a.arquivada).forEach((a) => {
      if (a.situacao === 'aguardando_documento') atencao.push([a, badge(a.situacao), 'Falta o comprovante']);
      if (a.situacao === 'recusada') atencao.push([a, badge(a.situacao), 'Corrija e reenvie']);
      if (coord() && a.situacao === 'em_analise') atencao.push([a, badge(a.situacao), 'Para validar']);
    });
    db.itens.forEach((it) => { const v = p.porItem[it.id] || 0; if (v > it.teto) atencao.push([{ id: null, item: it.id, titulo: `Item ${it.cod} passou do teto` }, bdg('warning', 'triangulo', `${v} previstos, contam ${it.teto}`), 'Regulamento']); });
    const pc = (v, m) => Math.min(100, 100 * v / m).toFixed(1) + '%';
    const barra = (k) => { const G = GRUPOS[k]; const st = c.g[k] >= G.min ? 'mínimo atingido' : `faltam ${G.min - c.g[k]} para o mínimo`;
      return `<button type="button" class="ov-barra-l" data-a="grupo" data-v="${k}" title="Ver as atividades do grupo"><div class="ov-barra-cab">${esc(G.nome)}<span>${c.g[k]} / ${G.max} · ${st}</span></div>
        <div class="ov-barra"><i class="proj" style="width:0" data-w="${pc(p.g[k], G.max)}"></i><i class="conf" style="width:0" data-w="${pc(c.g[k], G.max)}"></i><em style="left:${pc(G.min, G.max)}"></em></div></button>`; };
    const hero = (i, l, n, d, cor, k) => `<article class="ov-hero ${cor}" style="--i:${k}"><header><span class="ov-ico">${ic(i, 18)}</span><span class="ov-hero-l">${l}</span></header><span class="ov-hero-n" data-n="${n}">0</span><span class="ov-hero-d">${d}</span></article>`;
    return cab('Visão geral', esc(frase)) + `
      <div class="ov-heroes">${hero('premio', 'Pontos validados', c.total, `de ${TOTAL} exigidos`, '', 0)}${hero('alvo', 'Faltam', falta, falta ? 'para fechar os 70' : 'pronto para entregar', 'alerta', 1)}${hero('grafico', 'Previsto', p.total, 'contando o que está em andamento', 'info', 2)}${hero('pessoas', 'Extensão', ext, `de ${extReq} h exigidas`, '', 3)}</div>
      <div class="ov-grade">
        <section class="ov-card"><div class="ov-card-cab"><h2>Pontos por grupo</h2><span>mínimo e teto de cada um</span></div>${[1, 2, 3].map(barra).join('')}
          <div class="ov-legenda"><span><i></i>validado</span><span><i class="p"></i>previsto</span><span><i class="m"></i>mínimo do grupo</span></div></section>
        <section class="ov-card"><div class="ov-card-cab"><h2>Pedem atenção</h2><span>${pl(atencao.length, 'registro', 'registros')}</span></div>
          ${atencao.length ? `<div class="ov-lista">${atencao.slice(0, 5).map(([a, b, t]) => `<button type="button" class="ov-at" data-a="${a.id ? 'abrir' : 'abrir-item'}" data-v="${a.id || a.item}"><div><b>${esc(a.titulo)}</b><small>${b} <span class="adm-cel-sub" style="display:inline;margin-left:6px">${esc(t)}</span></small></div>${ic('setaDir', 16)}</button>`).join('')}</div>` : `<div class="adm-vazio">${ic('ok', 22)}<b>Tudo em dia.</b></div>`}
        </section>
      </div>
      <section class="ov-card"><div class="ov-card-cab"><h2>Extensão curricular</h2><span>em horas, separada dos pontos</span></div>
        ${db.componentes.map((k) => { const v = extHoras(k.id), pv = extHoras(k.id, ['validada', 'em_analise']); return `<button type="button" class="ov-barra-l" data-a="abrir-comp" data-v="${k.id}"><div class="ov-barra-cab">${esc(k.nome)}<span>${v} / ${k.exigido} h</span></div><div class="ov-barra"><i class="proj" style="width:0" data-w="${pc(pv, k.exigido)}"></i><i class="conf" style="width:0" data-w="${pc(v, k.exigido)}"></i></div></button>`; }).join('')}
      </section>`;
  }

  // ---------------- listas ----------------
  const ACAO_COR = { criou: ['info', 'mais'], editou: ['', 'lapis'], 'enviou para análise': ['info', 'enviar'], validou: ['success', 'ok'], recusou: ['error', 'recusa'], arquivou: ['warning', 'arquivo'], restaurou: ['success', 'restaurar'] };
  const acaoBadge = (a) => { const [c, i] = ACAO_COR[a] || ['', 'info']; return bdg(c, i, a[0].toUpperCase() + a.slice(1)); };
  const LISTAS = {
    atividades: {
      dados: () => db.atividades, busca: (a) => [a.titulo, item(a.item)?.nome, item(a.item)?.cod, a.comprovante, a.observacao].join(' '), ph: 'Buscar por nome, item ou arquivo',
      filtros: [
        { k: 'grupo', todos: 'Todos os grupos', ops: [['1', 'Grupo 1'], ['2', 'Grupo 2'], ['3', 'Grupo 3']], t: (a, v) => String(item(a.item)?.grupo) === v },
        { k: 'sit', todos: 'Todas as situações', ops: Object.entries(SIT).map(([k, v]) => [k, v.t]), t: (a, v) => a.situacao === v },
      ],
      ord: { titulo: (a) => norm(a.titulo), data: (a) => a.data, pontos: (a) => pontos(a) },
      cols: [['titulo', 'Atividade'], ['item', 'Item'], ['data', 'Data'], ['pontos', 'Pontos'], ['sit', 'Situação']],
      linha: (a) => { const it = item(a.item); return `<td class="adm-cel-principal"><span class="adm-cel-titulo">${esc(a.titulo)}</span><span class="adm-cel-sub">${esc(qTxt(a))}${a.comprovante ? ' · comprovante anexado' : ''}</span></td>
        <td data-label="Item">${chip(`${it?.cod} · G${it?.grupo}`, 'hash', 'code', `title="${esc(it?.nome)}"`)}</td>
        <td data-label="Data" class="adm-cel-data">${dt(a.data)}</td><td data-label="Pontos" class="adm-cel-num">${pontos(a)} pts</td><td data-label="Situação">${a.arquivada ? bArq : badge(a.situacao)}</td>`; },
    },
    extensao: {
      dados: () => db.extensao, busca: (e) => [e.titulo, comp(e.componente)?.nome, e.comprovante].join(' '), ph: 'Buscar por nome ou arquivo',
      filtros: [
        { k: 'comp', todos: 'Todos os componentes', ops: [['c1', 'Disciplinas'], ['c2', 'Projeto de extensão']], t: (e, v) => e.componente === v },
        { k: 'sit', todos: 'Todas as situações', ops: [['em_analise', 'Em análise'], ['validada', 'Validada'], ['recusada', 'Recusada']], t: (e, v) => e.situacao === v },
      ],
      ord: { titulo: (e) => norm(e.titulo), data: (e) => e.data, horas: (e) => e.horas },
      cols: [['titulo', 'Atividade'], ['comp', 'Componente'], ['data', 'Data'], ['horas', 'Horas'], ['sit', 'Situação']],
      linha: (e) => `<td class="adm-cel-principal"><span class="adm-cel-titulo">${esc(e.titulo)}</span><span class="adm-cel-sub">${e.comprovante ? esc(e.comprovante) : 'sem comprovante'}</span></td>
        <td data-label="Componente">${chip(compCurto(e.componente), 'camadas')}</td>
        <td data-label="Data" class="adm-cel-data">${dt(e.data)}</td><td data-label="Horas" class="adm-cel-num">${e.horas} h</td><td data-label="Situação">${e.arquivada ? bArq : badge(e.situacao)}</td>`,
    },
    regras: {
      dados: () => db.itens, busca: (i) => [i.cod, i.nome].join(' '), ph: 'Buscar por código ou descrição',
      filtros: [{ k: 'grupo', todos: 'Todos os grupos', ops: [['1', 'Grupo 1'], ['2', 'Grupo 2'], ['3', 'Grupo 3']], t: (i, v) => String(i.grupo) === v }],
      ord: { cod: (i) => i.cod, teto: (i) => i.teto },
      cols: [['nome', 'Item'], ['cod', 'Código'], ['regra', 'Regra'], ['teto', 'Teto'], ['uso', 'Usado']],
      linha: (i) => { const u = Math.min(placar(PROJ).porItem[i.id] || 0, i.teto); return `<td class="adm-cel-principal"><span class="adm-cel-titulo">${esc(i.nome)}</span><span class="adm-cel-sub">${esc(GRUPOS[i.grupo].curto)}</span></td>
        <td data-label="Código">${chip(`${i.cod} · G${i.grupo}`, 'hash', 'code')}</td><td data-label="Regra" class="adm-cel-data">${regraTxt(i)}</td><td data-label="Teto" class="adm-cel-num">${i.teto} pts</td>
        <td data-label="Usado">${u === i.teto ? bdg('warning', 'triangulo', `${u}/${i.teto} no teto`) : `<span class="adm-cel-num">${u}/${i.teto}</span>`}</td>`; },
      semArq: true,
    },
    historico: {
      dados: () => db.eventos, busca: (v) => [v.nome, v.acao, PERFIS[v.quem]?.nome].join(' '), ph: 'Buscar por registro ou pessoa',
      filtros: [{ k: 'acao', todos: 'Todas as ações', ops: [['criou', 'Criou'], ['editou', 'Editou'], ['enviou para análise', 'Enviou'], ['validou', 'Validou'], ['recusou', 'Recusou'], ['arquivou', 'Arquivou'], ['restaurou', 'Restaurou']], t: (v, x) => v.acao === x }],
      ord: { em: (v) => v.em },
      cols: [['alvo', 'Registro'], ['quem', 'Quem'], ['acao', 'Ação'], ['em', 'Quando']],
      linha: (v) => `<td class="adm-cel-principal"><span class="adm-cel-titulo">${esc(v.nome)}</span><span class="adm-cel-sub">${v.tipo === 'extensao' ? 'Extensão' : 'Atividade complementar'}</span></td>
        <td data-label="Quem">${chip(`${PERFIS[v.quem]?.nome} (${PERFIS[v.quem]?.login})`, v.quem === 'estudante' ? 'usuario' : 'escudo')}</td>
        <td data-label="Ação">${acaoBadge(v.acao)}</td><td data-label="Quando" class="adm-cel-data">${dth(v.em)}</td>`,
      semArq: true, expande: true,
    },
  };
  function base(L) { let xs = L.dados().slice(); if (!L.semArq) xs = xs.filter((x) => !!x.arquivada === (R.f.arq === '1')); return xs; }
  function filtrados(L) {
    let xs = base(L);
    if (R.q) { const q = norm(R.q); xs = xs.filter((x) => norm(L.busca(x)).includes(q)); }
    L.filtros.forEach((f) => { if (R.f[f.k]) xs = xs.filter((x) => f.t(x, R.f[f.k])); });
    const fn = L.ord[R.ord] || Object.values(L.ord)[0];
    xs.sort((a, b) => { const x = fn(a), y = fn(b); return (x > y ? 1 : x < y ? -1 : 0) * (R.dir === 'asc' ? 1 : -1); });
    return xs;
  }
  function lista(pg) {
    const L = LISTAS[pg];
    const selects = L.filtros.map((f) => `<select class="adm-select" data-filtro="${f.k}" aria-label="${f.todos}"><option value="">${f.todos} (${base(L).length})</option>${f.ops.map(([v, t]) => `<option value="${esc(v)}" ${R.f[f.k] === v ? 'selected' : ''}>${esc(t)} (${base(L).filter((x) => f.t(x, v)).length})</option>`).join('')}</select>`).join('');
    const arq = L.semArq ? '' : `<button type="button" class="adm-btn" data-a="arq" aria-pressed="${R.f.arq === '1'}">${ic('arquivo', 15)}${R.f.arq === '1' ? 'Voltar às ativas' : 'Arquivadas'}</button>`;
    const limpar = R.q || Object.values(R.f).some((v) => v && v !== '1') ? `<button type="button" class="adm-btn" data-a="limpar">${ic('x', 15)}Limpar filtros</button>` : '';
    return `<div class="adm-toolbar" id="hzBarra"><div>
        <form class="adm-search" role="search" data-busca><input id="hzBusca" class="adm-input" type="search" placeholder="${L.ph}" value="${esc(R.q)}" aria-label="Buscar"><button type="submit" class="lupa" aria-label="Buscar">${ic('busca', 15)}</button></form>
        ${selects}</div><div>${arq}${limpar}</div></div>
      <div id="hzLista">${listaCorpo(pg)}</div>`;
  }
  function paginador(total, pags) {
    const nums = [];
    for (let i = 1; i <= pags; i++) if (i === 1 || i === pags || Math.abs(i - R.p) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…');
    return `<div class="adm-pag"><div><label class="ir">Ir para <input class="adm-input curto" type="number" min="1" max="${pags}" data-ir aria-label="Ir para a página"></label>
      <label>Mostrar linhas <select class="adm-select" data-linhas>${[5, 10, 25].map((n) => `<option ${R.n === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
      <div><span class="count">${total ? `<strong>${(R.p - 1) * R.n + 1} – ${Math.min(R.p * R.n, total)}</strong> de ${total}` : '0 de 0'}</span>
      <span class="pages"><button type="button" class="pag arrow" data-a="pag" data-v="${R.p - 1}" ${R.p <= 1 ? 'disabled' : ''} aria-label="Página anterior">${ic('esq', 14)}</button>
      ${nums.map((n) => n === '…' ? '<span class="pag">…</span>' : `<button type="button" class="pag ${n === R.p ? 'current' : ''}" data-a="pag" data-v="${n}" ${n === R.p ? 'aria-current="page"' : ''}>${n}</button>`).join('')}
      <button type="button" class="pag arrow" data-a="pag" data-v="${R.p + 1}" ${R.p >= pags ? 'disabled' : ''} aria-label="Próxima página">${ic('dir', 14)}</button></span></div></div>`;
  }
  function listaCorpo(pg) {
    const L = LISTAS[pg];
    const xs = filtrados(L);
    const pags = Math.max(1, Math.ceil(xs.length / R.n));
    R.p = Math.min(R.p, pags);
    const pag = xs.slice((R.p - 1) * R.n, R.p * R.n);
    const th = L.cols.map(([k, t]) => { const o = L.ord[k]; const s = R.ord === k ? (R.dir === 'asc' ? 'ascending' : 'descending') : 'none';
      return `<th ${o ? `aria-sort="${s}"` : ''}>${o ? `<button type="button" class="adm-sort" data-a="ord" data-v="${k}">${t}${ic(R.ord === k && R.dir === 'asc' ? 'setaCima' : 'setaBaixo', 12)}</button>` : t}</th>`; }).join('') + '<th><span class="sr-only">Abrir</span></th>';
    const rows = pag.map((x) => {
      const aberta = R.ver === x.id || EXP === x.id;
      let tr = `<tr data-adm-id="${x.id}" data-a="${L.expande ? 'exp' : 'abrir'}" data-v="${x.id}" tabindex="0" ${aberta ? 'data-adm-aberta' : VISTA === x.id ? 'data-adm-ultima' : ''} ${L.expande ? `aria-expanded="${EXP === x.id}"` : ''}>${L.linha(x)}<td class="adm-cel-abrir"><span class="adm-row-arrow ${L.expande ? 'exp' : ''}" aria-hidden="true">${ic('dir', 15)}</span></td></tr>`;
      if (L.expande && EXP === x.id) tr += `<tr class="adm-exp-linha"><td colspan="${L.cols.length + 1}"><div class="adm-exp">${mudancas(x)}<div class="adm-exp-acoes"><button type="button" class="adm-btn sm" data-a="abrir" data-v="${x.alvo}">${ic('abrirEm', 14)}Abrir em ${x.tipo === 'extensao' ? 'Extensão' : 'Atividades'}</button></div></div></td></tr>`;
      return tr;
    }).join('');
    const vazio = `<div class="adm-vazio">${ic('busca', 22)}<b>Nada encontrado.</b>Nenhum registro com esses filtros.<button type="button" class="adm-btn sm" data-a="limpar" style="margin-top:6px">Limpar filtros</button></div>`;
    return `<div class="adm-table-card">${pag.length ? `<div class="adm-table-scroll"><table class="adm-table"><thead><tr>${th}</tr></thead><tbody>${rows}</tbody></table></div>` : vazio}</div>${paginador(xs.length, pags)}`;
  }

  function pgAtividades() {
    return cab('Atividades complementares', 'O que você fez ou planeja fazer, com o comprovante e a situação de cada uma. Clique numa linha para ver os detalhes.', `<button type="button" class="adm-btn adm-btn-primary" id="hzNovo" data-a="novo" data-v="atividade">${ic('mais', 15)}Nova atividade</button>`) + guia('atividades') + lista('atividades');
  }
  function pgExtensao() {
    const cards = db.componentes.map((k) => { const v = extHoras(k.id); return `<button type="button" class="ov-resumo" data-a="abrir-comp" data-v="${k.id}"><b>${esc(k.nome)}</b><span>${v} de ${k.exigido} h validadas · faltam ${Math.max(0, k.exigido - v)} h</span><div class="ov-barra"><i class="conf" style="width:${Math.min(100, 100 * v / k.exigido)}%"></i></div></button>`; }).join('');
    return cab('Extensão', 'Horas de extensão curricular, por componente. Separadas das atividades complementares.', `<button type="button" class="adm-btn adm-btn-primary" id="hzNovo" data-a="novo" data-v="extensao">${ic('mais', 15)}Nova atividade de extensão</button>`) +
      guia('extensao') + `<div class="ov-dois" id="hzComps">${cards}</div>` + lista('extensao');
  }
  function pgRegras() {
    return cab('Regulamento', 'Os itens que valem ponto, a regra de cada um e o teto. Clique num item para ver as atividades dele.') + guia('regras') +
      `<div class="adm-aviso info">${ic('info', 16)}<div>Total exigido: <b>${TOTAL} pontos</b>, com o mínimo de cada grupo. Só vale o que foi feito depois do ingresso (${dt(INGRESSO)}).</div></div>` +
      `<div class="ov-dois" id="hzGrupos" style="grid-template-columns:repeat(auto-fit,minmax(12rem,1fr))">${[1, 2, 3].map((k) => `<button type="button" class="ov-resumo" data-a="filtro-grupo" data-v="${k}"><b>${esc(GRUPOS[k].nome.split(' · ')[0])} · ${esc(GRUPOS[k].curto)}</b><span>mínimo ${GRUPOS[k].min}, teto ${GRUPOS[k].max}</span></button>`).join('')}</div>` + lista('regras');
  }
  function pgHistorico() {
    return cab('Histórico', 'Quem fez o quê, com o antes e o depois. Clique numa linha para ver as mudanças ali mesmo.') + lista('historico');
  }

  // ---------------- histórico/auditoria ----------------
  const ROT = { titulo: 'Título', item: 'Item', data: 'Data', q: 'Quantidade', situacao: 'Situação', comprovante: 'Comprovante', observacao: 'Observação', componente: 'Componente', horas: 'Horas', arquivada: 'Arquivada' };
  function valTxt(k, v) {
    if (v === '' || v == null) return '—';
    if (k === 'situacao') return SIT[v]?.t || v;
    if (k === 'item') { const i = item(v); return i ? `${i.cod} · ${i.nome}` : v; }
    if (k === 'componente') return comp(v)?.nome || v;
    if (k === 'data') return dt(v);
    if (k === 'arquivada') return v ? 'Sim' : 'Não';
    return String(v);
  }
  function mudancas(v) {
    if (!v.mud?.length) return `<div class="adm-mud"><div>${v.acao === 'criou' ? 'Registro criado.' : 'Sem mudança de campo.'}</div></div>`;
    return `<div class="adm-mud">${v.mud.map(([k, de, para]) => `<div><span class="k">${ROT[k] || k}</span><s>${esc(valTxt(k, de))}</s>${ic('setaDir', 13)}<ins>${esc(valTxt(k, para))}</ins></div>`).join('')}</div>`;
  }
  function registrar(tipo, x, acao, mud = []) { db.eventos.push({ id: 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), em: new Date().toISOString(), quem: db.perfil, tipo, alvo: x.id, nome: x.titulo, acao, mud }); }
  const histDe = (id) => db.eventos.filter((v) => v.alvo === id).sort((x, y) => y.em.localeCompare(x.em));
  const histHtml = (hist) => hist.length ? `<ul class="adm-hist">${hist.map((v) => `<li><div>${acaoBadge(v.acao)}<b>${esc(PERFIS[v.quem].nome)}</b><small>${dth(v.em)}</small></div>${mudancas(v)}</li>`).join('')}</ul>` : `<div class="adm-vazio">${ic('hist', 22)}<b>Ainda sem histórico.</b></div>`;

  // ---------------- modal de detalhe: ficha + abas + seções ----------------
  function achar(id) {
    const a = db.atividades.find((x) => x.id === id); if (a) return ['atividade', a];
    const e = db.extensao.find((x) => x.id === id); if (e) return ['extensao', e];
    const i = item(id); if (i) return ['item', i];
    const c = comp(id); if (c) return ['comp', c];
    return [null, null];
  }
  const campo = (rot, v, cl = 'c6') => `<div class="adm-leitura-campo ${cl}"><span class="adm-leitura-rotulo">${rot}</span><div class="adm-leitura-valor ${v === '' || v == null ? 'vazio' : ''}">${v === '' || v == null ? 'Não informado' : v}</div></div>`;
  const data = (iso) => `<span class="adm-leitura-data">${ic('cal', 14)}${dt(iso)}</span>`;
  const secao = (t, i, campos) => `<section class="adm-leitura-secao"><h3 class="adm-leitura-titulo">${ic(i, 15)}${t}</h3><div class="adm-leitura-grade">${campos}</div></section>`;
  const meta = (pares) => pares.map(([k, v]) => `<div class="adm-ficha-item"><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  const btn = (cls, a, i, t, extra = '') => `<button type="button" class="adm-btn ${cls}" data-a="${a}" ${extra}>${ic(i, 15)}${t}</button>`;
  function fichaAtividade(a) {
    const it = item(a.item), hist = histDe(a.id);
    let pri = '';
    const acoes = [];
    if (!a.arquivada) {
      if (!coord() && ['planejada', 'aguardando_documento'].includes(a.situacao)) pri = btn('adm-btn-primary', 'enviar', 'enviar', 'Enviar para análise');
      if (!coord() && a.situacao === 'recusada') pri = btn('adm-btn-primary', 'editar', 'lapis', 'Corrigir e reenviar');
      if (coord() && a.situacao === 'em_analise') { pri = btn('adm-btn-success', 'validar', 'check', 'Validar'); acoes.push(btn('adm-btn-danger-soft', 'recusar', 'recusa', 'Recusar')); }
      if (!pri && (a.situacao !== 'validada' || coord())) pri = btn('adm-btn-primary', 'editar', 'lapis', 'Editar');
      else if (pri && !pri.includes('"editar"') && (a.situacao !== 'validada' || coord())) acoes.unshift(btn('', 'editar', 'lapis', 'Editar'));
      acoes.push(btn('adm-btn-danger-soft', 'arquivar', 'arquivo', 'Arquivar'));
    } else acoes.push(btn('', 'restaurar', 'restaurar', 'Restaurar'));
    const corpo = R.aba === 'historico' ? histHtml(hist) :
      (a.situacao === 'recusada' && a.observacao ? `<div class="adm-aviso erro">${ic('recusa', 16)}<div>${esc(a.observacao)}</div></div>` : '') +
      (a.situacao === 'aguardando_documento' ? `<div class="adm-aviso alerta">${ic('ampulheta', 16)}<div>Feita, mas falta o comprovante. Anexe e envie para análise.</div></div>` : '') +
      secao('Atividade', 'lista', campo('Título', esc(a.titulo), 'c8') + campo('Data', data(a.data), 'c4') +
        campo('Item do regulamento', `${chipBtn(it.cod + ' · G' + it.grupo, 'hash', 'abrir-item', it.id)} ${esc(it.nome)}`, 'c12') +
        campo(unidadeRot(it), esc(qTxt(a)), 'c4') + campo('Regra', regraTxt(it), 'c4') + campo('Pontos', `<b>${pontos(a)}</b> no ${esc(GRUPOS[it.grupo].nome.split(' · ')[0])}`, 'c4')) +
      secao('Comprovação', 'clipe', campo('Situação', a.arquivada ? bArq : badge(a.situacao), 'c4') + campo('Comprovante', a.comprovante ? chip(a.comprovante, 'doc', 'code') : '', 'c8') + campo('Observação', esc(a.observacao), 'c12'));
    return { ic: 'lista', tipo: 'Atividade complementar', badges: a.arquivada ? bArq : badge(a.situacao), tit: a.titulo, sub: esc(qTxt(a)),
      meta: meta([['Item', chip(`${it.cod} · G${it.grupo}`, 'hash', 'code')], ['Data', dt(a.data)], ['Pontos', `${pontos(a)} pts`]]), pri, acoes: acoes.join(''), abas: [['dados', 'Dados'], ['historico', 'Histórico', hist.length]], corpo };
  }
  function fichaExtensao(e) {
    const hist = histDe(e.id);
    let pri = ''; const acoes = [];
    if (!e.arquivada) {
      if (coord() && e.situacao === 'em_analise') { pri = btn('adm-btn-success', 'validar', 'check', 'Validar'); acoes.push(btn('adm-btn-danger-soft', 'recusar', 'recusa', 'Recusar')); }
      if (e.situacao !== 'validada' || coord()) { if (pri) acoes.unshift(btn('', 'editar', 'lapis', 'Editar')); else pri = btn('adm-btn-primary', 'editar', 'lapis', 'Editar'); }
      acoes.push(btn('adm-btn-danger-soft', 'arquivar', 'arquivo', 'Arquivar'));
    } else acoes.push(btn('', 'restaurar', 'restaurar', 'Restaurar'));
    const corpo = R.aba === 'historico' ? histHtml(hist) :
      secao('Atividade de extensão', 'pessoas', campo('Título', esc(e.titulo), 'c8') + campo('Data', data(e.data), 'c4') +
        campo('Componente', chipBtn(comp(e.componente).nome, 'camadas', 'abrir-comp', e.componente), 'c8') + campo('Horas', e.horas + ' h', 'c4')) +
      secao('Comprovação', 'clipe', campo('Situação', e.arquivada ? bArq : badge(e.situacao), 'c4') + campo('Comprovante', e.comprovante ? chip(e.comprovante, 'doc', 'code') : '', 'c8') + campo('Observação', esc(e.observacao), 'c12'));
    return { ic: 'pessoas', tipo: 'Extensão', badges: e.arquivada ? bArq : badge(e.situacao), tit: e.titulo, sub: '',
      meta: meta([['Componente', chip(compCurto(e.componente), 'camadas')], ['Data', dt(e.data)], ['Horas', e.horas + ' h']]), pri, acoes: acoes.join(''), abas: [['dados', 'Dados'], ['historico', 'Histórico', hist.length]], corpo };
  }
  // aba de tabela relacionada: a linha abre no lugar, com tudo + ações do dia a dia + "Abrir em …"
  function abaLinhas(xs, tipo) {
    if (!xs.length) return `<div class="adm-vazio">${ic('lista', 22)}<b>Nenhuma atividade ainda.</b></div>`;
    const qt = tipo === 'extensao' ? 'Horas' : 'Pontos';
    return `<div class="adm-table-card"><div class="adm-table-scroll"><table class="adm-table"><thead><tr><th>Atividade</th><th>Data</th><th>${qt}</th><th>Situação</th><th><span class="sr-only">Abrir</span></th></tr></thead><tbody>${xs.map((x) => {
      let tr = `<tr data-adm-id="${x.id}" data-a="exp" data-v="${x.id}" tabindex="0" ${EXP === x.id ? 'data-adm-aberta' : ''} aria-expanded="${EXP === x.id}"><td class="adm-cel-principal"><span class="adm-cel-titulo">${esc(x.titulo)}</span></td><td data-label="Data" class="adm-cel-data">${dt(x.data)}</td><td data-label="${qt}" class="adm-cel-num">${tipo === 'extensao' ? x.horas + ' h' : pontos(x) + ' pts'}</td><td data-label="Situação">${badge(x.situacao)}</td><td class="adm-cel-abrir"><span class="adm-row-arrow exp" aria-hidden="true">${ic('dir', 15)}</span></td></tr>`;
      if (EXP === x.id) tr += `<tr class="adm-exp-linha"><td colspan="5"><div class="adm-exp"><div class="adm-leitura-grade">${tipo === 'extensao' ? campo('Horas', x.horas + ' h', 'c3') : campo(unidadeRot(item(x.item)), esc(qTxt(x)), 'c3')}${campo('Comprovante', x.comprovante ? chip(x.comprovante, 'doc', 'code') : '', 'c6')}${campo('Data', data(x.data), 'c3')}${campo('Observação', esc(x.observacao), 'c12')}</div>
        <div class="adm-exp-acoes">${coord() && x.situacao === 'em_analise' ? `<button type="button" class="adm-btn adm-btn-success sm" data-a="validar-linha" data-v="${x.id}">${ic('check', 14)}Validar</button>` : ''}<button type="button" class="adm-btn sm" data-a="abrir-em" data-v="${x.id}">${ic('abrirEm', 14)}Abrir em ${tipo === 'extensao' ? 'Extensão' : 'Atividades'}</button></div></div></td></tr>`;
      return tr;
    }).join('')}</tbody></table></div></div>`;
  }
  function fichaItem(it) {
    const xs = db.atividades.filter((a) => !a.arquivada && a.item === it.id).sort((a, b) => b.data.localeCompare(a.data));
    const usado = placar(PROJ).porItem[it.id] || 0;
    const corpo = R.aba === 'atividades' ? abaLinhas(xs, 'atividade') :
      secao('Item do regulamento', 'livro', campo('Código', chip(it.cod, 'hash', 'code'), 'c3') + campo('Grupo', esc(GRUPOS[it.grupo].nome), 'c9') + campo('Descrição', esc(it.nome), 'c12')) +
      secao('Pontuação', 'premio', campo('Regra', regraTxt(it), 'c4') + campo('Teto do item', it.teto + ' pts', 'c4') + campo('Previsto', `${usado} pts${usado > it.teto ? ` · ${usado - it.teto} passam do teto` : ''}`, 'c4'));
    return { ic: 'livro', tipo: 'Item do regulamento', badges: usado >= it.teto ? bdg('warning', 'triangulo', 'No teto') : '', tit: it.nome, sub: '',
      meta: meta([['Código', chip(it.cod, 'hash', 'code')], ['Grupo', chip(GRUPOS[it.grupo].curto, 'camadas')], ['Teto', it.teto + ' pts']]), pri: '', acoes: '', abas: [['dados', 'Dados'], ['atividades', 'Atividades', xs.length]], corpo };
  }
  function fichaComp(k) {
    const xs = db.extensao.filter((e) => !e.arquivada && e.componente === k.id).sort((a, b) => b.data.localeCompare(a.data));
    const v = extHoras(k.id);
    const corpo = R.aba === 'atividades' ? abaLinhas(xs, 'extensao') :
      secao('Componente', 'camadas', campo('Nome', esc(k.nome), 'c12') + campo('Descrição', esc(k.desc), 'c12')) +
      secao('Horas', 'relogio', campo('Exigido', k.exigido + ' h', 'c4') + campo('Validado', v + ' h', 'c4') + campo('Falta', Math.max(0, k.exigido - v) + ' h', 'c4'));
    return { ic: 'camadas', tipo: 'Componente de extensão', badges: v >= k.exigido ? bdg('success', 'ok', 'Cumprido') : bdg('', 'relogio', `${v} de ${k.exigido} h`), tit: k.nome, sub: '',
      meta: meta([['Exigido', k.exigido + ' h'], ['Validado', v + ' h']]), pri: `<button type="button" class="adm-btn adm-btn-primary" data-a="novo" data-v="extensao" data-comp="${k.id}">${ic('mais', 15)}Nova atividade</button>`, acoes: '', abas: [['dados', 'Dados'], ['atividades', 'Atividades', xs.length]], corpo };
  }
  const caixa = (cls, rot, cab, corpo, pe = '') => `<div class="adm-det" ${rot}><div class="adm-det-fundo" data-a="${cls.includes('confirma') ? 'nao' : cls.includes('form') ? 'cancelar' : 'fechar'}"></div><div class="adm-det-caixa ${cls}" tabindex="-1">${cab}${corpo}${pe}</div></div>`;
  function cabeca(o, idT, fechar = 'fechar') {
    return `<button type="button" class="adm-det-x" data-a="${fechar}" title="Fechar" aria-label="Fechar">${ic('x', 16)}</button>
      <div class="adm-det-cabeca"><div class="adm-ficha"><span class="adm-ficha-icone ${o.icCls || ''}" aria-hidden="true">${ic(o.ic, 20)}</span>
        <div class="adm-ficha-textos"><div class="adm-ficha-rotulo"><span>${o.tipo}</span>${o.badges || ''}</div><h2 class="adm-ficha-titulo" id="${idT}">${esc(o.tit)}</h2>
        ${o.sub || o.meta ? `<div class="adm-ficha-linha"><div class="adm-ficha-sub">${o.sub || ''}</div><dl class="adm-ficha-meta">${o.meta || ''}</dl></div>` : ''}</div>
        <div class="adm-ficha-botoes">${o.pri || ''}</div></div><div class="adm-ficha-acoes">${o.acoes || ''}</div></div>`;
  }
  function modalFicha() {
    const [tipo, x] = achar(R.ver);
    if (!x) { R.ver = null; return ''; }
    const f = { atividade: fichaAtividade, extensao: fichaExtensao, item: fichaItem, comp: fichaComp }[tipo](x);
    return caixa('', 'role="dialog" aria-modal="true" aria-labelledby="hzMt"', cabeca(f, 'hzMt'),
      `<div class="adm-det-corpo"><div class="adm-tabs" role="tablist" aria-label="Partes do registro">${f.abas.map(([k, t, n]) => `<button type="button" class="adm-tab" role="tab" id="hzAba-${k}" data-a="aba" data-v="${k}" aria-selected="${R.aba === k}" tabindex="${R.aba === k ? 0 : -1}">${t}${n != null ? `<span class="count">${n}</span>` : ''}</button>`).join('')}</div>
      <div role="tabpanel" aria-labelledby="hzAba-${R.aba}">${f.corpo}</div></div>`);
  }

  // ---------------- formulário (05-FORMULARIO §5: vermelho + mensagem + foco no primeiro errado) ----------------
  function abrirForm(tipo, x, extra = {}) {
    const b = tipo === 'atividade' ? { titulo: '', item: '', data: '', q: '', situacao: 'planejada', comprovante: '', observacao: '' }
      : { titulo: '', componente: extra.comp || '', data: '', horas: '', situacao: 'em_analise', comprovante: '', observacao: '' };
    const vals = x ? Object.fromEntries(Object.keys(b).map((k) => [k, x[k] ?? ''])) : b;
    if (x && tipo === 'atividade' && x.situacao === 'recusada' && !coord()) vals.situacao = 'em_analise';
    F = { tipo, id: x?.id || null, vals: { ...vals, ...(extra.vals || {}) }, erros: extra.erros || {}, geral: null, salvando: false };
    renderCamadas();
    if (Object.keys(F.erros).length) focarPrimeiroInvalido(); else setTimeout(() => raiz.querySelector('.hz-form [name]')?.focus({ preventScroll: true }), 30);
  }
  function opsSit(tipo) {
    const todas = tipo === 'atividade' ? Object.keys(SIT) : ['em_analise', 'validada', 'recusada'];
    return coord() ? todas : todas.filter((s) => !['validada', 'recusada'].includes(s));
  }
  function fld(k, rot, cls, input, ajuda = '', obrig = true) {
    const e = F.erros[k];
    return `<div class="adm-campo ${cls} ${e ? 'invalido' : ''}" data-campo="${k}"><label class="adm-campo-rotulo ${obrig ? 'obrigatorio' : ''}" for="hz_${k}">${rot}${obrig ? ' <span class="obrig" aria-hidden="true">*</span>' : ''}</label>${input}
      <p class="adm-campo-erro" id="hz_${k}_e" role="alert">${e ? ic('alerta', 13) + esc(e) : ''}</p>${ajuda ? `<p class="adm-campo-ajuda" id="hz_${k}_a">${ajuda}</p>` : ''}</div>`;
  }
  const aria = (k) => `id="hz_${k}" name="${k}" class="adm-form-input" aria-invalid="${!!F.erros[k]}" aria-describedby="hz_${k}_e hz_${k}_a"`;
  const cartao = (t, i, corpo) => `<section class="adm-form-card"><div class="strip">${ic(i, 15)}${t}</div><div class="body"><div class="adm-grid">${corpo}</div></div></section>`;
  function formHtml() {
    const v = F.vals, at = F.tipo === 'atividade';
    const it = at ? item(v.item) : null;
    const pts = at && it ? pontos({ item: v.item, q: +v.q }) : null;
    const ident = at ? `
      ${fld('titulo', 'Título da atividade', 'c12', `<input ${aria('titulo')} value="${esc(v.titulo)}" placeholder="Ex.: Semana Acadêmica de Sistemas 2026" autocomplete="off">`, 'Como aparece no certificado.')}
      ${fld('item', 'Item do regulamento', 'c12', `<select ${aria('item')}><option value="">Selecione…</option>${[1, 2, 3].map((g) => `<optgroup label="${esc(GRUPOS[g].nome)}">${db.itens.filter((i) => i.grupo === g).map((i) => `<option value="${i.id}" ${v.item === i.id ? 'selected' : ''}>${i.cod} · ${esc(i.nome)} (${regraTxt(i)})</option>`).join('')}</optgroup>`).join('')}</select>`, 'Define o grupo e quantos pontos a atividade vale.')}
      ${fld('data', 'Data', 'c4', `<input type="date" ${aria('data')} value="${esc(v.data)}">`, 'Data do certificado (ou do início).')}
      ${fld('q', unidadeRot(it), 'c4', `<input type="number" min="0" step="1" inputmode="numeric" ${aria('q')} value="${esc(v.q)}">`, it ? regraTxt(it) : 'Escolha o item primeiro.')}
      <div class="adm-campo c4"><span class="adm-campo-rotulo">Pontos</span><div class="adm-calc" id="hzPts">${pts == null ? '—' : `${pts} pts · G${it.grupo}`}</div><p class="adm-campo-ajuda">Calculado pelo item.</p></div>`
      : `
      ${fld('titulo', 'Título', 'c12', `<input ${aria('titulo')} value="${esc(v.titulo)}" placeholder="Ex.: Feira de ciências na escola estadual" autocomplete="off">`)}
      ${fld('componente', 'Componente', 'c8', `<select ${aria('componente')}><option value="">Selecione…</option>${db.componentes.map((c) => `<option value="${c.id}" ${v.componente === c.id ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select>`)}
      ${fld('horas', 'Horas', 'c4', `<input type="number" min="0" step="1" inputmode="numeric" ${aria('horas')} value="${esc(v.horas)}">`, 'Como está na declaração.')}
      ${fld('data', 'Data', 'c4', `<input type="date" ${aria('data')} value="${esc(v.data)}">`)}`;
    const comprov = `
      ${fld('situacao', 'Situação', 'c4', `<select ${aria('situacao')}>${opsSit(F.tipo).map((s) => `<option value="${s}" ${v.situacao === s ? 'selected' : ''}>${SIT[s].t}</option>`).join('')}</select>`, coord() ? '' : 'Validar e recusar é da coordenação.')}
      ${fld('comprovante', 'Comprovante', 'c8', `<div class="adm-arquivo"><span class="${v.comprovante ? 'tem' : ''}" id="hzArqNome">${v.comprovante ? esc(v.comprovante) : 'Nenhum arquivo'}</span><label class="adm-btn sm" for="hz_comprovante">${ic('upload', 14)}${v.comprovante ? 'Trocar' : 'Anexar'}</label><input type="file" accept=".pdf,.jpg,.png" id="hz_comprovante" name="comprovante" aria-invalid="${!!F.erros.comprovante}" aria-describedby="hz_comprovante_e hz_comprovante_a"></div>`, 'PDF ou foto. Obrigatório para enviar para análise.', ['em_analise', 'validada'].includes(v.situacao))}
      ${fld('observacao', 'Observação', 'c12', `<textarea ${aria('observacao')} placeholder="Opcional">${esc(v.observacao)}</textarea>`, '', v.situacao === 'recusada')}`;
    const o = { ic: F.id ? 'lapis' : 'mais', tipo: F.id ? 'Editar' : 'Novo cadastro', tit: `${F.id ? 'Editar' : 'Nova'} ${at ? 'atividade' : 'atividade de extensão'}`, sub: F.id ? 'Salvar envia só o que mudou.' : 'Campos com * são obrigatórios.' };
    return `<div class="adm-det"><div class="adm-det-fundo" data-a="cancelar"></div><form class="adm-det-caixa form hz-form" role="dialog" aria-modal="true" aria-labelledby="hzFt" novalidate>${cabeca(o, 'hzFt', 'cancelar')}
      <div class="adm-det-corpo">${F.geral ? `<div class="adm-aviso erro" role="alert">${ic('alerta', 16)}<div>${esc(F.geral)}</div></div>` : ''}
        <div class="adm-aviso info">${ic('info', 16)}<div>Experimente: salve vazio, use data antes de ${dt(INGRESSO)} ou um comprovante já usado (<code>curso_docker_40h.pdf</code>) para ver o erro do front e o do servidor caírem no campo.</div></div>
        ${cartao(at ? 'Identificação' : 'Atividade de extensão', at ? 'hash' : 'pessoas', ident)}${cartao('Comprovação', 'clipe', comprov)}</div>
      <div class="adm-det-pe"><button type="button" class="adm-btn" data-a="cancelar">Cancelar</button><button type="submit" class="adm-btn adm-btn-primary" ${F.salvando ? 'disabled' : ''}>${ic('check', 15)}${F.salvando ? 'Salvando…' : 'Salvar'}</button></div></form></div>`;
  }
  function validar() {
    const v = F.vals, e = {};
    if (!v.titulo.trim()) e.titulo = 'Informe o título da atividade.';
    else if (v.titulo.trim().length < 4) e.titulo = 'Escreva pelo menos 4 letras.';
    if (F.tipo === 'atividade') {
      if (!v.item) e.item = 'Escolha o item do regulamento.';
      const it = item(v.item);
      if (!v.data) e.data = 'Informe a data.';
      if (v.q === '' || v.q == null) e.q = it?.unidade === 'horas' ? 'Informe as horas.' : 'Informe a quantidade.';
      else if (!(+v.q > 0) || !Number.isInteger(+v.q)) e.q = 'Use um número inteiro maior que zero.';
      else if (it && pontos({ item: v.item, q: +v.q }) === 0) e.q = `Com ${v.q} h não soma ponto: este item conta a cada ${it.divisor} h.`;
    } else {
      if (!v.componente) e.componente = 'Escolha o componente.';
      if (v.horas === '' || v.horas == null) e.horas = 'Informe as horas.';
      else if (!(+v.horas > 0) || +v.horas > 400) e.horas = 'Use um número de horas entre 1 e 400.';
      if (!v.data) e.data = 'Informe a data.';
    }
    if (v.data && v.data > HOJE && v.situacao !== 'planejada') e.data = 'Data no futuro: marque como Planejada ou corrija a data.';
    if (['em_analise', 'validada'].includes(v.situacao) && !v.comprovante) e.comprovante = 'Anexe o comprovante para enviar para análise.';
    if (v.situacao === 'recusada' && !v.observacao.trim()) e.observacao = 'Escreva o motivo da recusa para a estudante.';
    return e;
  }
  // "servidor": regras que só o back conhece; responde 422 { errors: { campo: [msg] } }
  function servidor(v) {
    return new Promise((ok) => setTimeout(() => {
      const errors = {};
      if (v.data && v.data < INGRESSO) errors.data = [`Só vale o que foi feito depois do ingresso no curso (${dt(INGRESSO)}).`];
      if (v.comprovante) {
        const outro = [...db.atividades, ...db.extensao].find((x) => !x.arquivada && x.id !== F.id && x.comprovante === v.comprovante);
        if (outro) errors.comprovante = [`Este comprovante já foi usado em “${outro.titulo}”. Um certificado não conta duas vezes.`];
      }
      const lista = F.tipo === 'atividade' ? db.atividades : db.extensao;
      if (lista.some((x) => !x.arquivada && x.id !== F.id && norm(x.titulo) === norm(v.titulo) && x.data === v.data)) errors.titulo = ['Já existe uma atividade com este título nesta data.'];
      ok(Object.keys(errors).length ? { status: 422, errors } : { status: 200 });
    }, 550));
  }
  // uma peça só: põe o foco no primeiro campo inválido, rolando o corpo do modal até ele
  function focarPrimeiroInvalido() {
    setTimeout(() => {
      const form = raiz.querySelector('.hz-form');
      const el = form?.querySelector('[aria-invalid="true"]');
      if (!el) return;
      const corpo = form.querySelector('.adm-det-corpo');
      const c = el.closest('.adm-campo') || el;
      const r = c.getBoundingClientRect(), rc = corpo.getBoundingClientRect();
      corpo.scrollTop = corpo.scrollTop + r.top - rc.top - rc.height / 2 + r.height / 2;
      el.focus({ preventScroll: true });
    }, 0);
  }
  async function enviarForm() {
    F.erros = validar(); F.geral = null;
    if (Object.keys(F.erros).length) { renderCamadas(); focarPrimeiroInvalido(); return; }
    F.salvando = true; renderCamadas();
    const v = { ...F.vals };
    const res = await servidor(v);
    F.salvando = false;
    if (res.status === 422) {
      F.erros = Object.fromEntries(Object.entries(res.errors).map(([k, m]) => [k, m[0]]));
      F.geral = 'O servidor recusou (422). Corrija os campos marcados.';
      renderCamadas(); focarPrimeiroInvalido(); return;
    }
    const lista = F.tipo === 'atividade' ? db.atividades : db.extensao;
    const num = (x) => (x === '' ? '' : +x);
    if (F.tipo === 'atividade') v.q = num(v.q); else v.horas = num(v.horas);
    let x, acao, mud = [];
    if (F.id) {
      x = lista.find((y) => y.id === F.id);
      Object.keys(v).forEach((k) => { if (String(x[k] ?? '') !== String(v[k] ?? '')) mud.push([k, x[k], v[k]]); });
      if (!mud.length) { F = null; renderCamadas(); toast('Nada mudou.'); return; }
      Object.assign(x, v); acao = mud.some(([k, , para]) => k === 'situacao' && para === 'em_analise') ? 'enviou para análise' : 'editou';
    } else {
      const pref = F.tipo === 'atividade' ? 'a' : 'e';
      const n = Math.max(0, ...lista.map((y) => +y.id.slice(1))) + 1;
      x = { id: pref + String(n).padStart(2, '0'), ...v, arquivada: false }; lista.push(x); acao = 'criou';
    }
    registrar(F.tipo, x, acao, mud);
    salvarDb();
    const novo = !F.id; F = null;
    R.ver = x.id; R.aba = 'dados';
    render(); toast(novo ? 'Atividade cadastrada.' : 'Alterações salvas.');
  }

  // ---------------- confirmação ----------------
  function modalConf() {
    if (!C) return '';
    return caixa('estreito confirma', 'role="alertdialog" aria-modal="true" aria-labelledby="hzCt"', cabeca({ ic: C.ic, icCls: C.perigo ? 'erro' : '', tipo: C.tipo, tit: C.tit }, 'hzCt', 'nao'),
      `<div class="adm-det-corpo">${C.corpo}</div>`,
      `<div class="adm-det-pe"><button type="button" class="adm-btn" data-a="nao" id="hzNao">Cancelar</button><button type="button" class="adm-btn ${C.perigo ? 'adm-btn-danger' : 'adm-btn-secondary'}" data-a="sim">${esc(C.sim)}</button></div>`);
  }
  function confirmar(o) { C = o; renderCamadas(); setTimeout(() => (raiz.querySelector('#hzMotivo') || raiz.querySelector('#hzNao'))?.focus({ preventScroll: true }), 30); }

  // ---------------- aviso rápido ----------------
  function toast(t) {
    const hz = raiz.querySelector('.hz'); if (!hz) return;
    hz.querySelector('.hz-toast')?.remove();
    const d = document.createElement('div'); d.className = 'hz-toast'; d.setAttribute('role', 'status'); d.innerHTML = ic('ok', 16) + esc(t);
    hz.appendChild(d); setTimeout(() => d.remove(), 2600);
  }

  // ---------------- render ----------------
  const PAGINAS = { painel: pgPainel, atividades: pgAtividades, extensao: pgExtensao, regras: pgRegras, historico: pgHistorico };
  function render() {
    const r0 = rolagem()?.scrollTop || 0;
    casca();
    const palco = raiz.querySelector('#hzPalco');
    palco.innerHTML = PAGINAS[R.pg]();
    rolagem().scrollTop = r0;
    renderCamadas();
    setTimeout(() => {
      palco.querySelectorAll('[data-w]').forEach((i) => { i.style.width = i.dataset.w; });
      palco.querySelectorAll('[data-n]').forEach((b) => contar(b));
    }, 30);
  }
  function contar(el) {
    const alvo = +el.dataset.n, t0 = performance.now();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = alvo; return; }
    const passo = (t) => { const p = Math.min(1, (t - t0) / 700); el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
    setTimeout(() => { el.textContent = alvo; }, 900);
  }
  function renderCamadas() {
    const c = raiz.querySelector('#hzCamadas'); if (!c) return;
    const corpoAntes = c.querySelector('.adm-det-corpo')?.scrollTop || 0;
    c.innerHTML = (R.ver ? modalFicha() : '') + (F ? formHtml() : '') + (C ? modalConf() : '');
    const novo = c.querySelector('.adm-det:last-child .adm-det-corpo'); if (novo && corpoAntes) novo.scrollTop = corpoAntes;
    atualizaUrl();
  }
  function renderLista() { const c = raiz.querySelector('#hzLista'); if (c) c.innerHTML = listaCorpo(R.pg); atualizaUrl(); }

  // ---------------- ações ----------------
  function abrir(id, aba = 'dados') { const [tipo] = achar(id); if (!tipo) return; R.ver = id; R.aba = aba; EXP = null; renderCamadas(); if (LISTAS[R.pg]) renderLista(); setTimeout(() => raiz.querySelector('.adm-det-x')?.focus({ preventScroll: true }), 30); }
  function fechar() { VISTA = R.ver; R.ver = null; EXP = null; render(); raiz.querySelector(`tr[data-v="${VISTA}"]`)?.focus({ preventScroll: true }); }
  function mudarSituacao(x, tipo, para, acao, obs) {
    const mud = [['situacao', x.situacao, para]];
    if (obs != null) { mud.push(['observacao', x.observacao, obs]); x.observacao = obs; }
    x.situacao = para; registrar(tipo, x, acao, mud); salvarDb();
  }
  raiz.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-a]');
    if (!el || !raiz.contains(el)) { if (DROP && !ev.target.closest('.hz-perfil')) { DROP = false; render(); } return; }
    if (el.tagName === 'A') ev.preventDefault();
    const a = el.dataset.a, v = el.dataset.v;
    if (a !== 'perfil' && a !== 'como' && DROP) DROP = false;
    const [tipo, x] = R.ver ? achar(R.ver) : [null, null];
    switch (a) {
      case 'nav': ir(v); break;
      case 'sec': SEC = SEC === v ? null : v; { const r0 = rolagem().scrollTop; const m = MENU; render(); MENU = m; rolagem().scrollTop = r0; raiz.querySelector(`.hz-lateral [data-a="sec"][data-v="${v}"], .hz-gaveta [data-a="sec"][data-v="${v}"]`)?.focus({ preventScroll: true }); } break;
      case 'menu': MENU = !MENU; render(); if (MENU) setTimeout(() => raiz.querySelector('.hz-gaveta-cab button')?.focus({ preventScroll: true }), 20); else raiz.querySelector('.hz-hamb')?.focus({ preventScroll: true }); break;
      case 'perfil': DROP = !DROP; render(); if (DROP) raiz.querySelector('.hz-pitem[aria-checked="true"]')?.focus({ preventScroll: true }); break;
      case 'como': db.perfil = v; DROP = false; salvarDb(); render(); toast(`Agora como ${PERFIS[v].nome}.`); break;
      case 'grupo': ir('atividades', { f: { grupo: v } }); break;
      case 'filtro-grupo': R.f.grupo = R.f.grupo === v ? '' : v; R.p = 1; render(); break;
      case 'abrir': { const [t] = achar(v); const pg = t === 'atividade' ? 'atividades' : t === 'extensao' ? 'extensao' : null; if (pg && R.pg !== pg) ir(pg); abrir(v); break; }
      case 'abrir-item': if (R.pg !== 'regras') ir('regras'); abrir(v, 'atividades'); break;
      case 'abrir-comp': if (R.pg !== 'extensao') ir('extensao'); abrir(v, 'atividades'); break;
      case 'abrir-em': { const [t] = achar(v); ir(t === 'extensao' ? 'extensao' : 'atividades'); abrir(v); break; }
      case 'fechar': fechar(); break;
      case 'aba': R.aba = v; EXP = null; renderCamadas(); raiz.querySelector(`.adm-tab[data-v="${v}"]`)?.focus({ preventScroll: true }); break;
      case 'exp': EXP = EXP === v ? null : v; if (R.ver) renderCamadas(); else renderLista(); raiz.querySelector(`tr[data-v="${v}"]`)?.focus({ preventScroll: true }); break;
      case 'arq': R.f.arq = R.f.arq === '1' ? '' : '1'; R.p = 1; EXP = null; render(); raiz.querySelector('[data-a="arq"]')?.focus({ preventScroll: true }); break;
      case 'limpar': R.f = R.f.arq === '1' ? { arq: '1' } : {}; R.q = ''; R.p = 1; render(); break;
      case 'ord': if (R.ord === v) R.dir = R.dir === 'asc' ? 'desc' : 'asc'; else { R.ord = v; R.dir = v === 'titulo' || v === 'cod' ? 'asc' : 'desc'; } renderLista(); raiz.querySelector(`.adm-sort[data-v="${v}"]`)?.focus({ preventScroll: true }); break;
      case 'pag': R.p = +v; renderLista(); break;
      case 'passo': {
        PASSO = PASSO === v ? null : v; const alvo = GUIAS[R.pg].passos.find((s) => s[0] === v)?.[3];
        render(); raiz.querySelector(`.guia-passo[data-v="${v}"]`)?.focus({ preventScroll: true });
        if (PASSO && alvo) { const t = raiz.querySelector(alvo); if (t) { const r = t.getBoundingClientRect(), rp = rolagem().getBoundingClientRect(); if (r.top < rp.top || r.bottom > rp.bottom) rolagem().scrollTop += r.top - rp.top - 40; t.classList.add('guia-realce'); setTimeout(() => t.classList.remove('guia-realce'), 2400); } }
        break;
      }
      case 'guia-fechar': db.guia[v] = false; PASSO = null; salvarDb(); render(); raiz.querySelector('.guia-reabrir')?.focus({ preventScroll: true }); break;
      case 'guia-abrir': db.guia[v] = true; salvarDb(); render(); raiz.querySelector('.guia-passo')?.focus({ preventScroll: true }); break;
      case 'novo': abrirForm(v, null, { comp: el.dataset.comp }); break;
      case 'editar': abrirForm(tipo, x); break;
      case 'cancelar': F = null; renderCamadas(); break;
      case 'enviar':
        if (!x.comprovante) { abrirForm('atividade', x, { vals: { situacao: 'em_analise' }, erros: { comprovante: 'Anexe o comprovante para enviar para análise.' } }); break; }
        if (x.data > HOJE) { abrirForm('atividade', x, { vals: { situacao: 'em_analise' }, erros: { data: 'Data no futuro: corrija a data antes de enviar.' } }); break; }
        mudarSituacao(x, tipo, 'em_analise', 'enviou para análise'); render(); toast('Enviada para análise.'); break;
      case 'validar': mudarSituacao(x, tipo, 'validada', 'validou'); render(); toast(tipo === 'extensao' ? 'Horas validadas.' : `Validada: ${pontos(x)} pontos contam agora.`); break;
      case 'validar-linha': { const [t, y] = achar(v); mudarSituacao(y, t, 'validada', 'validou'); renderCamadas(); toast('Validada.'); break; }
      case 'recusar': confirmar({ tipo: 'Recusar', tit: 'Recusar a atividade?', ic: 'recusa', perigo: true, sim: 'Recusar',
        corpo: `<p style="margin:0 0 12px;font-size:.875rem">A estudante vê o motivo e pode corrigir e reenviar.</p><div class="adm-campo" id="hzMotivoC" style="padding:0"><label class="adm-campo-rotulo obrigatorio" for="hzMotivo">Motivo da recusa <span class="obrig" aria-hidden="true">*</span></label><textarea id="hzMotivo" class="adm-form-input" aria-invalid="false" aria-describedby="hzMotivoE"></textarea><p class="adm-campo-erro" id="hzMotivoE" role="alert"></p></div>`,
        sem: () => { const t = raiz.querySelector('#hzMotivo'); const m = t.value.trim(); if (m.length < 10) { raiz.querySelector('#hzMotivoC').classList.add('invalido'); t.setAttribute('aria-invalid', 'true'); raiz.querySelector('#hzMotivoE').innerHTML = ic('alerta', 13) + (m ? 'Explique em pelo menos 10 letras.' : 'Escreva o motivo da recusa.'); t.focus({ preventScroll: true }); return false; } mudarSituacao(x, tipo, 'recusada', 'recusou', 'Recusada: ' + m); toast('Atividade recusada.'); return true; } }); break;
      case 'arquivar': {
        const h = db.eventos.filter((e) => e.alvo === x.id).length;
        confirmar({ tipo: 'Arquivar', tit: `Arquivar “${x.titulo}”?`, ic: 'arquivo', perigo: true, sim: 'Arquivar', corpo: `<p style="margin:0;font-size:.875rem">Nada é apagado: a atividade sai das contas e pode ser restaurada em <b>Arquivadas</b>. O que será afetado:</p>
          <div class="adm-prev"><div><span>${tipo === 'extensao' ? 'Atividade de extensão' : 'Atividade'}</span><b>1</b></div><div><span>Comprovante anexado</span><b>${x.comprovante ? 1 : 0}</b></div><div class="mant"><span>Histórico (mantido)</span><b>${h}</b></div></div>`,
          sem: () => { x.arquivada = true; registrar(tipo, x, 'arquivou', [['arquivada', false, true]]); salvarDb(); R.ver = null; toast('Atividade arquivada.'); return true; } }); break;
      }
      case 'restaurar': x.arquivada = false; registrar(tipo, x, 'restaurou', [['arquivada', true, false]]); salvarDb(); render(); toast('Atividade restaurada.'); break;
      case 'nao': C = null; renderCamadas(); break;
      case 'sim': if (C.sem()) { C = null; render(); } break;
    }
  });
  raiz.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') { if (C) { C = null; renderCamadas(); } else if (F) { F = null; renderCamadas(); } else if (R.ver) fechar(); else if (MENU) { MENU = false; render(); } else if (DROP) { DROP = false; render(); } return; }
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('tr[data-a]')) { ev.preventDefault(); ev.target.click(); return; }
    if (ev.target.matches('.adm-tab') && ['ArrowRight', 'ArrowLeft'].includes(ev.key)) {
      const tabs = [...raiz.querySelectorAll('.adm-tab')]; const i = tabs.indexOf(ev.target);
      tabs[(i + (ev.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length].click();
    }
    if (ev.target.matches('[data-ir]') && ev.key === 'Enter') { ev.preventDefault(); const n = +ev.target.value; if (n >= 1) { R.p = n; renderLista(); } }
  });
  let tBusca;
  function buscaRender() { render(); const i = raiz.querySelector('#hzBusca'); if (i) { i.focus({ preventScroll: true }); i.setSelectionRange(i.value.length, i.value.length); } }
  raiz.addEventListener('input', (ev) => {
    const t = ev.target;
    if (t.id === 'hzBusca') { clearTimeout(tBusca); tBusca = setTimeout(() => { R.q = t.value.trim(); R.p = 1; buscaRender(); }, 200); return; }
    if (!F || !t.name || !t.closest('.hz-form')) return;
    if (t.type === 'file') F.vals.comprovante = t.files[0]?.name || ''; else F.vals[t.name] = t.value;
    // corrigir o campo tira o erro dele (sem mexer no foco)
    if (F.erros[t.name]) {
      delete F.erros[t.name];
      raiz.querySelector(`.adm-campo[data-campo="${t.name}"]`)?.classList.remove('invalido'); t.setAttribute('aria-invalid', 'false'); const e = raiz.querySelector(`#hz_${t.name}_e`); if (e) e.innerHTML = '';
    }
    if (t.type === 'file') { const n = raiz.querySelector('#hzArqNome'); n.textContent = F.vals.comprovante || 'Nenhum arquivo'; n.classList.toggle('tem', !!F.vals.comprovante); }
    if (t.name === 'item' || t.name === 'situacao') { renderCamadas(); raiz.querySelector(`[name="${t.name}"]`)?.focus({ preventScroll: true }); }
    if (t.name === 'q') { const it = item(F.vals.item); const b = raiz.querySelector('#hzPts'); if (b && it) b.textContent = `${pontos({ item: F.vals.item, q: +t.value })} pts · G${it.grupo}`; }
  });
  raiz.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.dataset.filtro) { R.f[t.dataset.filtro] = t.value; R.p = 1; EXP = null; render(); raiz.querySelector(`[data-filtro="${t.dataset.filtro}"]`)?.focus({ preventScroll: true }); return; }
    if (t.matches('[data-linhas]')) { R.n = +t.value; R.p = 1; renderLista(); raiz.querySelector('[data-linhas]')?.focus({ preventScroll: true }); return; }
    if (t.matches('[data-ir]')) { const n = +t.value; if (n >= 1) { R.p = n; renderLista(); } return; }
    if (t.type === 'file' || t.tagName === 'SELECT') t.dispatchEvent(new Event('input', { bubbles: true }));
  });
  raiz.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (ev.target.matches('[data-busca]')) { clearTimeout(tBusca); R.q = raiz.querySelector('#hzBusca').value.trim(); R.p = 1; buscaRender(); return; }
    if (F && !F.salvando) enviarForm();
  });
  document.addEventListener('click', (ev) => { if (DROP && ev.target.isConnected && !raiz.contains(ev.target)) { DROP = false; render(); } });

  document.getElementById('janelaReset')?.addEventListener('click', () => { db = semente(); salvarDb(); F = null; C = null; ir('painel'); toast('Dados de exemplo restaurados.'); });
  render();
})();
