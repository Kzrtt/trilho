/* Trilho · landing: hero animado, dinâmicas, leis, versões. Dados em data/kit.json e data/versoes.json. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const GH = 'https://github.com/Kzrtt/trilho';
  const doc = (f) => `${GH}/blob/main/${f.includes('/') ? f : 'front/docs/padrao/' + f}`;
  const SVG = 'http://www.w3.org/2000/svg';
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------- hero: o trem ----------------
  const MODELOS = [
    ['Claude', (c) => `<circle cx="${c}" cy="292" r="21" fill="#f4efe5"/>${[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((a) => `<rect x="${c - 2.2}" y="275" width="4.4" height="34" rx="2.2" fill="#d97757" transform="rotate(${a} ${c} 292)"/>`).join('')}`],
    ['GPT', (c) => `<circle cx="${c}" cy="292" r="21" fill="#10a37f"/>${[0, 60, 120].map((a) => `<ellipse cx="${c}" cy="292" rx="13" ry="6" fill="none" stroke="#fff" stroke-width="2.6" transform="rotate(${a} ${c} 292)"/>`).join('')}`],
    ['Gemini', (c) => `<circle cx="${c}" cy="292" r="21" fill="#f4efe5"/><path d="M${c} 274 C${c + 2} 286 ${c + 6} 290 ${c + 18} 292 C${c + 6} 294 ${c + 2} 298 ${c} 310 C${c - 2} 298 ${c - 6} 294 ${c - 18} 292 C${c - 6} 290 ${c - 2} 286 ${c} 274Z" fill="url(#gGemini)"/>`],
    ['Llama', (c) => `<circle cx="${c}" cy="292" r="21" fill="#f4efe5"/><path d="M${c - 14} 292 c0-7 5-10 9-10 c7 0 10 20 18 20 c5 0 8-4 8-10 c0-6-3-10-8-10 c-8 0-11 20-18 20 c-4 0-9-3-9-10z" fill="none" stroke="#0866ff" stroke-width="3.4" stroke-linejoin="round"/>`],
    ['Mistral', (c) => `<circle cx="${c}" cy="292" r="21" fill="#1e1e1c"/>${[[0, 0, '#ffd800'], [3, 0, '#ffd800'], [0, 1, '#ffaf00'], [1, 1, '#ffaf00'], [2, 1, '#ffaf00'], [3, 1, '#ffaf00'], [0, 2, '#ff8205'], [2, 2, '#ff8205'], [3, 2, '#ff8205'], [0, 3, '#fa500f'], [3, 3, '#fa500f']].map(([x, y, f]) => `<rect x="${c - 12 + x * 6}" y="${280 + y * 6}" width="6" height="6" fill="${f}"/>`).join('')}`],
    ['DeepSeek', (c) => `<circle cx="${c}" cy="292" r="21" fill="#4d6bfe"/><path d="M${c - 13} 293 q6 -12 18 -6 q5 3 9 -2 q-1 9 -8 11 q4 3 1 6 q-4 -4 -8 -3 q-9 2 -12 -6z" fill="#fff"/><circle cx="${c + 3}" cy="292" r="1.6" fill="#4d6bfe"/>`],
    ['Qwen', (c) => `<circle cx="${c}" cy="292" r="21" fill="#615ced"/><path d="M${c} 277 l13 7.5 v15 l-13 7.5 l-13 -7.5 v-15z" fill="none" stroke="#fff" stroke-width="3"/><path d="M${c} 285 l6 3.5 v7 l-6 3.5 l-6 -3.5 v-7z" fill="#fff"/>`],
  ];
  const CORES_VAGAO = ['#d8cbb3', '#c9baa0', '#d8cbb3', '#c9baa0', '#d8cbb3', '#c9baa0', '#d8cbb3'];
  function roda(cx, r, cls = 'roda') {
    return `<g class="${cls}"><circle cx="${cx}" cy="${351 - r}" r="${r}" fill="#1e1e1c" stroke="#7f7667" stroke-width="2"/>${[0, 45, 90, 135].map((a) => `<line x1="${cx - r + 3}" y1="${351 - r}" x2="${cx + r - 3}" y2="${351 - r}" stroke="#a39682" stroke-width="1.6" transform="rotate(${a} ${cx} ${351 - r})"/>`).join('')}<circle cx="${cx}" cy="${351 - r}" r="3" fill="#c8643a"/></g>`;
  }
  function vagao(i, x) {
    const [nome, marca] = MODELOS[i];
    return `<g transform="translate(${x} 0)"><g class="vagao"><title>${nome}</title>
      <rect x="4" y="262" width="142" height="70" rx="9" fill="${CORES_VAGAO[i]}"/>
      <rect x="0" y="256" width="150" height="10" rx="4" fill="#46423a"/>
      <rect x="4" y="324" width="142" height="6" fill="#625b50"/>
      <g transform="translate(0 -5)"><g class="vagao-marca">${marca(75)}</g></g>
      <text x="75" y="319" text-anchor="middle" font-family="Nunito Sans, sans-serif" font-weight="800" font-size="12.5" fill="#1e1e1c">${nome}</text>
      ${roda(32, 13)}${roda(118, 13)}
      <rect x="146" y="314" width="16" height="5" rx="2" fill="#46423a"/></g></g>`;
  }
  function locomotiva(x, versao) {
    return `<g transform="translate(${x} 0)"><g class="trem-corpo">
      <polygon points="225,250 520,214 520,346 225,300" fill="url(#gFarol)" class="farol"/>
      <g class="fumaca"><circle cx="202" cy="220" r="10" fill="#bfb6a5"/><circle cx="202" cy="220" r="10" fill="#bfb6a5"/><circle cx="202" cy="220" r="10" fill="#bfb6a5"/></g>
      <rect x="0" y="226" width="92" height="106" rx="8" fill="#1f5e63"/>
      <rect x="-6" y="218" width="104" height="12" rx="5" fill="#16474b"/>
      <rect x="16" y="244" width="34" height="30" rx="4" fill="#f4efe5"/><rect x="56" y="244" width="22" height="30" rx="4" fill="#f4efe5" opacity=".85"/>
      <circle cx="33" cy="262" r="5" fill="#c8643a"/>
      <rect x="86" y="258" width="140" height="72" rx="30" fill="#35342f"/>
      <rect x="86" y="300" width="140" height="8" fill="#c8643a"/>
      <rect x="190" y="226" width="22" height="36" rx="3" fill="#c8643a"/><rect x="185" y="222" width="32" height="8" rx="3" fill="#a24f2c"/>
      <rect x="140" y="246" width="18" height="16" rx="8" fill="#a39682"/>
      <text x="152" y="290" text-anchor="middle" font-family="Fraunces, serif" font-weight="700" font-size="19" fill="#f4efe5" letter-spacing="1.5">TRILHO</text>
      <text x="46" y="298" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="500" fill="#f4efe5">v${esc(versao)}</text>
      <circle cx="228" cy="276" r="9" fill="#f4efe5"/><circle cx="228" cy="276" r="5" fill="#fff8e6"/>
      <polygon points="222,318 250,344 222,344" fill="#625b50"/>
      ${roda(40, 17)}${roda(108, 19)}${roda(160, 19)}${roda(206, 14)}
      <rect x="40" y="328" width="168" height="4" rx="2" fill="#a39682" class="biela"/></g></g>`;
  }
  function montarTrem(versao) {
    const g = $('#trem');
    if (!g) return;
    let x = 0, html = '';
    for (let i = MODELOS.length - 1; i >= 0; i--) { html += vagao(i, x); x += 164; }
    html += locomotiva(x, versao);
    g.innerHTML = html;
    g.setAttribute('transform', `translate(${1290 - x} 0)`);
    let postes = '';
    for (let p = 0; p <= 2000; p += 400) {
      postes += `<g transform="translate(${p} 0)"><rect x="200" y="200" width="6" height="152" fill="#46423a"/><rect x="186" y="206" width="34" height="5" rx="2" fill="#46423a"/>
        <path d="M206 210 Q406 236 606 210" fill="none" stroke="#625b50" stroke-width="1.2"/><path d="M190 210 Q390 240 590 210" fill="none" stroke="#625b50" stroke-width="1.2"/></g>`;
    }
    $('#postes').innerHTML = postes;
  }

  // ---------------- dinâmicas visuais ----------------
  const mpCasca = '<div class="mp"><div class="mp-topo"><i></i><i></i><i></i></div><div class="mp-menu"><i></i><i class="at"></i><i></i><i></i><i></i></div><div class="mp-palco"><div class="mp-l c"></div><div class="mp-l"></div><div class="mp-linha"><i></i><i class="b"></i></div><div class="mp-linha"><i></i><i class="b w"></i></div><div class="mp-linha"><i></i><i class="b"></i></div></div></div>';
  const linhas = (n, sel) => Array.from({ length: n }, (_, k) => `<div class="mp-linha ${k === sel ? 'anima-linha' : ''}"><i></i><i></i><i class="b ${['', 'w', 'e'][k % 3]}"></i></div>`).join('');
  const DIN = [
    { g: 'estrutura', t: 'Casca: topo, menu e palco', p: 'Topo escuro com a marca, menu lateral por seções e o palco claro onde a tela mora.',
      i: ['Item atual com ponto que pulsa; seção abre em 180ms.', 'Abaixo de 900px o menu vira gaveta pela esquerda.', 'Um arquivo de menu alimenta lateral e gaveta, filtrado por permissão.'],
      r: ['02-CASCA.md', '09-ACESSO-E-MENU.md'], d: mpCasca },
    { g: 'estrutura', t: 'Lista → modal → edição', p: 'Clicar na linha abre o modal de detalhe. Nunca edição na tabela, nunca página só para ver.',
      i: ['A pessoa nunca perde o lugar na lista.', 'A linha aberta fica marcada; ao fechar, a vista fica levemente tingida.', 'Editar sai do modal, salvar volta para ele.'],
      r: ['03-LISTAGEM.md', '04-MODAL-DE-DETALHE.md'], d: `<div class="mp"><div class="mp-topo"><i></i><i></i></div><div class="mp-palco" style="left:6px">${linhas(5, 1)}</div><div class="mp-modal"><div class="mp-l c"></div><div class="mp-abas"><i></i><i></i><i></i><b></b></div><div class="mp-campos"><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>` },
    { g: 'estrutura', t: 'Modal de detalhe com abas', p: 'Ficha (resumo), faixa de ações e abas: "Dados" e uma aba para cada relação.',
      i: ['Mostra todas as colunas, em seções por tema; nunca um bloco "Outros dados".', 'Leitura em formato de formulário, campos em 12 colunas.', 'Aba e registro aberto ficam na URL (?ver=, ?aba=).'],
      r: ['04-MODAL-DE-DETALHE.md'], d: `<div class="mp" style="padding:10px"><div class="mp-l c"></div><div class="mp-l" style="width:60%"></div><div class="mp-abas"><i></i><i></i><i></i><b></b></div><div class="mp-campos"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>` },
    { g: 'estrutura', t: 'A linha da aba abre no lugar', v: '1.1', p: 'Na aba de relação, a linha expande ali mesmo com todos os campos e as ações do dia a dia.',
      i: ['Botão "Abrir em <tela>" leva ao modal do registro na tela dele.', 'Decisão pesada fica na tela própria.', 'Dá para andar pelo sistema inteiro sem sair do lugar.'],
      r: ['04-MODAL-DE-DETALHE.md'], d: `<div class="mp"><div class="mp-palco" style="left:6px;top:6px">${linhas(1)}<div class="mp-linha mp-linha sel"><i></i><i></i><i class="b"></i></div><div class="mp-exp"><i></i><i></i><i></i><i></i><em>Abrir em Atividades →</em></div>${linhas(2)}</div></div>` },
    { g: 'estrutura', t: 'Guia de tela', p: 'Tela com regra de negócio abre com a faixa "Como funciona esta tela", em passos com ícone.',
      i: ['Clicar num passo rola até a parte da tela e a destaca.', 'Esconder é lembrado por tela.', 'O guia também serve de documentação do produto.'],
      r: ['07-GUIA-DE-TELA.md'], d: '<div class="mp mp-guia"><div class="mp-passos"><span><i>1</i>Recebe</span><span><i>2</i>Confere</span><span><i>3</i>Decide</span></div><div class="mp-alvo"></div></div>' },
    { g: 'dado', t: 'Badge para estado, chip para coisa', p: 'Vocabulário fixo é badge com cor, ícone e texto; registro, código e documento é chip.',
      i: ['A mesma palavra em todas as telas, de um mapa central.', 'Estado nunca só por cor (lei 9).', 'Badges e chips nunca encostam: grupo com espaço de 6px.'],
      r: ['06-VOCABULARIO-VISUAL.md'], d: '<div class="mp mp-badges"><div class="mp-fila"><span class="bd ok">Validada</span><span class="bd al">Aguardando documento</span><span class="bd er">Recusada</span><span class="bd in">Em análise</span></div><div class="mp-fila"><span class="cp">▣ Grupo 2</span><span class="cp code">PEX405</span><span class="cp">◷ 40 h</span></div></div>' },
    { g: 'dado', t: 'Nunca ID cru', p: 'Onde haveria um identificador aparece o nome útil do outro registro, vindo da API.',
      i: ['Lista, cabeçalho, campo, aba e auditoria.', 'Sem nome: "Registro sem nome", nunca o ID.', 'Uma varredura automática procura IDs na tela.'],
      r: ['06-VOCABULARIO-VISUAL.md', '13-CONTRATO-COM-A-API.md'], d: '<div class="mp mp-id"><span class="cru">01JD3K9QZ7XW2M4N8P6R</span><span class="bom cp">▣ Semana Acadêmica de SI</span></div>' },
    { g: 'dado', t: 'Busca, filtros e estado na URL', p: 'A lista roda no servidor; página, busca, ordem, filtros, registro aberto e aba vivem no endereço.',
      i: ['O link de um colega abre exatamente a mesma coisa.', 'Busca ao digitar; a lupa abre o modal de filtros.', 'Contagem por etapa nos botões de filtro.'],
      r: ['03-LISTAGEM.md', '13-CONTRATO-COM-A-API.md'], d: '<div class="mp mp-url"><div class="mp-barra-url">/atividades<b>?q=semana&amp;grupo=3&amp;ver=a12</b></div><div class="mp-fila"><span class="bd in">Grupo 3</span><span class="cp">⌕ semana</span></div>' + linhas(2) + '</div>' },
    { g: 'dado', t: 'Painel e auditoria', p: 'O painel responde "o que pede atenção agora"; a auditoria mostra quem mudou o quê, com antes e depois.',
      i: ['Números que contam ao entrar; leitura em uma frase por bloco.', 'Toda ação com conta e pessoa (operador).', 'Valores na auditoria com as mesmas palavras e rótulos das telas.'],
      r: ['12-PAINEL-E-AUDITORIA.md'], d: '<div class="mp mp-painel"><div class="mp-tiles"><div>47<small>pontos</small></div><div>23<small>faltam</small></div><div>2<small>atenção</small></div></div><div class="mp-aud">Situação: <s>Em análise</s> → <ins>Validada</ins> · Ana Lima (ana.lima)</div></div>' },
    { g: 'acao', t: 'Formulário e erro no campo', v: '1.2', p: 'Erro de validação deixa o campo vermelho com a mensagem embaixo e leva o foco ao primeiro campo errado.',
      i: ['Vale para o front e para o 422 do servidor, mapeado ao campo.', 'Campo em outra aba ou etapa: a tela vai até ela.', 'Foco só no envio, nunca ao sair de um campo.'],
      r: ['05-FORMULARIO.md', '10-FEEDBACK-E-ESTADOS.md'], d: '<div class="mp mp-form"><div class="f1"><div class="mp-rot">Título da atividade</div><div class="mp-in"></div><div class="mp-msg">Informe o título.</div></div><div class="f2"><div class="mp-rot">Horas</div><div class="mp-in"></div></div><span class="mp-salvar">✓ Salvar</span></div>' },
    { g: 'acao', t: 'Confirmação e retorno', p: 'Confirmação, sucesso e erro passam por um serviço de feedback; nada de alert do navegador.',
      i: ['Cancelar à esquerda, confirmar à direita, com espaço entre eles.', 'Foco inicial em Cancelar; Esc cancela.', 'Depois do sucesso, mensagem curta e volta para onde a pessoa estava.'],
      r: ['10-FEEDBACK-E-ESTADOS.md'], d: '<div class="mp"><div class="mp-conf"><b>Arquivar atividade?</b><div class="mp-l"></div><div class="mp-l" style="width:55%"></div><div><span>Cancelar</span><span class="p">Arquivar</span></div></div><div class="mp-toast">✓ Atividade arquivada.</div></div>' },
    { g: 'acao', t: 'Exclusão lógica com prévia', p: 'Arquivar e restaurar; antes de confirmar, a prévia lista tudo o que será afetado.',
      i: ['Não existe apagar de verdade em nenhuma tela.', 'Trilhas de log nunca entram na cascata ("mantidas").', 'O nível mais alto vê e restaura o que foi arquivado.'],
      r: ['09-ACESSO-E-MENU.md', '13-CONTRATO-COM-A-API.md'], d: '<div class="mp mp-prev"><div class="linha"><span>Atividade</span><b>1</b></div><div class="linha"><span>Comprovantes</span><b>2</b></div><div class="linha kept"><span>Histórico (mantido)</span><b>5</b></div><span class="bd al estado">Arquivada · restaurável</span></div>' },
    { g: 'acao', t: 'Acesso por nível', p: 'Dois eixos: nível (hierarquia) e permissão (o que faz). O que o nível não pode, não aparece.',
      i: ['Esconder, não desabilitar.', 'O nível mais alto faz tudo, nunca barrado por falta de contexto.', 'Acesso sensível pede motivo e fica registrado.'],
      r: ['09-ACESSO-E-MENU.md'], d: '<div class="mp mp-acesso"><div><b>Admin</b><i></i><i></i><i></i><i></i></div><div><b>Gestor</b><i></i><i></i><i class="x"></i><i></i></div><div><b>Leitura</b><i></i><i class="x"></i><i class="x"></i><i class="x"></i></div></div>' },
    { g: 'base', t: 'Celular: só rola na vertical', p: 'Tabela vira cartões, abas quebram de linha, menu vira gaveta pela esquerda.',
      i: ['Rolagem lateral é defeito, com varredura automática.', 'Alvos de toque de 44px.', 'Modal ocupa a tela com as partes fixas.'],
      r: ['11-RESPONSIVO-E-ACESSIBILIDADE.md'], d: '<div class="mp-cel"><div class="mp-cel-tela"><div class="mp-cartao"><i></i><i></i></div><div class="mp-cartao"><i></i><i></i></div><div class="mp-cartao"><i></i><i></i></div><div class="mp-gaveta"><i></i><i></i><i></i><i></i></div></div></div>' },
    { g: 'base', t: 'Tokens e cor de exceção', p: 'Toda cor, raio e fonte vem de tokens escopados no painel. Um botão primário por tela.',
      i: ['Neutros quentes entre charcoal e areia.', 'Duas cores de realce, em dose pequena.', 'Sem faixa colorida na lateral, sem sombra em item de menu.'],
      r: ['01-TOKENS.md', '00-PRINCIPIOS.md'], d: '<div class="mp mp-tokens"><div class="t1">neutro-900</div><div class="t2">areia</div><div class="t3">realce 1</div><div class="t4">realce 2</div><div class="t5">sucesso</div><div class="t6">alerta</div><div class="t7">erro</div><div class="t8">info</div></div>' },
    { g: 'base', t: 'Movimento com função', p: 'Animação leve e que explica: entrada do modal, abrir seção, pulso do atual, números que contam.',
      i: ['Modal: opacidade + 6px em 160ms.', 'Seção do menu: 180ms.', 'Tudo desliga com prefers-reduced-motion.'],
      r: ['01-TOKENS.md', '11-RESPONSIVO-E-ACESSIBILIDADE.md'], d: '<div class="mp mp-mov"><div><span>modal 160ms</span><i style="--d:.8s"></i></div><div><span>menu 180ms</span><i style="--d:.9s"></i></div><div><span>pulso</span><i style="--d:1.8s"></i></div><div><span>contagem</span><i style="--d:1.2s"></i></div></div>' },
    { g: 'base', t: 'Contrato com a API', p: 'O front e o back falam o mesmo envelope: lista paginada, detalhe completo, rótulos no lugar de ID, 422 por campo.',
      i: ['A API entrega o que a tela precisa.', 'Chaves do payload iguais às da validação.', 'Campo imutável depois de usado: 422 naquele campo.'],
      r: ['13-CONTRATO-COM-A-API.md', 'back/docs/arquitetura/PAINEL.md'], d: '<div class="mp mp-api"><pre>{ <span class="k">"message"</span>: <span class="s">"Confira os campos."</span>,\n  <span class="k">"errors"</span>: {\n    <span class="k">"hours"</span>: [<span class="s">"Informe as horas."</span>]\n  } }</pre></div>' },
  ];
  function montarDinamicas() {
    $('#dinGrade').innerHTML = DIN.map((d, k) => `<article class="din revela" data-g="${d.g}">
      <div class="din-palco" aria-hidden="true">${d.d}</div>
      <div class="din-txt"><div class="din-cab"><span>${String(k + 1).padStart(2, '0')}</span><h3>${esc(d.t)}</h3>${d.v ? `<em class="din-nova">v${d.v}</em>` : ''}</div>
      <p>${esc(d.p)}</p><ul>${d.i.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="din-ref">${d.r.map((f) => `<a href="${doc(f)}" target="_blank" rel="noopener">${esc(f.split('/').pop())}</a>`).join('')}</div></div></article>`).join('');
    document.querySelectorAll('.din-f').forEach((b) => b.onclick = () => {
      document.querySelectorAll('.din-f').forEach((x) => x.classList.toggle('ativo', x === b));
      document.querySelectorAll('.din').forEach((c) => c.hidden = !!b.dataset.g && c.dataset.g !== b.dataset.g);
    });
  }

  // ---------------- kit, leis, versões ----------------
  const md = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
  function montarKit(k) {
    const n = k.numeros;
    [['nLeis', n.leis], ['nDocs', n.docs_padrao], ['nArq', n.docs_arquitetura], ['nSkills', n.skills]].forEach(([id, v]) => $('#' + id).dataset.conta = v);
    $('#docsLista').innerHTML = k.docs_padrao.map((d) => `<a class="doc" href="${doc(d.arquivo)}" target="_blank" rel="noopener"><i>${d.arquivo.slice(0, 2)}</i>${esc(d.titulo)}</a>`).join('');
    $('#leisLista').innerHTML = k.leis.map((l) => `<li><span class="n">${l.n}</span><div><b>${esc(l.titulo)}</b><p>${md(l.texto)}</p></div></li>`).join('');
    $('#arvSkF').textContent = `${k.skills_front.length} skills: ${k.skills_front.slice(0, 2).join(', ')}…`;
    $('#arvSkB').textContent = `${k.skills_back.length} skills: ${k.skills_back.slice(0, 2).join(', ')}…`;
  }
  function data(iso) { const [a, m, d] = iso.split('-'); return `${d}/${m}/${a}`; }
  function montarVersoes(vs) {
    const v0 = vs[0].versao;
    ['versaoTopo', 'versaoHero', 'versaoRodape'].forEach((id) => $('#' + id).textContent = 'v' + v0);
    $('#linhaTempo').innerHTML = vs.map((v, k) => `<li class="versao revela ${k === 0 ? 'atual' : ''}"><div class="versao-cartao">
      <div class="versao-cab"><span class="versao-n">v${esc(v.versao)}</span><h3>${esc(v.titulo)}</h3><span class="tipo ${esc(v.tipo)}">${v.tipo === 'lancamento' ? 'lançamento' : esc(v.tipo)}</span><span class="versao-data">${data(v.data)}${k === 0 ? ' · atual' : ''}</span></div>
      <p class="versao-resumo">${esc(v.resumo)}</p><ul>${v.mudancas.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
      <div class="versao-pe"><span>Origem: ${esc(v.origem)}</span></div>
      <div class="versao-pe" style="margin-top:8px"><a href="${GH}/commit/${esc(v.commit)}" target="_blank" rel="noopener">commit ${esc(v.commit)}</a>${v.arquivos.slice(0, 5).map((f) => `<a href="${GH}/${f.endsWith('/') ? 'tree' : 'blob'}/main/${esc(f)}" target="_blank" rel="noopener">${esc(f.split('/').filter(Boolean).pop())}</a>`).join('')}</div>
      </div></li>`).join('');
    return v0;
  }

  // ---------------- comportamento da página ----------------
  function contar(el) {
    const alvo = +el.dataset.conta;
    if (reduz) { el.textContent = alvo; return; }
    const t0 = performance.now();
    const passo = (t) => { const p = Math.min(1, (t - t0) / 900); el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
    setTimeout(() => { el.textContent = alvo; }, 1100);
  }
  function observar() {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visivel');
      if (e.target.matches('[data-conta]')) contar(e.target);
      io.unobserve(e.target);
    }), { threshold: .18 });
    document.querySelectorAll('.revela, [data-conta]').forEach((el) => io.observe(el));
    // estações: o trem anda até a última estação que entrou na tela
    const lis = [...document.querySelectorAll('#estacoes li')];
    const io2 = new IntersectionObserver(() => {
      let ult = -1;
      lis.forEach((li, k) => { const r = li.getBoundingClientRect(); if (r.top < innerHeight * .8) ult = k; });
      lis.forEach((li, k) => li.classList.toggle('chegou', k <= ult));
      $('#linhaTrem').style.setProperty('--e', Math.max(0, ult) / (lis.length - 1));
    }, { threshold: [0, .5, 1] });
    lis.forEach((li) => io2.observe(li));
    addEventListener('scroll', () => io2.takeRecords && lis.forEach(() => {}), { passive: true });
    // menu atual
    const secs = ['como', 'kit', 'dinamicas', 'demo', 'versoes'].map((id) => document.getElementById(id));
    const io3 = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('atual', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach((s) => s && io3.observe(s));
  }
  function progresso() {
    const t = $('#progTrem');
    const f = () => { const h = document.documentElement; t.style.setProperty('--p', h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)); };
    addEventListener('scroll', f, { passive: true }); f();
  }
  function aviso(txt) { const a = $('#aviso'); a.textContent = txt; a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 2000); }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copiar]');
    if (b) navigator.clipboard.writeText(b.dataset.copiar).then(() => aviso('Comando copiado.'));
  });
  window.trilhoAviso = aviso;

  async function iniciar() {
    montarDinamicas();
    let versao = '1.2.0';
    try {
      const [k, v] = await Promise.all([fetch('data/kit.json').then((r) => r.json()), fetch('data/versoes.json').then((r) => r.json())]);
      montarKit(k);
      versao = montarVersoes(v.versoes);
    } catch (e) { console.warn('dados do kit indisponíveis', e); }
    montarTrem(versao);
    observar();
    progresso();
  }
  iniciar();
})();
