/* Horas · mini-sistema de atividades complementares e extensão, construído no padrão do Trilho.
   Tudo em memória + localStorage. A "URL" do app fica na barra da janela (lei 10) sem mexer no endereço da página. */
(() => {
  'use strict';
  const raiz = document.getElementById('horasApp');
  if (!raiz) return;
  const CHAVE = 'trilho-horas-v1';
  const INGRESSO = '2023-02-27';
  const HOJE = new Date().toISOString().slice(0, 10);
  const POR_PAG = 10;

  // ---------------- ícones (traço do Lucide) ----------------
  const P = {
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
    restaurar: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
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
    esq: '<path d="m15 18-6-6 6-6"/>', dir: '<path d="m9 18 6-6-6-6"/>',
    baixo: '<path d="m6 9 6 6 6-6"/>', cima: '<path d="m18 15-6-6-6 6"/>',
    sair: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    chapeu: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    plano: '<circle cx="12" cy="12" r="10" stroke-dasharray="3.5 3"/>',
    escudo: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    usuario: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  };
  const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dt = (iso) => (iso ? iso.slice(0, 10).split('-').reverse().join('/') : '');
  const dth = (iso) => { const d = new Date(iso); return `${dt(iso)} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const pl = (n, um, muitos) => `${n} ${n === 1 ? um : muitos}`;

  // ---------------- vocabulário (um mapa só, lei 8) ----------------
  const SIT = {
    planejada: { t: 'Planejada', c: 'ne', i: 'plano' },
    aguardando_documento: { t: 'Aguardando documento', c: 'al', i: 'relogio' },
    em_analise: { t: 'Em análise', c: 'in', i: 'busca' },
    validada: { t: 'Validada', c: 'ok', i: 'ok' },
    recusada: { t: 'Recusada', c: 'er', i: 'recusa' },
  };
  const badge = (s) => { const v = SIT[s] || { t: s, c: 'ne', i: 'info' }; return `<span class="hz-bd ${v.c}">${ic(v.i)}${esc(v.t)}</span>`; };
  const bArq = '<span class="hz-bd al">' + ic('arquivo') + 'Arquivada</span>';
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
    return { itens, atividades, componentes, extensao, eventos, perfil: 'estudante', guia: { atividades: true, extensao: true } };
  }
  let db;
  try { db = JSON.parse(localStorage.getItem(CHAVE)) || semente(); } catch { db = semente(); }
  const salvarDb = () => { try { localStorage.setItem(CHAVE, JSON.stringify(db)); } catch {} };
  const item = (id) => db.itens.find((i) => i.id === id);
  const comp = (id) => db.componentes.find((c) => c.id === id);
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
    const g = { 1: 0, 2: 0, 3: 0 }, bruto = { 1: 0, 2: 0, 3: 0 };
    db.itens.forEach((it) => { const v = porItem[it.id] || 0; bruto[it.grupo] += v; g[it.grupo] += Math.min(v, it.teto); });
    let total = 0;
    [1, 2, 3].forEach((k) => { g[k] = Math.min(g[k], GRUPOS[k].max); total += g[k]; });
    return { g, bruto, total, porItem };
  }
  const extHoras = (cid, sits = ['validada']) => db.extensao.filter((e) => !e.arquivada && e.componente === cid && sits.includes(e.situacao)).reduce((s, e) => s + e.horas, 0);

  // ---------------- rota (lei 10) ----------------
  let R = { pg: 'painel', q: '', f: {}, ord: 'data', dir: 'desc', p: 1, ver: null, aba: 'dados' };
  let F = null, C = null, EXP = null, VISTA = null, MENU = false, DROP = false;
  function url() {
    const qs = [];
    if (R.q) qs.push('q=' + encodeURIComponent(R.q));
    Object.entries(R.f).forEach(([k, v]) => v && qs.push(`${k}=${v}`));
    if (R.p > 1) qs.push('p=' + R.p);
    if (R.ver) qs.push('ver=' + R.ver);
    if (R.ver && R.aba !== 'dados') qs.push('aba=' + R.aba);
    if (F) qs.push(F.id ? 'editar=' + F.id : 'novo=1');
    return `horas.exemplo/#/${R.pg}${qs.length ? '?' + qs.join('&') : ''}`;
  }
  const atualizaUrl = () => { const u = document.getElementById('janelaUrl'); if (u) u.textContent = url(); };
  function ir(pg, extra = {}) { R = { pg, q: '', f: {}, ord: pg === 'historico' ? 'em' : pg === 'regras' ? 'cod' : 'data', dir: pg === 'regras' ? 'asc' : 'desc', p: 1, ver: null, aba: 'dados', ...extra }; EXP = null; MENU = false; render(); const p = raiz.querySelector('.hz-palco'); if (p) p.scrollTop = 0; }

  // ---------------- casca ----------------
  const NAV = [
    { sec: 'Acompanhamento', itens: [['painel', 'Painel', 'painel'], ['atividades', 'Atividades complementares', 'lista'], ['extensao', 'Extensão', 'pessoas']] },
    { sec: 'Consulta', itens: [['regras', 'Regulamento', 'livro'], ['historico', 'Histórico', 'hist']] },
  ];
  function contador(pg) {
    if (pg === 'atividades') return db.atividades.filter((a) => !a.arquivada && (coord() ? a.situacao === 'em_analise' : ['aguardando_documento', 'recusada'].includes(a.situacao))).length;
    if (pg === 'extensao') return coord() ? db.extensao.filter((e) => !e.arquivada && e.situacao === 'em_analise').length : 0;
    return 0;
  }
  function casca() {
    const pf = perfil();
    raiz.innerHTML = `<div class="hz ${MENU ? 'menu-aberto' : ''}" id="hz">
      <header class="hz-topo">
        <button class="hz-hamb" data-a="menu" aria-label="Abrir o menu" aria-expanded="${MENU}">${ic('menu')}</button>
        <div class="hz-marca"><i>${ic('chapeu')}</i>Horas</div>
        <div class="hz-perfil">
          <button class="hz-perfil-b" data-a="perfil" aria-haspopup="menu" aria-expanded="${DROP}"><span class="hz-av">${pf.ini}</span><span>${esc(pf.nome)}<small>${esc(pf.papel)}</small></span></button>
          ${DROP ? `<div class="hz-drop" role="menu"><p>Ver o sistema como (lei 13: o que o nível não pode, não aparece):</p>
            ${Object.entries(PERFIS).map(([k, v]) => `<button role="menuitemradio" aria-checked="${db.perfil === k}" data-a="como" data-v="${k}">${ic(k === 'estudante' ? 'usuario' : 'escudo')}<span><b>${esc(v.nome)}</b><small>${esc(v.papel)}</small></span></button>`).join('')}</div>` : ''}
        </div>
      </header>
      <nav class="hz-menu" aria-label="Menu">
        ${NAV.map((s) => `<div class="hz-sec"><div class="hz-sec-t">${s.sec}</div>${s.itens.map(([pg, t, i]) => { const n = contador(pg); return `<button class="hz-item ${R.pg === pg ? 'at' : ''}" data-a="nav" data-v="${pg}" ${R.pg === pg ? 'aria-current="page"' : ''}>${ic(i)}<span>${t}</span>${n ? `<span class="hz-cont" title="Pede atenção">${n}</span>` : ''}</button>`; }).join('')}</div>`).join('')}
        <div class="hz-menu-pe">Bacharelado em Sistemas · ingresso em ${dt(INGRESSO)}<br>Dados fictícios, só neste navegador.</div>
      </nav>
      <div class="hz-veu" data-a="menu"></div>
      <main class="hz-palco" id="hzPalco"></main>
      <div id="hzCamadas"></div>
    </div>`;
  }

  // ---------------- páginas ----------------
  function cab(t, sub, acoes = '') { return `<div class="hz-cab"><h1>${t}</h1>${acoes ? `<div class="hz-acoes">${acoes}</div>` : ''}<p>${sub}</p></div>`; }
  function guia(pg, passos) {
    if (!db.guia[pg]) return '';
    return `<div class="hz-card hz-guia" role="region" aria-label="Como funciona esta tela"><b>${ic('info')}Como funciona esta tela</b>
      ${passos.map(([t, i, alvo], k) => `<button class="hz-passo" data-a="passo" data-v="${alvo}"><i>${ic(i)}</i>${k + 1}. ${t}</button>`).join('')}
      <button class="hz-fechar" data-a="guia-fechar" data-v="${pg}">Esconder</button></div>`;
  }

  function pgPainel() {
    const c = placar(CONF), p = placar(PROJ);
    const falta = Math.max(0, TOTAL - c.total);
    const ext = db.componentes.reduce((s, k) => s + Math.min(extHoras(k.id), k.exigido), 0), extReq = db.componentes.reduce((s, k) => s + k.exigido, 0);
    const pendGrupo = [1, 2, 3].filter((k) => c.g[k] < GRUPOS[k].min);
    const frase = falta === 0 && !pendGrupo.length ? 'Tudo cumprido: pode montar a entrega.' : `Faltam ${falta} pontos${pendGrupo.length ? ` e o mínimo do ${pendGrupo.map((k) => 'Grupo ' + k).join(' e do ')}` : ''}.`;
    const atencao = [];
    db.atividades.filter((a) => !a.arquivada).forEach((a) => {
      if (a.situacao === 'aguardando_documento') atencao.push(['al', 'relogio', a, 'Falta o comprovante']);
      if (a.situacao === 'recusada') atencao.push(['e', 'recusa', a, 'Recusada: corrija e reenvie']);
      if (coord() && a.situacao === 'em_analise') atencao.push(['al', 'busca', a, 'Para validar']);
    });
    db.itens.forEach((it) => { const v = p.porItem[it.id] || 0; if (v > it.teto) atencao.push(['al', 'triangulo', { id: null, item: it.id, titulo: `Item ${it.cod} passou do teto` }, `${v} pts previstos, só ${it.teto} contam`]); });
    const barra = (k) => {
      const G = GRUPOS[k], esc100 = (v) => (100 * v / G.max).toFixed(1) + '%';
      const st = c.g[k] >= G.min ? `mínimo atingido · teto ${G.max}` : `faltam ${G.min - c.g[k]} para o mínimo`;
      return `<div class="hz-grupo" data-a="grupo" data-v="${k}" role="button" tabindex="0" title="Ver as atividades do grupo">
        <div class="hz-grupo-cab">${esc(G.nome)}<span>${c.g[k]} / ${G.max} · ${st}</span></div>
        <div class="hz-barra"><i class="proj" style="width:0" data-w="${esc100(p.g[k])}"></i><i class="conf" style="width:0" data-w="${esc100(c.g[k])}"></i><em data-r="mín ${G.min}" style="left:${esc100(G.min)}"></em></div></div>`;
    };
    return cab('Painel', esc(frase)) + `
      <div class="hz-tiles">
        <div class="hz-card hz-tile"><small>Pontos validados</small><b data-n="${c.total}">0</b><span>de ${TOTAL} exigidos</span></div>
        <div class="hz-card hz-tile realce"><small>Faltam</small><b data-n="${falta}">0</b><span>${falta ? 'para fechar os 70' : 'pronto para entregar'}</span></div>
        <div class="hz-card hz-tile"><small>Previsto</small><b data-n="${p.total}">0</b><span>contando o que está em andamento</span></div>
        <div class="hz-card hz-tile"><small>Extensão</small><b data-n="${ext}">0</b><span>de ${extReq} h exigidas</span></div>
      </div>
      <div class="hz-grade2">
        <section class="hz-card hz-bloco"><h2>Por grupo</h2><p>Cada grupo tem mínimo e teto; o que passa do teto do item ou do grupo não conta.</p>
          ${[1, 2, 3].map(barra).join('')}
          <div class="hz-legenda"><span><i></i>validado</span><span><i class="p"></i>previsto (em análise, aguardando, planejado)</span><span><i class="m"></i>mínimo do grupo</span></div></section>
        <section class="hz-card hz-bloco"><h2>Pede atenção</h2><p>${atencao.length ? 'Clique para abrir o registro.' : 'Nada pendente agora.'}</p>
          <div class="hz-atencao">${atencao.length ? atencao.slice(0, 6).map(([cl, i, a, t]) => `<button class="hz-at ${cl}" data-a="${a.id ? 'abrir' : 'abrir-item'}" data-v="${a.id || a.item}">${ic(i)}<div><b>${esc(a.titulo)}</b><small>${esc(t)}</small></div>${ic('dir')}</button>`).join('') : `<div class="hz-vazio">${ic('ok')}Tudo em dia.</div>`}</div>
        </section>
      </div>
      <section class="hz-card hz-bloco" style="margin-top:14px"><h2>Extensão curricular</h2><p>Conta em horas, separada dos pontos. Um certificado não vale nos dois.</p>
        ${db.componentes.map((k) => { const v = extHoras(k.id), pv = extHoras(k.id, ['validada', 'em_analise']); return `<div class="hz-grupo" data-a="abrir-comp" data-v="${k.id}" role="button" tabindex="0"><div class="hz-grupo-cab">${esc(k.nome)}<span>${v} / ${k.exigido} h</span></div>
          <div class="hz-barra"><i class="proj" style="width:0" data-w="${Math.min(100, 100 * pv / k.exigido)}%"></i><i class="conf" style="width:0" data-w="${Math.min(100, 100 * v / k.exigido)}%"></i></div></div>`; }).join('')}
      </section>`;
  }

  // ----- listas -----
  const LISTAS = {
    atividades: {
      dados: () => db.atividades, tipo: 'atividade',
      busca: (a) => [a.titulo, item(a.item)?.nome, item(a.item)?.cod, a.comprovante, a.observacao].join(' '),
      filtros: [
        { k: 'grupo', ops: [['1', 'Grupo 1'], ['2', 'Grupo 2'], ['3', 'Grupo 3']], t: (a, v) => String(item(a.item)?.grupo) === v },
        { k: 'sit', ops: Object.entries(SIT).map(([k, v]) => [k, v.t]), t: (a, v) => a.situacao === v },
      ],
      ord: { titulo: (a) => norm(a.titulo), data: (a) => a.data, pontos: (a) => pontos(a) },
      cols: [['titulo', 'Atividade'], ['item', 'Item'], ['data', 'Data'], ['pontos', 'Pontos', 'num'], ['sit', 'Situação']],
      linha: (a) => `<td class="tit"><b>${esc(a.titulo)}</b><small>${esc(qTxt(a))}${a.comprovante ? ' · comprovante anexado' : ''}</small></td>
        <td data-r="Item"><span class="hz-ch code" title="${esc(item(a.item)?.nome)}">${esc(item(a.item)?.cod)} · G${item(a.item)?.grupo}</span></td>
        <td class="apag" data-r="Data">${dt(a.data)}</td><td class="num" data-r="Pontos">${pontos(a)}</td><td>${a.arquivada ? bArq : badge(a.situacao)}</td>`,
    },
    extensao: {
      dados: () => db.extensao, tipo: 'extensao',
      busca: (e) => [e.titulo, comp(e.componente)?.nome, e.comprovante].join(' '),
      filtros: [
        { k: 'comp', ops: [['c1', 'Disciplinas'], ['c2', 'Projeto de extensão']], t: (e, v) => e.componente === v },
        { k: 'sit', ops: [['em_analise', 'Em análise'], ['validada', 'Validada'], ['recusada', 'Recusada']], t: (e, v) => e.situacao === v },
      ],
      ord: { titulo: (e) => norm(e.titulo), data: (e) => e.data, horas: (e) => e.horas },
      cols: [['titulo', 'Atividade'], ['comp', 'Componente'], ['data', 'Data'], ['horas', 'Horas', 'num'], ['sit', 'Situação']],
      linha: (e) => `<td class="tit"><b>${esc(e.titulo)}</b><small>${e.comprovante ? esc(e.comprovante) : 'sem comprovante'}</small></td>
        <td data-r="Componente"><span class="hz-ch">${ic('camadas')}${esc(e.componente === 'c1' ? 'Disciplinas' : 'Projeto de extensão')}</span></td>
        <td class="apag" data-r="Data">${dt(e.data)}</td><td class="num" data-r="Horas">${e.horas} h</td><td>${e.arquivada ? bArq : badge(e.situacao)}</td>`,
    },
    regras: {
      dados: () => db.itens, tipo: 'item',
      busca: (i) => [i.cod, i.nome].join(' '),
      filtros: [{ k: 'grupo', ops: [['1', 'Grupo 1'], ['2', 'Grupo 2'], ['3', 'Grupo 3']], t: (i, v) => String(i.grupo) === v }],
      ord: { cod: (i) => i.cod, teto: (i) => i.teto },
      cols: [['cod', 'Item'], ['nome', 'Descrição'], ['regra', 'Regra'], ['teto', 'Teto', 'num'], ['uso', 'Usado', 'num']],
      linha: (i) => { const u = Math.min(placar(PROJ).porItem[i.id] || 0, i.teto); return `<td data-r="Item"><span class="hz-ch code">${i.cod} · G${i.grupo}</span></td><td class="tit"><b>${esc(i.nome)}</b></td>
        <td class="apag" data-r="Regra">${regraTxt(i)}</td><td class="num" data-r="Teto">${i.teto}</td><td class="num" data-r="Usado">${u === i.teto ? `<span class="hz-bd al">${ic('triangulo')}${u}/${i.teto}</span>` : `${u}/${i.teto}`}</td>`; },
      semArq: true,
    },
    historico: {
      dados: () => db.eventos, tipo: 'evento',
      busca: (v) => [v.nome, v.acao, PERFIS[v.quem]?.nome].join(' '),
      filtros: [{ k: 'acao', ops: [['criou', 'Criou'], ['editou', 'Editou'], ['enviou para análise', 'Enviou'], ['validou', 'Validou'], ['recusou', 'Recusou'], ['arquivou', 'Arquivou'], ['restaurou', 'Restaurou']], t: (v, x) => v.acao === x }],
      ord: { em: (v) => v.em },
      cols: [['em', 'Quando'], ['quem', 'Quem'], ['acao', 'Ação'], ['alvo', 'Registro']],
      linha: (v) => `<td class="apag" data-r="Quando">${dth(v.em)}</td><td data-r="Quem">${esc(PERFIS[v.quem]?.nome)} <span class="apag">(${esc(PERFIS[v.quem]?.login)})</span></td>
        <td><span class="hz-bd ${ACAO_COR[v.acao] || 'ne'}">${esc(v.acao[0].toUpperCase() + v.acao.slice(1))}</span></td><td class="tit"><b>${esc(v.nome)}</b><small>${v.tipo === 'extensao' ? 'Extensão' : 'Atividade complementar'}</small></td>`,
      semArq: true, expande: true,
    },
  };
  const ACAO_COR = { criou: 'in', editou: 'ne', 'enviou para análise': 'in', validou: 'ok', recusou: 'er', arquivou: 'al', restaurou: 'ok' };
  function filtrados(L) {
    let xs = L.dados().slice();
    const arq = R.f.arq === '1';
    if (!L.semArq) xs = xs.filter((x) => !!x.arquivada === arq);
    if (R.q) { const q = norm(R.q); xs = xs.filter((x) => norm(L.busca(x)).includes(q)); }
    L.filtros.forEach((f) => { if (R.f[f.k]) xs = xs.filter((x) => f.t(x, R.f[f.k])); });
    const fn = L.ord[R.ord] || Object.values(L.ord)[0];
    xs.sort((a, b) => { const x = fn(a), y = fn(b); return (x > y ? 1 : x < y ? -1 : 0) * (R.dir === 'asc' ? 1 : -1); });
    return xs;
  }
  function contagem(L, f, v) {
    let xs = L.dados();
    if (!L.semArq) xs = xs.filter((x) => !!x.arquivada === (R.f.arq === '1'));
    return xs.filter((x) => f.t(x, v)).length;
  }
  function lista(pg) {
    const L = LISTAS[pg];
    const segs = L.filtros.map((f) => `<div class="hz-segs" role="group" aria-label="Filtro">${f.ops.map(([v, t]) => `<button class="hz-seg" data-a="seg" data-k="${f.k}" data-v="${v}" aria-pressed="${R.f[f.k] === v}">${esc(t)} <small>${contagem(L, f, v)}</small></button>`).join('')}</div>`).join('');
    const arq = L.semArq ? '' : `<button class="hz-seg" data-a="seg" data-k="arq" data-v="1" aria-pressed="${R.f.arq === '1'}">${ic('arquivo')}Arquivadas</button>`;
    return `<div class="hz-card" id="hzLista"><div class="hz-ferr"><label class="hz-busca">${ic('busca')}<input id="hzBusca" type="search" placeholder="Buscar por nome, item, comprovante…" value="${esc(R.q)}" aria-label="Buscar"></label>${segs}${arq}</div><div id="hzListaCorpo">${listaCorpo(pg)}</div></div>`;
  }
  function listaCorpo(pg) {
    const L = LISTAS[pg];
    const xs = filtrados(L);
    const pags = Math.max(1, Math.ceil(xs.length / POR_PAG));
    R.p = Math.min(R.p, pags);
    const pag = xs.slice((R.p - 1) * POR_PAG, R.p * POR_PAG);
    const ativos = Object.entries(R.f).filter(([, v]) => v);
    const chipsAtivos = ativos.length || R.q ? `<div class="hz-filtros-ativos">${xs.length} ${xs.length === 1 ? 'resultado' : 'resultados'} ${R.q ? `<button data-a="limpar" data-k="q">“${esc(R.q)}” ${ic('x')}</button>` : ''}${ativos.map(([k, v]) => { const f = L.filtros.find((x) => x.k === k); const t = k === 'arq' ? 'Arquivadas' : f?.ops.find((o) => o[0] === v)?.[1]; return `<button data-a="limpar" data-k="${k}">${esc(t)} ${ic('x')}</button>`; }).join('')}</div>` : '';
    const th = L.cols.map(([k, t, cl]) => { const o = L.ord[k]; return `<th class="${cl || ''} ${o ? 'ord' : ''}" ${o ? `data-a="ord" data-v="${k}" aria-sort="${R.ord === k ? (R.dir === 'asc' ? 'ascending' : 'descending') : 'none'}"` : ''}>${t}${R.ord === k ? ic(R.dir === 'asc' ? 'cima' : 'baixo') : ''}</th>`; }).join('');
    const rows = pag.map((x) => {
      const aberta = R.ver === x.id || EXP === x.id;
      let tr = `<tr data-a="${L.expande ? 'exp' : 'abrir'}" data-v="${x.id}" tabindex="0" class="${aberta ? 'aberta' : VISTA === x.id ? 'vista' : ''}" aria-expanded="${L.expande ? EXP === x.id : ''}">${L.linha(x)}</tr>`;
      if (L.expande && EXP === x.id) tr += `<tr class="hz-linha-exp"><td colspan="${L.cols.length}"><div class="hz-exp">${mudancas(x)}<div style="margin-top:10px"><button class="hz-btn mini" data-a="abrir" data-v="${x.alvo}">${ic('sair')}Abrir em ${x.tipo === 'extensao' ? 'Extensão' : 'Atividades'}</button></div></div></td></tr>`;
      return tr;
    }).join('');
    const vazio = `<div class="hz-vazio">${ic('busca')}Nada encontrado com esses filtros.<br><button class="hz-btn mini" style="margin-top:8px" data-a="limpar" data-k="*">Limpar filtros</button></div>`;
    return chipsAtivos + (pag.length ? `<table class="hz-tab"><thead><tr>${th}</tr></thead><tbody>${rows}</tbody></table>` : vazio) +
      `<div class="hz-pag"><span>${xs.length ? `${(R.p - 1) * POR_PAG + 1}–${Math.min(R.p * POR_PAG, xs.length)} de ${xs.length}` : ''}</span><button class="hz-icb" data-a="pag" data-v="${R.p - 1}" ${R.p <= 1 ? 'disabled' : ''} aria-label="Página anterior">${ic('esq')}</button><span>Página ${R.p} de ${pags}</span><button class="hz-icb" data-a="pag" data-v="${R.p + 1}" ${R.p >= pags ? 'disabled' : ''} aria-label="Próxima página">${ic('dir')}</button></div>`;
  }

  function pgAtividades() {
    return cab('Atividades complementares', 'O que você fez ou planeja fazer, com o comprovante e a situação de cada uma.', `<button class="hz-btn pri" id="hzNovo" data-a="novo" data-v="atividade">${ic('mais')}Nova atividade</button>`) +
      guia('atividades', [['Cadastre o que fez', 'mais', '#hzNovo'], ['Anexe o comprovante', 'upload', '#hzLista'], ['Envie para análise', 'enviar', '#hzLista'], ['Acompanhe no painel', 'painel', '[data-v="painel"].hz-item']]) + lista('atividades');
  }
  function pgExtensao() {
    const cards = db.componentes.map((k) => { const v = extHoras(k.id); return `<div class="hz-card hz-regra" data-a="abrir-comp" data-v="${k.id}" role="button" tabindex="0" style="cursor:pointer"><b>${esc(k.nome)}</b><span>${v} de ${k.exigido} h validadas · faltam ${Math.max(0, k.exigido - v)} h</span>
      <div class="hz-barra" style="margin-top:10px"><i class="conf" style="width:${Math.min(100, 100 * v / k.exigido)}%"></i></div></div>`; }).join('');
    return cab('Extensão', 'Horas de extensão curricular, por componente. Separadas das atividades complementares.', `<button class="hz-btn pri" data-a="novo" data-v="extensao">${ic('mais')}Nova atividade de extensão</button>`) +
      `<div class="hz-regras" style="grid-template-columns:repeat(2,minmax(0,1fr))">${cards}</div>` + lista('extensao');
  }
  function pgRegras() {
    return cab('Regulamento', 'Os itens que valem ponto, a regra de cada um e o teto. Clique num item para ver as atividades dele.') +
      `<div class="hz-regras">${[1, 2, 3].map((k) => `<div class="hz-card hz-regra"><b>${esc(GRUPOS[k].nome.split(' · ')[0])}</b><span>${esc(GRUPOS[k].curto)}: mínimo ${GRUPOS[k].min}, teto ${GRUPOS[k].max}</span></div>`).join('')}</div>` +
      `<div class="hz-alerta in">${ic('info')}<div>Total exigido: <b>${TOTAL} pontos</b>, com o mínimo de cada grupo. Só vale o que foi feito depois do ingresso (${dt(INGRESSO)}), e a entrega só com os ${TOTAL} completos.</div></div>` + lista('regras');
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
    if (!v.mud?.length) return `<div class="hz-mud"><div>${v.acao === 'criou' ? 'Registro criado.' : 'Sem mudança de campo.'}</div></div>`;
    return `<div class="hz-mud">${v.mud.map(([k, de, para]) => `<div><span class="k">${ROT[k] || k}</span><s>${esc(valTxt(k, de))}</s>→<ins>${esc(valTxt(k, para))}</ins></div>`).join('')}</div>`;
  }
  function registrar(tipo, x, acao, mud = []) { db.eventos.push({ id: 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), em: new Date().toISOString(), quem: db.perfil, tipo, alvo: x.id, nome: x.titulo, acao, mud }); }

  // ---------------- modal de detalhe ----------------
  function achar(id) {
    return db.atividades.find((a) => a.id === id) ? ['atividade', db.atividades.find((a) => a.id === id)]
      : db.extensao.find((e) => e.id === id) ? ['extensao', db.extensao.find((e) => e.id === id)]
      : db.itens.find((i) => i.id === id) ? ['item', item(id)]
      : db.componentes.find((c) => c.id === id) ? ['comp', comp(id)] : [null, null];
  }
  const campo = (rot, v, cl = '') => `<div class="hz-c ${cl}"><span class="rot">${rot}</span><div class="hz-val ${v === '' || v == null ? 'vazio' : ''}">${v === '' || v == null ? 'Não informado' : v}</div></div>`;
  function fichaAtividade(a) {
    const it = item(a.item), hist = db.eventos.filter((v) => v.alvo === a.id).sort((x, y) => y.em.localeCompare(x.em));
    const abas = [['dados', 'Dados'], ['historico', 'Histórico', hist.length]];
    const acoes = [];
    if (!a.arquivada) {
      if (!coord() && ['planejada', 'aguardando_documento'].includes(a.situacao)) acoes.push(`<button class="hz-btn pri" data-a="enviar">${ic('enviar')}Enviar para análise</button>`);
      if (!coord() && a.situacao === 'recusada') acoes.push(`<button class="hz-btn pri" data-a="editar">${ic('lapis')}Corrigir e reenviar</button>`);
      if (coord() && a.situacao === 'em_analise') acoes.push(`<button class="hz-btn ok" data-a="validar">${ic('check')}Validar</button>`, `<button class="hz-btn perigo" data-a="recusar">${ic('recusa')}Recusar</button>`);
      if (a.situacao !== 'validada' || coord()) acoes.push(`<button class="hz-btn" data-a="editar">${ic('lapis')}Editar</button>`);
    }
    const dir = a.arquivada ? `<button class="hz-btn" data-a="restaurar">${ic('restaurar')}Restaurar</button>` : `<button class="hz-btn perigo" data-a="arquivar">${ic('arquivo')}Arquivar</button>`;
    let corpo;
    if (R.aba === 'historico') corpo = hist.length ? `<ul class="hz-hist">${hist.map((v) => `<li><b>${esc(PERFIS[v.quem].nome)}</b> ${esc(v.acao)} <small>· ${dth(v.em)}</small>${mudancas(v)}</li>`).join('')}</ul>` : `<div class="hz-vazio">${ic('hist')}Ainda sem histórico.</div>`;
    else corpo = (a.situacao === 'recusada' && a.observacao ? `<div class="hz-alerta er">${ic('recusa')}<div>${esc(a.observacao)}</div></div>` : '') +
      (a.situacao === 'aguardando_documento' ? `<div class="hz-alerta al">${ic('relogio')}<div>Feita, mas falta o comprovante. Anexe e envie para análise.</div></div>` : '') +
      `<div class="hz-secao"><h3>Atividade</h3><div class="hz-campos">${campo('Título', esc(a.titulo), 'c8')}${campo('Data', dt(a.data))}
        ${campo('Item do regulamento', `<span class="hz-ch code link" data-a="abrir-item" data-v="${it.id}">${it.cod}</span> ${esc(it.nome)}`, 'c12')}
        ${campo(unidadeRot(it), esc(qTxt(a)))}${campo('Regra', regraTxt(it))}${campo('Pontos', `<b>${pontos(a)}</b> no ${esc(GRUPOS[it.grupo].nome.split(' · ')[0])}`)}</div></div>
      <div class="hz-secao"><h3>Comprovação</h3><div class="hz-campos">${campo('Situação', badge(a.situacao))}${campo('Comprovante', a.comprovante ? `<span class="hz-ch code">${ic('doc')}${esc(a.comprovante)}</span>` : '', 'c8')}
        ${campo('Observação', esc(a.observacao), 'c12')}</div></div>`;
    return { ic: 'lista', tit: a.titulo, chips: `${a.arquivada ? bArq : badge(a.situacao)}<span class="hz-ch code">${it.cod} · G${it.grupo}</span><span class="hz-ch">${ic('cal')}${dt(a.data)}</span><span class="hz-ch">${pontos(a)} pts</span>`, acoes: acoes.join(''), dir, abas, corpo };
  }
  function fichaExtensao(e) {
    const hist = db.eventos.filter((v) => v.alvo === e.id).sort((x, y) => y.em.localeCompare(x.em));
    const acoes = [];
    if (!e.arquivada && coord() && e.situacao === 'em_analise') acoes.push(`<button class="hz-btn ok" data-a="validar">${ic('check')}Validar</button>`, `<button class="hz-btn perigo" data-a="recusar">${ic('recusa')}Recusar</button>`);
    if (!e.arquivada && (e.situacao !== 'validada' || coord())) acoes.push(`<button class="hz-btn" data-a="editar">${ic('lapis')}Editar</button>`);
    const corpo = R.aba === 'historico' ? (hist.length ? `<ul class="hz-hist">${hist.map((v) => `<li><b>${esc(PERFIS[v.quem].nome)}</b> ${esc(v.acao)} <small>· ${dth(v.em)}</small>${mudancas(v)}</li>`).join('')}</ul>` : `<div class="hz-vazio">${ic('hist')}Ainda sem histórico.</div>`)
      : `<div class="hz-secao"><h3>Atividade de extensão</h3><div class="hz-campos">${campo('Título', esc(e.titulo), 'c8')}${campo('Data', dt(e.data))}
        ${campo('Componente', `<span class="hz-ch link" data-a="abrir-comp" data-v="${e.componente}">${ic('camadas')}${esc(comp(e.componente).nome)}</span>`, 'c8')}${campo('Horas', e.horas + ' h')}
        ${campo('Situação', badge(e.situacao))}${campo('Comprovante', e.comprovante ? `<span class="hz-ch code">${ic('doc')}${esc(e.comprovante)}</span>` : '', 'c8')}${campo('Observação', esc(e.observacao), 'c12')}</div></div>`;
    return { ic: 'pessoas', tit: e.titulo, chips: `${e.arquivada ? bArq : badge(e.situacao)}<span class="hz-ch">${e.horas} h</span><span class="hz-ch">${ic('cal')}${dt(e.data)}</span>`, acoes: acoes.join(''),
      dir: e.arquivada ? `<button class="hz-btn" data-a="restaurar">${ic('restaurar')}Restaurar</button>` : `<button class="hz-btn perigo" data-a="arquivar">${ic('arquivo')}Arquivar</button>`, abas: [['dados', 'Dados'], ['historico', 'Histórico', hist.length]], corpo };
  }
  function abaLinhas(xs, tipo) {
    if (!xs.length) return `<div class="hz-vazio">${ic('lista')}Nenhuma atividade ainda.</div>`;
    return `<table class="hz-tab"><thead><tr><th>Atividade</th><th>Data</th><th class="num">${tipo === 'extensao' ? 'Horas' : 'Pontos'}</th><th>Situação</th></tr></thead><tbody>${xs.map((x) => {
      let tr = `<tr data-a="exp" data-v="${x.id}" tabindex="0" class="${EXP === x.id ? 'aberta' : ''}" aria-expanded="${EXP === x.id}"><td class="tit"><b>${esc(x.titulo)}</b></td><td class="apag" data-r="Data">${dt(x.data)}</td><td class="num" data-r="${tipo === 'extensao' ? 'Horas' : 'Pontos'}">${tipo === 'extensao' ? x.horas + ' h' : pontos(x)}</td><td>${badge(x.situacao)}</td></tr>`;
      if (EXP === x.id) tr += `<tr class="hz-linha-exp"><td colspan="4"><div class="hz-exp"><div class="hz-campos">${tipo === 'extensao' ? campo('Horas', x.horas + ' h', 'c3') : campo(unidadeRot(item(x.item)), esc(qTxt(x)), 'c3')}${campo('Comprovante', x.comprovante ? `<span class="hz-ch code">${esc(x.comprovante)}</span>` : '', 'c6')}${campo('Data', dt(x.data), 'c3')}${campo('Observação', esc(x.observacao), 'c12')}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${coord() && x.situacao === 'em_analise' ? `<button class="hz-btn ok mini" data-a="validar-linha" data-v="${x.id}">${ic('check')}Validar</button>` : ''}<button class="hz-btn mini" data-a="abrir-em" data-v="${x.id}">${ic('sair')}Abrir em ${tipo === 'extensao' ? 'Extensão' : 'Atividades'}</button></div></div></td></tr>`;
      return tr;
    }).join('')}</tbody></table>`;
  }
  function fichaItem(it) {
    const xs = db.atividades.filter((a) => !a.arquivada && a.item === it.id).sort((a, b) => b.data.localeCompare(a.data));
    const usado = placar(PROJ).porItem[it.id] || 0;
    const corpo = R.aba === 'atividades' ? abaLinhas(xs, 'atividade') : `<div class="hz-secao"><h3>Item</h3><div class="hz-campos">${campo('Código', it.cod, 'c3')}${campo('Grupo', esc(GRUPOS[it.grupo].nome), 'c8')}${campo('Descrição', esc(it.nome), 'c12')}
      ${campo('Regra', regraTxt(it))}${campo('Teto do item', it.teto + ' pts')}${campo('Previsto', `${usado} pts${usado > it.teto ? ` · ${usado - it.teto} passam do teto` : ''}`)}</div></div>`;
    return { ic: 'livro', tit: `${it.cod} · ${it.nome}`, chips: `<span class="hz-ch">${esc(GRUPOS[it.grupo].nome.split(' · ')[0])}</span><span class="hz-ch">${regraTxt(it)}</span><span class="hz-ch">teto ${it.teto}</span>`, acoes: '', dir: '', abas: [['dados', 'Dados'], ['atividades', 'Atividades', xs.length]], corpo };
  }
  function fichaComp(k) {
    const xs = db.extensao.filter((e) => !e.arquivada && e.componente === k.id).sort((a, b) => b.data.localeCompare(a.data));
    const v = extHoras(k.id);
    const corpo = R.aba === 'atividades' ? abaLinhas(xs, 'extensao') : `<div class="hz-secao"><h3>Componente</h3><div class="hz-campos">${campo('Nome', esc(k.nome), 'c12')}${campo('Descrição', esc(k.desc), 'c12')}${campo('Exigido', k.exigido + ' h')}${campo('Validado', v + ' h')}${campo('Falta', Math.max(0, k.exigido - v) + ' h')}</div></div>`;
    return { ic: 'camadas', tit: k.nome, chips: `<span class="hz-ch">${v} / ${k.exigido} h</span>`, acoes: `<button class="hz-btn" data-a="novo" data-v="extensao" data-comp="${k.id}">${ic('mais')}Nova atividade neste componente</button>`, dir: '', abas: [['dados', 'Dados'], ['atividades', 'Atividades', xs.length]], corpo };
  }
  function modalFicha() {
    const [tipo, x] = achar(R.ver);
    if (!x) { R.ver = null; return ''; }
    const f = { atividade: fichaAtividade, extensao: fichaExtensao, item: fichaItem, comp: fichaComp }[tipo](x);
    return `<div class="hz-veu-modal" data-a="fundo"><div class="hz-modal" role="dialog" aria-modal="true" aria-labelledby="hzMt">
      <div class="hz-m-cab"><div class="hz-m-ic">${ic(f.ic)}</div><div class="hz-m-tit"><h2 id="hzMt">${esc(f.tit)}</h2><div class="hz-grupo-ch">${f.chips}</div></div><button class="hz-m-fechar" data-a="fechar" aria-label="Fechar">${ic('x')}</button></div>
      ${f.acoes || f.dir ? `<div class="hz-faixa">${f.acoes}<div class="dir">${f.dir}</div></div>` : ''}
      <div class="hz-abas" role="tablist">${f.abas.map(([k, t, n]) => `<button class="hz-aba" role="tab" data-a="aba" data-v="${k}" aria-selected="${R.aba === k}">${t}${n != null ? ` <small>${n}</small>` : ''}</button>`).join('')}</div>
      <div class="hz-m-corpo" role="tabpanel">${f.corpo}</div></div></div>`;
  }

  // ---------------- formulário (05-FORMULARIO §5: vermelho + mensagem + foco no primeiro errado) ----------------
  function abrirForm(tipo, x, extra = {}) {
    const base = tipo === 'atividade' ? { titulo: '', item: '', data: '', q: '', situacao: 'planejada', comprovante: '', observacao: '' }
      : { titulo: '', componente: extra.comp || '', data: '', horas: '', situacao: 'em_analise', comprovante: '', observacao: '' };
    const vals = x ? Object.fromEntries(Object.keys(base).map((k) => [k, x[k] ?? ''])) : base;
    if (x && tipo === 'atividade' && x.situacao === 'recusada' && !coord()) vals.situacao = 'em_analise';
    F = { tipo, id: x?.id || null, vals: { ...vals, ...(extra.vals || {}) }, orig: { ...vals }, erros: extra.erros || {}, geral: null, salvando: false };
    renderCamadas();
    if (Object.keys(F.erros).length) focarPrimeiroInvalido(); else setTimeout(() => raiz.querySelector('.hz-form [name]')?.focus(), 30);
  }
  function opsSit(tipo) {
    const todas = tipo === 'atividade' ? Object.keys(SIT) : ['em_analise', 'validada', 'recusada'];
    return coord() ? todas : todas.filter((s) => !['validada', 'recusada'].includes(s));
  }
  function fld(k, rot, cls, input, ajuda = '', obrig = true) {
    const e = F.erros[k];
    return `<div class="hz-c ${cls} ${e ? 'inv' : ''}" data-campo="${k}"><label for="hz_${k}">${rot}${obrig ? ' <span class="obrig" aria-hidden="true">*</span>' : ''}</label>${input}
      <div class="hz-erro" id="hz_${k}_e" role="alert">${e ? ic('alerta') + esc(e) : ''}</div>${ajuda ? `<div class="hz-ajuda" id="hz_${k}_a">${ajuda}</div>` : ''}</div>`;
  }
  const aria = (k) => `id="hz_${k}" name="${k}" aria-invalid="${!!F.erros[k]}" aria-describedby="hz_${k}_e hz_${k}_a"`;
  function formHtml() {
    const v = F.vals, at = F.tipo === 'atividade';
    const it = at ? item(v.item) : null;
    const pts = at && it ? pontos({ item: v.item, q: +v.q }) : null;
    const corpo = at ? `
      ${fld('titulo', 'Título da atividade', 'c12', `<input ${aria('titulo')} value="${esc(v.titulo)}" placeholder="Ex.: Semana Acadêmica de Sistemas 2026" autocomplete="off">`, 'Como aparece no certificado.')}
      ${fld('item', 'Item do regulamento', 'c12', `<select ${aria('item')}><option value="">Escolha o item</option>${[1, 2, 3].map((g) => `<optgroup label="${esc(GRUPOS[g].nome)}">${db.itens.filter((i) => i.grupo === g).map((i) => `<option value="${i.id}" ${v.item === i.id ? 'selected' : ''}>${i.cod} · ${esc(i.nome)} (${regraTxt(i)})</option>`).join('')}</optgroup>`).join('')}</select>`, 'Define o grupo e quantos pontos a atividade vale.')}
      ${fld('data', 'Data', 'c4', `<input type="date" ${aria('data')} value="${esc(v.data)}">`, 'Data do certificado (ou do início).')}
      ${fld('q', unidadeRot(it), 'c4', `<input type="number" min="0" step="1" inputmode="numeric" ${aria('q')} value="${esc(v.q)}">`, it ? regraTxt(it) : 'Escolha o item primeiro.')}
      <div class="hz-c c4"><span class="rot">Pontos</span><div class="hz-pontos" id="hzPts">${pts == null ? '—' : `${pts} pts${it ? ' · G' + it.grupo : ''}`}</div></div>`
      : `
      ${fld('titulo', 'Título', 'c12', `<input ${aria('titulo')} value="${esc(v.titulo)}" placeholder="Ex.: Feira de ciências na escola estadual" autocomplete="off">`)}
      ${fld('componente', 'Componente', 'c8', `<select ${aria('componente')}><option value="">Escolha o componente</option>${db.componentes.map((c) => `<option value="${c.id}" ${v.componente === c.id ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select>`)}
      ${fld('horas', 'Horas', 'c4', `<input type="number" min="0" step="1" inputmode="numeric" ${aria('horas')} value="${esc(v.horas)}">`, 'Como está na declaração.')}
      ${fld('data', 'Data', 'c4', `<input type="date" ${aria('data')} value="${esc(v.data)}">`)}`;
    const resto = `
      ${fld('situacao', 'Situação', 'c4', `<select ${aria('situacao')}>${opsSit(F.tipo).map((s) => `<option value="${s}" ${v.situacao === s ? 'selected' : ''}>${SIT[s].t}</option>`).join('')}</select>`, coord() ? '' : 'Validar e recusar é da coordenação.')}
      ${fld('comprovante', 'Comprovante', 'c8', `<div class="hz-arq"><span class="${v.comprovante ? 'tem' : ''}" id="hzArqNome">${v.comprovante ? esc(v.comprovante) : 'Nenhum arquivo'}</span><label class="hz-btn mini" for="hz_comprovante">${ic('upload')}${v.comprovante ? 'Trocar' : 'Anexar'}</label><input type="file" accept=".pdf,.jpg,.png" ${aria('comprovante')}></div>`, 'PDF ou foto. Obrigatório para enviar para análise.', ['em_analise', 'validada'].includes(v.situacao))}
      ${fld('observacao', 'Observação', 'c12', `<textarea ${aria('observacao')} placeholder="Opcional">${esc(v.observacao)}</textarea>`, '', v.situacao === 'recusada')}`;
    return `<div class="hz-veu-modal"><form class="hz-modal hz-form" role="dialog" aria-modal="true" aria-labelledby="hzFt" novalidate>
      <div class="hz-m-cab"><div class="hz-m-ic">${ic(F.id ? 'lapis' : 'mais')}</div><div class="hz-m-tit"><h2 id="hzFt">${F.id ? 'Editar' : 'Nova'} ${at ? 'atividade' : 'atividade de extensão'}</h2><div class="hz-grupo-ch"><span class="hz-ch">${F.id ? 'Salvar envia só o que mudou' : 'Campos com * são obrigatórios'}</span></div></div><button type="button" class="hz-m-fechar" data-a="cancelar" aria-label="Fechar">${ic('x')}</button></div>
      <div class="hz-m-corpo">${F.geral ? `<div class="hz-alerta er" role="alert">${ic('alerta')}<div>${esc(F.geral)}</div></div>` : ''}
        <div class="hz-alerta in">${ic('info')}<div>Dica do Trilho: tente salvar vazio, com data antes de ${dt(INGRESSO)} ou com um comprovante já usado (ex.: <code>curso_docker_40h.pdf</code>) para ver o erro do front e o do servidor caírem no campo.</div></div>
        <div class="hz-campos">${corpo}${resto}</div></div>
      <div class="hz-m-pe"><button type="button" class="hz-btn" data-a="cancelar">Cancelar</button><button type="submit" class="hz-btn sec" ${F.salvando ? 'disabled' : ''}>${ic('check')}${F.salvando ? 'Salvando…' : 'Salvar'}</button></div></form></div>`;
  }
  function validar() {
    const v = F.vals, e = {};
    if (!v.titulo.trim()) e.titulo = 'Informe o título da atividade.';
    else if (v.titulo.trim().length < 4) e.titulo = 'Escreva pelo menos 4 letras.';
    if (F.tipo === 'atividade') {
      if (!v.item) e.item = 'Escolha o item do regulamento.';
      const it = item(v.item);
      if (v.q === '' || v.q == null) e.q = it?.unidade === 'horas' ? 'Informe as horas.' : 'Informe a quantidade.';
      else if (!(+v.q > 0) || !Number.isInteger(+v.q)) e.q = 'Use um número inteiro maior que zero.';
      else if (it && pontos({ item: v.item, q: +v.q }) === 0) e.q = `Com ${v.q} h não soma ponto: este item conta a cada ${it.divisor} h.`;
    } else {
      if (!v.componente) e.componente = 'Escolha o componente.';
      if (v.horas === '' || v.horas == null) e.horas = 'Informe as horas.';
      else if (!(+v.horas > 0) || +v.horas > 400) e.horas = 'Use um número de horas entre 1 e 400.';
    }
    if (!v.data) e.data = 'Informe a data.';
    else if (v.data > HOJE && v.situacao !== 'planejada') e.data = 'Data no futuro: marque como Planejada ou corrija a data.';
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
      const corpo = form.querySelector('.hz-m-corpo');
      const c = el.closest('.hz-c') || el;
      const r = c.getBoundingClientRect(), rc = corpo.getBoundingClientRect();
      corpo.scrollTo({ top: corpo.scrollTop + r.top - rc.top - rc.height / 2 + r.height / 2, behavior: 'smooth' });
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
      Object.assign(x, v); acao = mud.some(([k, de, para]) => k === 'situacao' && para === 'em_analise') ? 'enviou para análise' : 'editou';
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
    return `<div class="hz-veu-modal"><div class="hz-modal estreito" role="alertdialog" aria-modal="true" aria-labelledby="hzCt">
      <div class="hz-m-cab"><div class="hz-m-ic" style="${C.perigo ? 'background:var(--e50);color:var(--e500)' : ''}">${ic(C.ic)}</div><div class="hz-m-tit"><h2 id="hzCt">${esc(C.tit)}</h2></div></div>
      <div class="hz-m-corpo hz-form-conf">${C.corpo}</div>
      <div class="hz-m-pe"><button class="hz-btn" data-a="nao" id="hzNao">Cancelar</button><button class="hz-btn ${C.perigo ? 'perigo-s' : 'sec'}" data-a="sim">${esc(C.sim)}</button></div></div></div>`;
  }
  function confirmar(o) { C = o; renderCamadas(); setTimeout(() => (raiz.querySelector('#hzMotivo') || raiz.querySelector('#hzNao'))?.focus(), 30); }

  // ---------------- toast ----------------
  function toast(t) {
    const hz = raiz.querySelector('.hz'); if (!hz) return;
    hz.querySelector('.hz-toast')?.remove();
    const d = document.createElement('div'); d.className = 'hz-toast'; d.setAttribute('role', 'status'); d.innerHTML = ic('ok') + esc(t);
    hz.appendChild(d); setTimeout(() => d.remove(), 2600);
  }

  // ---------------- render ----------------
  const PAGINAS = { painel: pgPainel, atividades: pgAtividades, extensao: pgExtensao, regras: pgRegras, historico: pgHistorico };
  function render() {
    casca();
    const palco = raiz.querySelector('#hzPalco');
    palco.innerHTML = PAGINAS[R.pg]();
    renderCamadas();
    requestAnimationFrame(() => {
      palco.querySelectorAll('[data-w]').forEach((i) => { i.style.width = i.dataset.w; });
      palco.querySelectorAll('[data-n]').forEach((b) => contar(b));
    });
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
    c.innerHTML = (R.ver ? modalFicha() : '') + (F ? formHtml() : '') + (C ? modalConf() : '');
    atualizaUrl();
  }
  function renderLista() { const c = raiz.querySelector('#hzListaCorpo'); if (c) c.innerHTML = listaCorpo(R.pg); atualizaUrl(); }

  // ---------------- ações ----------------
  function abrir(id) { const [tipo] = achar(id); if (!tipo) return; R.ver = id; R.aba = 'dados'; EXP = null; renderCamadas(); if (LISTAS[R.pg]) renderLista(); setTimeout(() => raiz.querySelector('.hz-m-fechar')?.focus(), 30); }
  function fechar() { VISTA = R.ver; R.ver = null; EXP = null; render(); const tr = raiz.querySelector(`tr[data-v="${VISTA}"]`); tr?.focus({ preventScroll: true }); }
  function mudarSituacao(x, tipo, para, acao, obs) {
    const mud = [['situacao', x.situacao, para]];
    if (obs != null) { mud.push(['observacao', x.observacao, obs]); x.observacao = obs; }
    x.situacao = para; registrar(tipo, x, acao, mud); salvarDb();
  }
  raiz.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-a]');
    if (!el || !raiz.contains(el)) { if (DROP) { DROP = false; render(); } return; }
    const a = el.dataset.a, v = el.dataset.v;
    if (a === 'fundo' && ev.target !== el) return;
    if (a !== 'perfil' && a !== 'como' && DROP) DROP = false;
    const [tipo, x] = R.ver ? achar(R.ver) : [null, null];
    switch (a) {
      case 'nav': ir(v); break;
      case 'menu': MENU = !MENU; raiz.querySelector('.hz').classList.toggle('menu-aberto', MENU); el.setAttribute('aria-expanded', MENU); break;
      case 'perfil': DROP = !DROP; render(); break;
      case 'como': db.perfil = v; DROP = false; salvarDb(); render(); toast(`Agora como ${PERFIS[v].nome}.`); break;
      case 'grupo': ir('atividades', { f: { grupo: v } }); break;
      case 'abrir': { const [t] = achar(v); const pg = t === 'atividade' ? 'atividades' : t === 'extensao' ? 'extensao' : null; if (pg && R.pg !== pg) ir(pg); abrir(v); break; }
      case 'abrir-item': if (R.pg !== 'regras') ir('regras'); abrir(v); R.aba = 'atividades'; renderCamadas(); break;
      case 'abrir-comp': if (R.pg !== 'extensao') ir('extensao'); abrir(v); R.aba = 'atividades'; renderCamadas(); break;
      case 'abrir-em': { const [t] = achar(v); ir(t === 'extensao' ? 'extensao' : 'atividades'); abrir(v); break; }
      case 'fechar': case 'fundo': fechar(); break;
      case 'aba': R.aba = v; EXP = null; renderCamadas(); raiz.querySelector(`.hz-aba[data-v="${v}"]`)?.focus(); break;
      case 'exp': EXP = EXP === v ? null : v; if (R.ver) renderCamadas(); else renderLista(); raiz.querySelector(`tr[data-v="${v}"]`)?.focus({ preventScroll: true }); break;
      case 'seg': { R.f[el.dataset.k] = R.f[el.dataset.k] === v ? '' : v; R.p = 1; EXP = null; const p0 = raiz.querySelector('#hzPalco').scrollTop; render(); raiz.querySelector('#hzPalco').scrollTop = p0; raiz.querySelector(`.hz-seg[data-k="${el.dataset.k}"][data-v="${v}"]`)?.focus({ preventScroll: true }); break; }
      case 'limpar': if (el.dataset.k === '*') { R.f = {}; R.q = ''; } else if (el.dataset.k === 'q') R.q = ''; else R.f[el.dataset.k] = ''; R.p = 1; render(); break;
      case 'ord': if (R.ord === v) R.dir = R.dir === 'asc' ? 'desc' : 'asc'; else { R.ord = v; R.dir = v === 'titulo' || v === 'cod' ? 'asc' : 'desc'; } renderLista(); break;
      case 'pag': R.p = +v; renderLista(); raiz.querySelector('#hzLista')?.scrollIntoView({ block: 'nearest' }); break;
      case 'passo': { const t = raiz.querySelector(v); if (t) { const palco = raiz.querySelector('#hzPalco'); const r = t.getBoundingClientRect(), rp = palco.getBoundingClientRect(); palco.scrollTo({ top: palco.scrollTop + r.top - rp.top - 20, behavior: 'smooth' }); t.classList.remove('hz-destaque'); void t.offsetWidth; t.classList.add('hz-destaque'); } break; }
      case 'guia-fechar': db.guia[v] = false; salvarDb(); render(); toast('Guia escondido nesta tela.'); break;
      case 'novo': abrirForm(v, null, { comp: el.dataset.comp }); break;
      case 'editar': abrirForm(tipo, x); break;
      case 'cancelar': F = null; renderCamadas(); break;
      case 'enviar':
        if (!x.comprovante) { abrirForm('atividade', x, { vals: { situacao: 'em_analise' }, erros: { comprovante: 'Anexe o comprovante para enviar para análise.' } }); break; }
        if (x.data > HOJE) { abrirForm('atividade', x, { vals: { situacao: 'em_analise' }, erros: { data: 'Data no futuro: corrija a data antes de enviar.' } }); break; }
        mudarSituacao(x, tipo, 'em_analise', 'enviou para análise'); render(); toast('Enviada para análise.'); break;
      case 'validar': mudarSituacao(x, tipo, 'validada', 'validou'); render(); toast(tipo === 'extensao' ? 'Horas validadas.' : `Validada: ${pontos(x)} pontos contam agora.`); break;
      case 'validar-linha': { const [t, y] = achar(v); mudarSituacao(y, t, 'validada', 'validou'); renderCamadas(); toast('Validada.'); break; }
      case 'recusar': confirmar({ tit: 'Recusar a atividade?', ic: 'recusa', perigo: true, sim: 'Recusar', corpo: `<p style="margin:0 0 10px">A estudante vê o motivo e pode corrigir e reenviar.</p><div class="hz-c c12" id="hzMotivoC"><label for="hzMotivo">Motivo da recusa <span class="obrig">*</span></label><textarea id="hzMotivo" aria-invalid="false" aria-describedby="hzMotivoE"></textarea><div class="hz-erro" id="hzMotivoE" role="alert"></div></div>`,
        sem: () => { const t = raiz.querySelector('#hzMotivo'); const m = t.value.trim(); if (m.length < 10) { const c = raiz.querySelector('#hzMotivoC'); c.classList.add('inv'); t.setAttribute('aria-invalid', 'true'); raiz.querySelector('#hzMotivoE').innerHTML = ic('alerta') + (m ? 'Explique em pelo menos 10 letras.' : 'Escreva o motivo da recusa.'); t.focus(); return false; } mudarSituacao(x, tipo, 'recusada', 'recusou', 'Recusada: ' + m); toast('Atividade recusada.'); return true; } }); break;
      case 'arquivar': {
        const h = db.eventos.filter((e) => e.alvo === x.id).length;
        confirmar({ tit: `Arquivar “${x.titulo}”?`, ic: 'arquivo', perigo: true, sim: 'Arquivar', corpo: `<p style="margin:0">Nada é apagado: a atividade sai das contas e pode ser restaurada em <b>Arquivadas</b>. O que será afetado:</p>
          <div class="hz-prev"><div><span>${tipo === 'extensao' ? 'Atividade de extensão' : 'Atividade'}</span><b>1</b></div><div><span>Comprovante anexado</span><b>${x.comprovante ? 1 : 0}</b></div><div class="mant"><span>Histórico (mantido)</span><b>${h}</b></div></div>`,
          sem: () => { x.arquivada = true; registrar(tipo, x, 'arquivou', [['arquivada', false, true]]); salvarDb(); R.ver = null; toast('Atividade arquivada.'); return true; } }); break;
      }
      case 'restaurar': x.arquivada = false; registrar(tipo, x, 'restaurou', [['arquivada', true, false]]); salvarDb(); render(); toast('Atividade restaurada.'); break;
      case 'nao': C = null; renderCamadas(); break;
      case 'sim': if (C.sem()) { C = null; render(); } break;
    }
  });
  raiz.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') { if (C) { C = null; renderCamadas(); } else if (F) { F = null; renderCamadas(); } else if (R.ver) fechar(); else if (MENU) { MENU = false; render(); } else if (DROP) { DROP = false; render(); } return; }
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('tr[data-a], [role="button"][data-a]')) { ev.preventDefault(); ev.target.click(); }
  });
  let tBusca;
  raiz.addEventListener('input', (ev) => {
    const t = ev.target;
    if (t.id === 'hzBusca') { clearTimeout(tBusca); tBusca = setTimeout(() => { R.q = t.value.trim(); R.p = 1; renderLista(); }, 180); return; }
    if (!F || !t.name || !t.closest('.hz-form')) return;
    if (t.type === 'file') { F.vals.comprovante = t.files[0]?.name || ''; } else F.vals[t.name] = t.value;
    // corrigir o campo tira o erro dele (sem mexer no foco)
    if (F.erros[t.name]) {
      delete F.erros[t.name];
      const c = raiz.querySelector(`.hz-c[data-campo="${t.name}"]`); c?.classList.remove('inv'); t.setAttribute('aria-invalid', 'false'); const e = raiz.querySelector(`#hz_${t.name}_e`); if (e) e.innerHTML = '';
    }
    if (t.type === 'file') { const n = raiz.querySelector('#hzArqNome'); n.textContent = F.vals.comprovante || 'Nenhum arquivo'; n.classList.toggle('tem', !!F.vals.comprovante); }
    if (t.name === 'item' || t.name === 'situacao') { const foco = t.name; renderCamadas(); raiz.querySelector(`[name="${foco}"]`)?.focus(); }
    if (t.name === 'q') { const it = item(F.vals.item); const b = raiz.querySelector('#hzPts'); if (b && it) b.textContent = `${pontos({ item: F.vals.item, q: +t.value })} pts · G${it.grupo}`; }
  });
  raiz.addEventListener('change', (ev) => { if (ev.target.type === 'file' || ev.target.tagName === 'SELECT') ev.target.dispatchEvent(new Event('input', { bubbles: true })); });
  raiz.addEventListener('submit', (ev) => { ev.preventDefault(); if (F && !F.salvando) enviarForm(); });
  // clique fora do perfil fecha o menu dele
  document.addEventListener('click', (ev) => { if (DROP && !ev.target.closest('.hz-perfil')) { DROP = false; render(); } });

  document.getElementById('janelaReset')?.addEventListener('click', () => { db = semente(); salvarDb(); F = null; C = null; ir('painel'); toast('Dados de exemplo restaurados.'); });
  render();
})();
