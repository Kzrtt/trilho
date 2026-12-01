/* Trilho · landing: o trem da capa, o kit, as dinâmicas e as versões (dados em data/kit.json e data/versoes.json). */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GH = 'https://github.com/Kzrtt/trilho';
  const docUrl = (f) => `${GH}/blob/main/${f.includes('/') ? f : 'front/docs/padrao/' + f}`;

  // ícones (traço do Lucide)
  const I = {
    'train-track': '<path d="M2 17 17 2"/><path d="m2 14 8 8"/><path d="m5 11 8 8"/><path d="m8 8 8 8"/><path d="m11 5 8 8"/><path d="m14 2 8 8"/><path d="M7 22 22 7"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
    'app-window': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4"/><path d="M2 8h20"/><path d="M6 4v4"/>',
    'message-square-text': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M13 8H7"/><path d="M17 12H7"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    'folder-tree': '<path d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"/><path d="M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"/><path d="M3 5a2 2 0 0 0 2 2h3"/><path d="M3 3v13a2 2 0 0 0 2 2h3"/>',
    'layout-panel-left': '<rect width="7" height="18" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/>',
    'git-commit': '<circle cx="12" cy="12" r="3"/><line x1="3" x2="9" y1="12" y2="12"/><line x1="15" x2="21" y1="12" y2="12"/>',
    'panel-left': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
    list: '<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',
    'chevrons-up-down': '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
    map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5"/>',
    'eye-off': '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    'text-cursor-input': '<path d="M5 4h1a3 3 0 0 1 3 3 3 3 0 0 1 3-3h1"/><path d="M13 20h-1a3 3 0 0 1-3-3 3 3 0 0 1-3 3H5"/><path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"/><path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"/><path d="M9 7v10"/>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  };
  const svg = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;
  const icones = (root = document) => root.querySelectorAll('[data-ic]').forEach((el) => { el.innerHTML = svg(el.dataset.ic); });

  // ---------------- o trem ----------------
  // Desenho plano, no traço do manual: carroceria charcoal com contorno de areia; só o logo de cada modelo tem cor.
  const ESC = innerWidth < 620 ? .68 : 1;
  const SAND = '#d8cbb3', CORPO = '#2f2e2b', FUNDO = '#1e1e1c';
  const MODELOS = [
    ['Claude', (c, y) => `<circle cx="${c}" cy="${y}" r="17" fill="#f4efe5"/>${[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((a) => `<rect x="${c - 1.8}" y="${y - 13}" width="3.6" height="26" rx="1.8" fill="#d97757" transform="rotate(${a} ${c} ${y})"/>`).join('')}`],
    ['GPT', (c, y) => `<circle cx="${c}" cy="${y}" r="17" fill="#f4efe5"/>${[0, 60, 120].map((a) => `<ellipse cx="${c}" cy="${y}" rx="10.5" ry="4.8" fill="none" stroke="#111" stroke-width="2.2" transform="rotate(${a} ${c} ${y})"/>`).join('')}`],
    ['Gemini', (c, y) => `<circle cx="${c}" cy="${y}" r="17" fill="#f4efe5"/><path d="M${c} ${y - 13} C${c + 1.5} ${y - 4} ${c + 4} ${y - 1.5} ${c + 13} ${y} C${c + 4} ${y + 1.5} ${c + 1.5} ${y + 4} ${c} ${y + 13} C${c - 1.5} ${y + 4} ${c - 4} ${y + 1.5} ${c - 13} ${y} C${c - 4} ${y - 1.5} ${c - 1.5} ${y - 4} ${c} ${y - 13}Z" fill="#4a7fe0"/>`],
    ['Llama', (c, y) => `<circle cx="${c}" cy="${y}" r="17" fill="#f4efe5"/><path d="M${c - 11} ${y} c0-5 4-8 7-8 c5 0 8 16 14 16 c4 0 6-3 6-8 c0-5-2-8-6-8 c-6 0-9 16-14 16 c-3 0-7-3-7-8z" fill="none" stroke="#0866ff" stroke-width="2.6" stroke-linejoin="round" transform="translate(-2 0) scale(1)"/>`],
    ['Mistral', (c, y) => `<circle cx="${c}" cy="${y}" r="17" fill="#f4efe5"/>${[[0, 0, '#ffd800'], [3, 0, '#ffd800'], [0, 1, '#ffaf00'], [1, 1, '#ffaf00'], [2, 1, '#ffaf00'], [3, 1, '#ffaf00'], [0, 2, '#ff8205'], [2, 2, '#ff8205'], [3, 2, '#ff8205'], [0, 3, '#fa500f'], [3, 3, '#fa500f']].map(([x, j, f]) => `<rect x="${c - 10 + x * 5}" y="${y - 10 + j * 5}" width="5" height="5" fill="${f}"/>`).join('')}`],
    ['DeepSeek', (c, y) => `<circle cx="${c}" cy="${y}" r="17" fill="#4d6bfe"/><path d="M${c - 10} ${y + 1} q5 -10 14 -5 q4 2 7 -2 q-1 7 -6 9 q3 2 1 5 q-3 -3 -6 -2 q-7 2 -10 -5z" fill="#fff"/>`],
    ['Qwen', (c, y) => `<circle cx="${c}" cy="${y}" r="17" fill="#f4efe5"/><path d="M${c} ${y - 11} l10 5.8 v11.4 l-10 5.8 l-10 -5.8 v-11.4z" fill="none" stroke="#615ced" stroke-width="2.4"/><path d="M${c} ${y - 5} l5 2.9 v5.8 l-5 2.9 l-5 -2.9 v-5.8z" fill="#615ced"/>`],
  ];
  const roda = (cx, r = 9) => `<g class="roda"><circle cx="${cx}" cy="${108 - r}" r="${r}" fill="${FUNDO}" stroke="${SAND}" stroke-width="1.5"/><path d="M${cx - r + 3} ${108 - r}h${2 * r - 6}M${cx} ${108 - 2 * r + 3}v${2 * r - 6}" stroke="${SAND}" stroke-width="1" opacity=".6"/></g>`;
  function vagao([nome, logo]) {
    return `<svg width="${150 * ESC}" height="${110 * ESC}" viewBox="0 0 150 110"><title>${nome}</title>
      <rect x="2" y="18" width="146" height="72" rx="7" fill="${CORPO}" stroke="${SAND}" stroke-width="1.5"/>
      <line x1="2" y1="80" x2="148" y2="80" stroke="${SAND}" stroke-width="1" opacity=".35"/>
      ${logo(75, 44)}
      <text x="75" y="74" text-anchor="middle" font-family="Nunito Sans, sans-serif" font-weight="700" font-size="10" letter-spacing="1.6" fill="${SAND}">${nome.toUpperCase()}</text>
      ${roda(30)}${roda(120)}</svg>`;
  }
  function locomotiva(versao) {
    return `<svg width="${200 * ESC}" height="${110 * ESC}" viewBox="0 0 200 110"><title>Trilho ${esc(versao)}</title>
      <rect x="2" y="10" width="70" height="80" rx="6" fill="${CORPO}" stroke="${SAND}" stroke-width="1.5"/>
      <rect x="14" y="22" width="22" height="20" rx="3" fill="none" stroke="${SAND}" stroke-width="1.5"/><rect x="42" y="22" width="18" height="20" rx="3" fill="none" stroke="${SAND}" stroke-width="1.5"/>
      <path d="M72 38 h96 a22 22 0 0 1 22 22 v30 h-118z" fill="${CORPO}" stroke="${SAND}" stroke-width="1.5"/>
      <rect x="146" y="20" width="14" height="18" fill="${CORPO}" stroke="${SAND}" stroke-width="1.5"/>
      <circle cx="186" cy="56" r="4" fill="${SAND}"/>
      <text x="126" y="70" text-anchor="middle" font-family="Fraunces, serif" font-weight="700" font-size="17" fill="#fbf9f4" letter-spacing=".5">Trilho</text>
      <text x="126" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="${SAND}">${esc(versao)}</text>
      ${roda(26, 11)}${roda(92, 11)}${roda(130, 11)}${roda(170, 9)}</svg>`;
  }
  function montarTrem(versao) {
    const t = $('#trem');
    t.innerHTML = MODELOS.slice().reverse().map(vagao).join('') + locomotiva(versao);
    t.style.animation = 'none';
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { t.style.transform = 'translate3d(24px,0,0)'; return; }
    const VEL = innerWidth < 620 ? 60 : 80;          // px/s: devagar o bastante para ler cada vagão
    let w = t.scrollWidth, x = innerWidth * 0.55 - w, v = VEL, alvo = VEL, ant = performance.now();
    addEventListener('resize', () => { w = t.scrollWidth; });
    const pista = t.closest('.linha-ferrea');
    pista.addEventListener('mouseenter', () => { alvo = 0; });
    pista.addEventListener('mouseleave', () => { alvo = VEL; });
    const passo = (agora) => {
      const dt = Math.min(0.05, (agora - ant) / 1000); ant = agora;
      v += (alvo - v) * Math.min(1, dt * 2.2);       // acelera e freia como trem, sem tranco
      x += v * dt;
      if (x > innerWidth) x = -w;
      t.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }

  // ---------------- dinâmicas ----------------
  const DIN = [
    ['Estrutura', [
      ['panel-left', 'Casca: topo, menu e palco', 'Topo charcoal com a marca, menu lateral por seções e o palco claro onde a tela mora.', ['Um arquivo de menu alimenta a lateral e a gaveta do celular, filtrado por permissão.'], ['02-CASCA.md', '09-ACESSO-E-MENU.md']],
      ['list', 'Lista, modal, edição', 'Clicar na linha abre o modal de detalhe. Nunca edição na tabela, nunca página só para ver.', ['A pessoa nunca perde o lugar na lista; a linha aberta fica marcada.'], ['03-LISTAGEM.md', '04-MODAL-DE-DETALHE.md']],
      ['app-window', 'Modal de detalhe com abas', 'Ficha, faixa de ações e abas: "Dados" e uma aba para cada relação.', ['Mostra todas as colunas, em seções por tema; nunca um bloco "Outros dados".'], ['04-MODAL-DE-DETALHE.md']],
      ['chevrons-up-down', 'A linha da aba abre no lugar', 'Na aba de relação, a linha expande ali mesmo com os campos e as ações do dia a dia.', ['"Abrir em <tela>" leva ao modal do registro na tela dele.'], ['04-MODAL-DE-DETALHE.md'], '1.1'],
      ['map', 'Guia de tela', 'Tela com regra de negócio abre com "Como funciona esta tela", em passos numerados.', ['Clicar num passo leva até a parte da tela e a destaca.'], ['07-GUIA-DE-TELA.md']],
    ]],
    ['Dado na tela', [
      ['tag', 'Badge para estado, chip para coisa', 'Vocabulário fixo é badge com ícone e texto; registro, código e documento é chip.', ['A mesma palavra em todas as telas, vinda de um mapa só. Estado nunca só por cor.'], ['06-VOCABULARIO-VISUAL.md']],
      ['eye-off', 'Nunca ID cru', 'Onde haveria um identificador aparece o nome útil do outro registro, vindo da API.', ['Uma varredura automática procura IDs na tela.'], ['06-VOCABULARIO-VISUAL.md', '13-CONTRATO-COM-A-API.md']],
      ['link', 'Estado na URL', 'Página, busca, ordem, filtros, registro aberto e aba vivem no endereço.', ['O link de um colega abre exatamente a mesma coisa.'], ['03-LISTAGEM.md']],
      ['activity', 'Painel e auditoria', 'O painel responde o que pede atenção agora; a auditoria mostra quem mudou o quê, com antes e depois.', ['Valores na auditoria com as mesmas palavras das telas.'], ['12-PAINEL-E-AUDITORIA.md']],
    ]],
    ['Ação e retorno', [
      ['text-cursor-input', 'Erro leva ao campo', 'Erro de validação deixa o campo vermelho com a mensagem embaixo e leva o foco ao primeiro campo errado.', ['Vale para o front e para o 422 do servidor; abre a aba ou etapa do campo.'], ['05-FORMULARIO.md', '10-FEEDBACK-E-ESTADOS.md'], '1.2'],
      ['message-circle', 'Confirmação e retorno', 'Confirmação, sucesso e erro passam por um serviço de feedback; nada de alert do navegador.', ['Cancelar à esquerda, confirmar à direita; foco inicial em Cancelar.'], ['10-FEEDBACK-E-ESTADOS.md']],
      ['archive', 'Exclusão lógica com prévia', 'Arquivar e restaurar; antes de confirmar, a prévia lista tudo o que será afetado.', ['Não existe apagar de verdade em nenhuma tela.'], ['09-ACESSO-E-MENU.md', '13-CONTRATO-COM-A-API.md']],
      ['shield', 'Acesso por nível', 'Nível e permissão. O que o nível não pode, não aparece.', ['Acesso sensível pede motivo e fica registrado.'], ['09-ACESSO-E-MENU.md']],
    ]],
    ['Base', [
      ['smartphone', 'Celular só rola na vertical', 'Tabela vira cartões, abas quebram de linha, menu vira gaveta.', ['Rolagem lateral é defeito; alvos de toque de 44px.'], ['11-RESPONSIVO-E-ACESSIBILIDADE.md']],
      ['palette', 'Tokens', 'Toda cor, raio e fonte vem de tokens escopados no painel. Um botão primário por tela.', ['Neutros quentes entre charcoal e areia; sem faixa colorida lateral, sem sombra em menu.'], ['01-TOKENS.md', '00-PRINCIPIOS.md']],
      ['timer', 'Movimento com função', 'Animação curta e que explica: entrada do modal, abrir seção, números que contam.', ['Tudo desliga com prefers-reduced-motion.'], ['01-TOKENS.md']],
      ['clock', 'Marca e movimento', 'A metáfora do produto vira um emblema que mostra algo do domínio: no login em duas zonas, na página pública e apagado no fundo do painel.', ['Topo com brilho lento, telas que sobem em sequência, barras que enchem; nada de gradiente, brilho ou emoji.'], ['16-MARCA-E-MOVIMENTO.md'], '1.3'],
      ['plug', 'Contrato com a API', 'Front e back falam o mesmo envelope: lista paginada, detalhe completo, rótulos no lugar de ID, 422 por campo.', [], ['13-CONTRATO-COM-A-API.md', 'back/docs/arquitetura/PAINEL.md']],
    ]],
  ];
  function montarDin() {
    $('#dinLista').innerHTML = DIN.map(([g, xs]) => `<h3>${g}</h3>` + xs.map(([ic, t, p, li, refs, v]) => `<div class="din">
      <span class="ic">${svg(ic)}</span>
      <div><b>${esc(t)}</b>${v ? `<span class="novo">v${v}</span>` : ''}</div>
      <div><p>${esc(p)}</p>${li.length ? `<ul>${li.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>
      <div class="refs">${refs.map((f) => `<a href="${docUrl(f)}" target="_blank" rel="noopener">${esc(f.split('/').pop())}</a>`).join('')}</div></div>`).join('')).join('');
  }

  // ---------------- kit e versões ----------------
  const md = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
  function montarKit(k) {
    const n = k.numeros;
    $('#nLeis').textContent = n.leis; $('#nDocs').textContent = n.docs_padrao; $('#nArq').textContent = n.docs_arquitetura; $('#nSkills').textContent = n.skills;
    $('#lvBack').textContent = `${n.docs_arquitetura} documentos · ${k.skills_back.length} skills`;
    $('#lvFront').textContent = `${n.docs_padrao} documentos · ${k.skills_front.length} skills`;
    $('#docsLista').innerHTML = k.docs_padrao.map((d) => `<tr><td class="n">${d.arquivo.slice(0, 2)}</td><td><a href="${docUrl(d.arquivo)}" target="_blank" rel="noopener">${esc(d.titulo)}</a></td></tr>`).join('');
    $('#skills').innerHTML = [...k.skills_front, ...k.skills_back].map((s) => `<code>${esc(s)}</code>`).join('');
    $('#leisLista').innerHTML = k.leis.map((l) => `<tr><td class="n">${l.n}</td><td><b>${esc(l.titulo)}</b><p>${md(l.texto)}</p></td></tr>`).join('');
  }
  const data = (iso) => iso.split('-').reverse().join('/');
  function montarVersoes(vs) {
    document.querySelectorAll('.js-versao').forEach((e) => { e.textContent = 'v' + vs[0].versao; });
    $('#linhaTempo').innerHTML = vs.map((v, i) => `<article class="versao">
      <div><span class="versao-n">${esc(v.versao)}</span><span class="versao-d">${data(v.data)}</span>${i === 0 ? '<span class="atual">Atual</span>' : ''}</div>
      <div><h3>${esc(v.titulo)}</h3><p>${esc(v.resumo)}</p><ul>${v.mudancas.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
      <div class="pe"><span>Origem: ${esc(v.origem)}</span><a href="${GH}/commit/${esc(v.commit)}" target="_blank" rel="noopener">${esc(v.commit)}</a></div></div></article>`).join('');
    return 'v' + vs[0].versao;
  }

  function aviso(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 1800); }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copiar]');
    if (b) navigator.clipboard?.writeText(b.dataset.copiar).then(() => aviso('Comando copiado.'));
  });

  // ---------------- pequenos trens pela página ----------------
  // locomotiva de perfil, no mesmo traço da capa; dir = 'h' (anda para a direita) ou 'v' (desce)
  const LOCO = (cor = '#1e1e1c', fundo = '#fbf9f4') => `<svg viewBox="0 0 52 18" aria-hidden="true"><rect x="1" y="3" width="16" height="11" rx="2" fill="${fundo}" stroke="${cor}" stroke-width="1.4"/><path d="M17 7h23a6 6 0 0 1 6 6v1H17z" fill="${cor}"/><rect x="34" y="2" width="4" height="5" fill="${cor}"/><circle cx="6" cy="15.5" r="2.2" fill="${cor}"/><circle cx="24" cy="15.5" r="2.2" fill="${cor}"/><circle cx="38" cy="15.5" r="2.2" fill="${cor}"/><rect x="4" y="5.5" width="5" height="4" rx="1" fill="${cor}"/></svg>`;
  const LOCO_V = `<svg viewBox="0 0 28 58" aria-hidden="true"><rect x="5" y="2" width="18" height="16" rx="3" fill="#fbf9f4" stroke="#1e1e1c" stroke-width="1.5"/><path d="M5 18h18v26a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8z" fill="#1e1e1c"/><circle cx="14" cy="47" r="2.4" fill="#d8cbb3"/><rect x="9" y="6" width="10" height="6" rx="1.5" fill="#1e1e1c"/></svg>`;
  function detalhesDeTrilho() {
    const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // 1. barra de leitura sob o topo
    const tt = $('#topoTrem'); tt.innerHTML = LOCO('#d8cbb3', '#1e1e1c');
    const barra = document.querySelector('.topo-trilho');
    // 2. o trenzinho que corre o trilho de cada capítulo quando ele entra na tela
    document.querySelectorAll('.cap').forEach((c) => { const m = document.createElement('span'); m.className = 'mini-trem'; m.innerHTML = LOCO(); c.appendChild(m); });
    // 3. estações do "como funciona"
    const tp = $('#tremPassos'); tp.innerHTML = LOCO();
    const passos = [...document.querySelectorAll('.passos li')];
    // 4. linha do tempo: locomotiva que desce o trilho com a rolagem
    const lt = $('#linhaTempo');
    const tv = document.createElement('span'); tv.className = 'trem-tempo'; tv.innerHTML = LOCO_V; lt.appendChild(tv);
    const vs = [...lt.querySelectorAll('.versao')]; vs[0]?.classList.add('atual-v');
    // aparição suave
    const surgir = [...document.querySelectorAll('.texto, .decide, .stats, .duas, .din, .versao, .janela, .fecho-in')];
    surgir.forEach((e) => e.classList.add('surge'));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add(e.target.classList.contains('cap') ? 'passou' : 'visto');
      if (e.target.classList.contains('cap')) e.target.style.setProperty('--fim', e.target.clientWidth + 10 + 'px');
      io.unobserve(e.target);
    }), { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    if (reduz) surgir.forEach((e) => e.classList.add('visto')); else [...surgir, ...document.querySelectorAll('.cap')].forEach((e) => io.observe(e));
    const rolar = () => {
      const h = document.documentElement, vh = innerHeight;
      // estações: o trem para na última que passou de 75% da tela
      let ult = -1; passos.forEach((li, k) => { if (li.getBoundingClientRect().top < vh * .75) ult = k; });
      passos.forEach((li, k) => li.classList.toggle('chegou', k <= ult));
      alvoPassos = ult >= 0 && passos[ult] ? passos[ult].offsetLeft : 0;
      // linha do tempo
      const r = lt.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * .55 - r.top) / Math.max(1, r.height - 60)));
      alvoTempo = p * (r.height - 58);
      alvoBarra = Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - vh));
      if (!rodando) { rodando = true; ant = performance.now(); requestAnimationFrame(suaviza); }
    };
    // cada trem persegue o seu alvo com uma mola amortecida: chega devagar e para sem tranco
    let alvoPassos = 0, alvoTempo = 0, alvoBarra = 0, xP = 0, yT = 0, pB = 0, rodando = false, ant = performance.now();
    const suaviza = (agora) => {
      const k = 1 - Math.exp(-Math.min(50, Math.max(0, agora - ant)) / 1000 * (reduz ? 60 : 4.5)); ant = agora;
      xP += (alvoPassos - xP) * k; yT += (alvoTempo - yT) * k; pB += (alvoBarra - pB) * Math.min(1, k * 1.6);
      tp.style.transform = `translate3d(${xP.toFixed(2)}px,0,0)`;
      tv.style.transform = `translate3d(0,${yT.toFixed(2)}px,0)`;
      barra.style.setProperty('--p', pB.toFixed(4));
      if (Math.abs(alvoPassos - xP) + Math.abs(alvoTempo - yT) + Math.abs(alvoBarra - pB) * 1000 > .3) requestAnimationFrame(suaviza);
      else rodando = false;
    };
    addEventListener('scroll', rolar, { passive: true }); addEventListener('resize', rolar); rolar();
  }

  function voltarAoTopo() {
    const b = document.createElement('button');
    b.className = 'ao-topo'; b.type = 'button'; b.setAttribute('aria-label', 'Voltar ao topo'); b.title = 'Voltar ao topo';
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>';
    document.body.appendChild(b);
    b.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
    const ver = () => b.classList.toggle('on', scrollY > innerHeight * 0.8);
    addEventListener('scroll', ver, { passive: true }); ver();
  }

  async function iniciar() {
    voltarAoTopo();
    icones();
    montarDin();
    let versao = 'v1.2.0';
    try {
      const [k, v] = await Promise.all([fetch('data/kit.json').then((r) => r.json()), fetch('data/versoes.json').then((r) => r.json())]);
      montarKit(k);
      versao = montarVersoes(v.versoes);
    } catch (e) { console.warn('dados do kit indisponíveis', e); }
    montarTrem(versao);
    detalhesDeTrilho();
  }
  iniciar();
})();
