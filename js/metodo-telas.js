/* Telas do método das provas: cartão "Missão de hoje", aba Provas, resolução com correção obrigatória e resultado. */
const MetodoTelas = (() => {
  const { fmt, esc } = Visual;
  const M = () => Metodo;
  const LETRAS = 'ABCDE';
  const NOMES_NIVEL = { 1: 'Fácil', 2: 'Médio', 3: 'Difícil' };
  const SEG_LEITURA = 6; // errou: tempo mínimo lendo o comentário
  const LINHAS_PONTO = 3;
  const REGRAS = [
    ['📝', '**Prova inteira**, com todas as matérias. Assim você não foge do que é ruim.'],
    ['🔍', '**Corrija uma por uma.** Respondeu, leu o comentário, entendeu, próxima.'],
    ['✂️', 'Prova grande? **Divida em dias.** O app para e volta no mesmo ponto.'],
    ['🎯', '**Meta fixa por dia.** Vale igual em dia bom e em dia ruim.'],
    ['🥊', '**Bata no ponto fraco** com questões da matéria que você mais erra.'],
    ['🔁', 'Terminou todas? **Faça tudo de novo.** O objetivo são 3 voltas.']
  ];

  const dm = iso => iso.slice(5).split('-').reverse().join('/');
  const s = n => (n === 1 ? '' : 's');

  /* ---------- pedaços ---------- */
  const elos = () => `<div class="elos">${M().semana().map(x => {
    const letra = 'DSTQQSS'[new Date(`${x.d}T12:00`).getDay()];
    return `<div class="elo ${x.b ? 'ok' : x.p ? 'meio' : ''} ${x.d === Estado.hoje() ? 'hj' : ''}"><i>${x.b ? '✔' : x.p || ''}</i>${letra}</div>`;
  }).join('')}</div>`;

  const cobranca = h => {
    if (h.batida) return '✅ Meta batida. Quem repete o básico todo dia passa.';
    if (h.feitas) return `Falta${h.falta === 1 ? '' : 'm'} <b>${h.falta}</b> para fechar o dia. Não pare no meio.`;
    if (M().deveOntem()) return '⚠️ Ontem a meta ficou para trás. Hoje a corrente recomeça.';
    return 'Dia bom ou dia ruim, a meta é a mesma. Comece agora.';
  };

  const cartaoHoje = () => {
    const h = M().hoje(), p = M().provaAtual(), n = M().corrente();
    if (!p) return '';
    return `<div class="card missao"><div class="row" style="align-items:flex-start">
        <div class="sp"><div class="pill">🎯 MISSÃO DE HOJE</div><h2>Prova ${p.n} <small>de ${M().provas.length} · ${M().mt().volta}ª volta</small></h2><p class="small">${cobranca(h)}</p></div>
        <div class="ring" style="--p:${h.pct}"><i>${h.feitas}/${h.meta}</i></div></div>
      ${elos()}
      <div class="small" style="margin:8px 0 12px">⛓️ Corrente: <b>${n} dia${s(n)}</b> batendo a meta · Prova ${p.n}: ${M().feitas(p)}/${p.qs.length} corrigidas</div>
      <button class="btn grande full branco" onclick="Nav.ir('prova')">${M().feitas(p) ? '▶️ Continuar a prova' : '✍️ Começar a prova'}</button>
      <button class="lk" onclick="Nav.raizAba('provas')">Ver todas as provas e a estratégia ›</button></div>`;
  };

  /* ---------- aba Provas ---------- */
  const papel = () => {
    const atual = M().provaAtual(), volta = M().mt().volta;
    return `<div class="card"><h3>🗂️ Suas provas · ${volta}ª volta</h3><p class="small mut">Feita e corrigida ganha ✔. Uma por vez, na ordem.</p>
      <div class="papeis">${M().provas.map(p => {
        const nota = M().marca(p.n), ehAtual = atual?.n === p.n;
        const info = nota ? `${Math.round((nota.ok / nota.tot) * 100)}%` : ehAtual ? `${M().feitas(p)}/${p.qs.length}` : '🔒';
        return `<button class="papel ${nota ? 'feito' : ehAtual ? 'atual' : ''}" onclick="MetodoTelas.abrir(${p.n})"><small>Prova</small><b>${p.n}</b><span>${info}</span>${nota ? '<i>✔</i>' : ''}</button>`;
      }).join('')}</div>
      <p class="small mut" style="margin-top:12px">Provas montadas com as ${M().total} questões do app, no estilo da banca. Não são provas oficiais: essas estão mais abaixo.</p></div>`;
  };

  const abrir = n => {
    const atual = M().provaAtual(), nota = M().marca(n);
    if (nota) { verNota(n, nota); return; }
    if (atual?.n === n) { Nav.ir('prova'); return; }
    UI.toast(`🔒 Termine a Prova ${atual?.n} antes.`);
  };

  const barrasDisc = disc => Object.entries(disc).map(([id, [ok, tot]]) => {
    const d = CAT.disc(id), pct = Math.round((ok / tot) * 100);
    return d ? `<div style="margin-top:10px"><div class="row small"><b>${d.ic} ${d.nome}</b><span class="sp"></span>${ok}/${tot} (${pct}%)</div><div class="bar"><i style="width:${pct}%;background:${d.cor}"></i></div></div>` : '';
  }).join('');

  const NOMES_CAUSA = [['✅', 'sabia'], ['🎲', 'chutou e acertou'], ['😶', 'não sabia'], ['🔀', 'confundiu'], ['👀', 'leu errado']];
  const causas = c => `<div class="causas">${c.map((n, i) => (n ? `<span class="pill">${NOMES_CAUSA[i][0]} ${n} ${NOMES_CAUSA[i][1]}</span>` : '')).join('')}</div>`;

  const errosDaProva = n => M().provas[n - 1].qs.filter(q => M().reg(q).v && M().reg(q).r !== M().R.SABIA);
  const refazer = n => {
    UI.fecharModal();
    Quiz.iniciar({ titulo: `🔁 Erros da Prova ${n}`, questoes: UI.embaralhar(errosDaProva(n)), revisao: true });
  };

  const verNota = (n, nota) => {
    const erros = errosDaProva(n).length;
    UI.modal(`<h3>✔ Prova ${n} · ${Math.round((nota.ok / nota.tot) * 100)}%</h3><p class="small mut">${nota.ok} de ${nota.tot} · feita em ${dm(nota.d)}</p>${causas(nota.c)}${barrasDisc(nota.disc)}
      <div class="grid g2" style="margin-top:14px">${erros ? `<button class="btn ac" onclick="MetodoTelas.refazer(${n})">🔁 Refazer ${erros} erro${s(erros)}</button>` : ''}<button class="btn gh" onclick="UI.fecharModal()">Fechar</button></div>`);
  };

  const pontoFraco = () => {
    const lista = M().materias().filter(x => x.tot), f = M().fraco(), temas = M().temasFracos();
    return `<div class="card"><h3>🥊 Ponto fraco</h3><p class="small mut">Estude o que você <b>não</b> sabe. Conta só o que você acertou sabendo, sem chute.</p>
      ${lista.length ? lista.map(x => `<div style="margin-top:10px"><div class="row small"><b>${x.d.ic} ${x.d.nome}</b><span class="sp"></span>${x.pct}% de ${x.tot}</div><div class="bar"><i style="width:${x.pct}%;background:${x.d.cor}"></i></div></div>`).join('') : '<p class="small" style="margin-top:10px">Responda as primeiras questões e o app mostra aqui.</p>'}
      ${f ? `<button class="btn ac full" style="margin-top:14px" onclick="MetodoTelas.atacar('${f.d.id}')">🥊 Atacar ${f.d.ic} ${f.d.nome}</button>` : ''}
      ${temas.length ? `<p class="small" style="margin:14px 0 6px"><b>Temas que mais derrubam você</b> (abra a aula):</p><div class="causas">${temas.map(x => `<button class="pill" onclick="Nav.ir('tema',{id:'${x.t.id}'})">${x.t.ic} ${esc(x.t.t)} · ${x.pct}%</button>`).join('')}</div>` : ''}</div>`;
  };
  const atacar = id => Quiz.iniciar({ titulo: `🥊 ${CAT.disc(id).nome}`, questoes: M().questoesDoAtaque(id), revisao: true });

  const reais = () => {
    const r = M().reais();
    if (!r) return '';
    return `<div class="card"><h3>📜 Provas de verdade</h3><p class="small mut">${esc(r.aviso)} Abra, resolva, corrija e lance aqui: conta na sua meta.</p>
      ${r.lista.map(x => {
        const n = M().notaReal(x.id);
        const situacao = n ? `${n.fim ? '✔' : '✍️'} ${n.ok}/${n.tot} certas${n.vez > 1 ? ` · ${n.vez}ª vez` : ''}` : '';
        return `<div class="real ${n?.fim ? 'feito' : ''}"><b>${esc(x.t)}</b><div class="small mut">${esc(x.obs)}</div>${situacao ? `<div class="small done">${situacao}</div>` : ''}
          <div class="row"><a class="btn gh" target="_blank" rel="noopener" href="${esc(x.prova)}">📄 Prova</a>${x.gab ? `<a class="btn gh" target="_blank" rel="noopener" href="${esc(x.gab)}">🔑 Gabarito</a>` : ''}<button class="btn" onclick="MetodoTelas.lancar('${x.id}')">✔ Lançar</button></div></div>`;
      }).join('')}
      <a class="lk" target="_blank" rel="noopener" href="${esc(r.mais.url)}">${esc(r.mais.t)} ›</a></div>`;
  };

  const lancar = id => {
    const x = M().reais().lista.find(p => p.id === id);
    UI.modal(`<h3>✔ ${esc(x.t)}</h3><p class="small mut">Lance só o que você fez <b>e corrigiu</b> agora.</p>
      <div class="grid duas" style="margin:12px 0"><label class="small">Questões feitas<input id="rfeitas" type="number" inputmode="numeric" min="1" max="200"></label><label class="small">Acertos<input id="rok" type="number" inputmode="numeric" min="0" max="200"></label></div>
      <label class="row small"><input id="rfim" type="checkbox"> Terminei e corrigi a prova inteira</label>
      <p class="small" id="rerro" style="color:var(--no);min-height:20px;margin-top:8px"></p>
      <div class="grid duas"><button class="btn gh" onclick="UI.fecharModal()">Cancelar</button><button class="btn ac" onclick="MetodoTelas.salvarReal('${id}')">Salvar</button></div>`);
  };
  const salvarReal = id => {
    const num = c => { const v = document.getElementById(c).value.trim(); return v === '' ? NaN : Number(v); };
    try {
      const bateu = M().lancarReal(id, num('rfeitas'), num('rok'), document.getElementById('rfim').checked);
      UI.fecharModal();
      UI.som('ok');
      Nav.recarregar();
      if (bateu) festaDaMeta(false); else UI.toast('Lançado na sua meta ✔');
    } catch (e) { document.getElementById('rerro').textContent = e.message; }
  };

  const ajustes = () => {
    const mt = M().mt(), r = M().ritmo();
    return `<div class="card"><h3>🎯 Sua meta por dia</h3><p class="small mut">25 questões corrigidas = cerca de 1 hora. Escolha uma que você cumpre até no pior dia.</p>
      <div class="metas">${M().METAS.map(n => `<button class="${n === mt.meta ? 'on' : ''}" onclick="MetodoTelas.mudarMeta(${n})"><b>${n}</b>questões</button>`).join('')}</div>
      <p class="small" style="margin-top:12px">📆 Nesse ritmo: ${mt.volta}ª volta pronta em <b>${dm(r.fimVolta)}</b>${mt.volta < M().VOLTAS_ALVO ? ` e ${M().VOLTAS_ALVO} voltas em <b>${dm(r.fimTudo)}</b>` : ''}.${r.porDia ? ` Para dar ${M().VOLTAS_ALVO} voltas até a prova: <b>${r.porDia} por dia</b>.` : ''}</p>
      <label class="row small" style="margin-top:12px"><input type="checkbox" ${mt.trava ? 'checked' : ''} onchange="MetodoTelas.mudarTrava(this.checked)"><span><b>🔒 Modo disciplina:</b> Relâmpago e Memória só abrem depois da meta. Cada ${M().QUESTOES_POR_JOGO} questões de prova liberam 1 partida.</span></label></div>`;
  };
  const mudarMeta = n => { M().configurar({ meta: n }); UI.toast(`Meta: ${n} questões por dia`); Nav.recarregar(); };
  const mudarTrava = ligada => { M().configurar({ trava: ligada }); UI.toast(ligada ? '🔒 Modo disciplina ligado' : '🔓 Modo disciplina desligado'); };

  const central = () => `<div class="top"><h1>Provas</h1><div class="lvl">⛓️ ${M().corrente()} dia${s(M().corrente())}</div></div>
    <div class="stack">${cartaoHoje()}
      <details class="card regras" ${M().hoje().feitas || M().corrente() ? '' : 'open'}><summary>📌 A estratégia em 6 regras</summary>${REGRAS.map(([ic, t]) => `<div class="tip"><span>${ic}</span><div>${fmt(t)}</div></div>`).join('')}<p class="small mut" style="margin-top:10px">Método do Matheus Gomes de Melo, aprovado em vários concursos de cartório. Ele fez quase 31 mil questões, com 87% de acerto.</p></details>
      ${papel()}${pontoFraco()}${reais()}${ajustes()}</div>`;

  /* ---------- resolver a prova ---------- */
  let P = null; // { prova, q, ordem, resp, seg } ou { fim }
  let relogio = null;
  const parar = () => { clearInterval(relogio); relogio = null; };

  const preparar = () => {
    const prova = M().provaAtual();
    const q = prova && M().questaoAtual(prova);
    if (!q) return null;
    // Fechou o app sem corrigir? A questão volta já na correção.
    return { prova, q, ordem: UI.embaralhar(q.alts.map((_, i) => i)), resp: null, seg: M().pendente(q) && M().reg(q).r === M().R.ERROU ? SEG_LEITURA : 0 };
  };

  const redesenhar = () => { UI.raiz().innerHTML = tela(); depois(); };
  const prova = () => { P = preparar(); return tela(); };

  const responder = k => {
    if (!P || P.fim || M().respondida(P.q)) return;
    const acertou = P.ordem[k] === P.q.c;
    const combo = M().responder(P.q, acertou);
    P = { ...P, resp: k, seg: acertou ? 0 : SEG_LEITURA };
    UI.som(acertou ? 'ok' : 'no');
    redesenhar();
    if (acertou && combo >= 3) UI.flutuar(`🔥 COMBO x${combo}`, null, null, 'combo');
    document.querySelector('.correcao')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    UI.conquistasNovas();
  };

  /* Linhas do resumo do tema que mais têm a ver com a questão. */
  const palavras = txt => new Set(String(txt).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().match(/[a-z0-9]{4,}/g) || []);
  const pontoDaQuestao = q => {
    const alvo = palavras([q.enun, q.alts[q.c], q.exp].join(' '));
    return [...q.tema.resumo, ...q.tema.macetes, ...q.tema.pegas]
      .map((linha, i) => ({ linha, i, n: [...palavras(linha)].filter(w => alvo.has(w)).length }))
      .sort((a, b) => b.n - a.n || a.i - b.i)
      .slice(0, LINHAS_PONTO).map(x => x.linha);
  };

  const botoesCorrecao = errou => {
    const { R } = M();
    const bt = (cod, ic, t, cls = 'gh') => `<button class="btn ${cls}" ${P.seg ? 'disabled' : ''} onclick="MetodoTelas.corrigir(${cod})">${ic} ${t}</button>`;
    return errou
      ? `<p class="small"><b>Por que errou?</b> <span id="espera">${P.seg ? `Leia o comentário… ${P.seg}` : 'Marque para seguir.'}</span></p><div class="grid tres">${bt(R.NAO_SABIA, '😶', 'Não sabia')}${bt(R.CONFUNDIU, '🔀', 'Confundi')}${bt(R.LEU_ERRADO, '👀', 'Li errado')}</div>`
      : `<p class="small"><b>Seja honesto:</b> chute volta amanhã na revisão.</p><div class="grid duas">${bt(R.SABIA, '✅', 'Eu sabia', '')}${bt(R.CHUTOU, '🎲', 'Chutei')}</div>`;
  };

  const correcao = () => {
    const { q } = P, errou = M().reg(q).r === M().R.ERROU;
    const letra = LETRAS[P.ordem.indexOf(q.c)];
    const busca = `https://www.google.com/search?q=${encodeURIComponent(`${q.tema.t} ${q.disc.nome} concurso`)}`;
    return `<div class="correcao"><div class="exp"><b>${errou ? `❌ Resposta certa: ${letra}` : '✅ Acertou!'}</b>${P.resp == null ? '<div class="small mut">Você respondeu antes, mas faltou corrigir.</div>' : ''}<div>${fmt(q.exp)}</div></div>
      <details class="ponto" ${errou ? 'open' : ''}><summary>📖 Estude só este ponto · ${esc(q.tema.t)}</summary>${pontoDaQuestao(q).map(l => `<p>${fmt(l)}</p>`).join('')}
        <div class="row"><button class="lk" onclick="Nav.ir('tema',{id:'${q.tema.id}'})">Abrir a aula</button><a class="lk" target="_blank" rel="noopener" href="${busca}">Pesquisar</a></div></details>
      ${botoesCorrecao(errou)}</div>`;
  };

  const tela = () => {
    if (!P) return `<div class="top"><button class="back" onclick="Nav.raizAba('provas')" aria-label="Voltar">←</button><h1>Provas</h1></div><p class="mut">Nenhuma prova aberta.</p>`;
    if (P.fim) return resultado();
    const { q } = P, h = M().hoje(), respondida = M().respondida(q), n = P.prova.qs.indexOf(q) + 1;
    const classe = (orig, k) => (!respondida ? '' : orig === q.c ? 'ok' : P.resp === k ? 'no' : '');
    return `<div class="top"><button class="back" onclick="MetodoTelas.sair()" aria-label="Sair">✕</button><h1>Prova ${P.prova.n}</h1><div class="lvl">🎯 ${h.feitas}/${h.meta}</div></div>
      <div class="bar" style="margin-bottom:14px"><i style="width:${Math.round((M().feitas(P.prova) / P.prova.qs.length) * 100)}%"></i></div>
      <div class="card"><div class="qhead"><span class="lvlb l${q.n}">${NOMES_NIVEL[q.n]}</span><span class="small mut">${q.disc.ic} ${esc(q.tema.t)}</span><span class="sp"></span><span class="small mut">${n}/${P.prova.qs.length}</span></div>
        <div class="enun">${fmt(q.enun)}</div>
        ${P.ordem.map((orig, k) => `<button class="alt ${classe(orig, k)}" ${respondida ? 'disabled' : ''} onclick="MetodoTelas.responder(${k})"><span class="lt">${LETRAS[k]}</span><span>${fmt(q.alts[orig])}</span></button>`).join('')}
        ${respondida ? correcao() : ''}</div>`;
  };

  /* Errou: os botões só abrem depois de alguns segundos de leitura. */
  const depois = () => {
    parar();
    if (!P?.seg) return;
    relogio = setInterval(() => {
      const el = document.getElementById('espera');
      if (!el || !P?.seg) { parar(); return; }
      P = { ...P, seg: P.seg - 1 };
      el.textContent = P.seg ? `Leia o comentário… ${P.seg}` : 'Marque para seguir.';
      if (P.seg) return;
      parar();
      document.querySelectorAll('.correcao .btn[disabled]').forEach(b => { b.disabled = false; });
    }, 1000);
  };

  const corrigir = codigo => {
    if (!P || P.fim || P.seg || !M().pendente(P.q)) return;
    const { prova: atual } = P;
    const bateu = M().corrigir(P.q, codigo);
    const acabou = M().completa(atual);
    P = acabou ? { fim: M().fecharProva(atual) } : preparar();
    redesenhar();
    window.scrollTo({ top: 0 });
    if (acabou) { UI.som('fim'); UI.confete(); }
    if (bateu) festaDaMeta(!acabou);
    UI.conquistasNovas();
  };

  const festaDaMeta = podeSeguir => {
    const n = M().corrente();
    UI.som('fim');
    UI.confete();
    UI.modal(`<div style="text-align:center"><div style="font-size:54px">🎯</div><h2>Meta do dia batida!</h2><p class="mut" style="margin:8px 0">⛓️ Corrente: ${n} dia${s(n)}. Jogos liberados. +50 XP</p>${elos()}</div>
      <div class="grid duas" style="margin-top:14px"><button class="btn gh" onclick="UI.fecharModal();${podeSeguir ? 'MetodoTelas.sair()' : ''}">${podeSeguir ? 'Parar por hoje' : 'Fechar'}</button>${podeSeguir ? '<button class="btn ac" onclick="UI.fecharModal()">Fazer mais</button>' : '<button class="btn ac" onclick="UI.fecharModal();Nav.raizAba(\'revisao\')">Ir para a revisão</button>'}</div>`);
  };

  const resultado = () => {
    const { n, volta, nota, pct, anterior, fimDaVolta } = P.fim;
    const antes = anterior ? Math.round((anterior.ok / anterior.tot) * 100) : null;
    const f = M().fraco(), erros = errosDaProva(n).length, prox = M().provaAtual();
    return `<div class="top"><button class="back" onclick="MetodoTelas.sair()" aria-label="Voltar">←</button><h1>Prova ${n} corrigida</h1></div><div class="stack">
      <div class="card hero" style="text-align:center;padding-right:18px"><div class="carimbo">✔ FEITA</div><div class="count" style="margin:10px 0">${pct}%</div><p>${nota.ok} de ${nota.tot} · ${volta}ª volta${antes == null ? '' : ` · antes: ${antes}% (${pct >= antes ? '+' : ''}${pct - antes})`}</p></div>
      ${fimDaVolta ? `<div class="card"><h2>🏆 ${volta}ª volta completa!</h2><p class="mut">Agora faça tudo de novo. Sempre aparece algo que você esqueceu.</p></div>` : ''}
      <div class="card"><h3>Onde você está</h3>${causas(nota.c)}${barrasDisc(nota.disc)}</div>
      ${f ? `<button class="btn ac full" onclick="MetodoTelas.atacar('${f.d.id}')">🥊 Atacar o ponto fraco: ${f.d.nome}</button>` : ''}
      ${erros ? `<button class="btn gh full" onclick="MetodoTelas.refazer(${n})">🔁 Refazer ${erros} questões que não sabia</button>` : ''}
      <button class="btn full" onclick="Nav.ir('prova')">Próxima: Prova ${prox.n} →</button></div>`;
  };

  const sair = () => { parar(); P = null; Nav.voltar(); };

  /* ---------- trava dos jogos ---------- */
  const podeJogar = () => {
    const limitado = !M().semLimite();
    if (M().gastarFicha()) {
      if (limitado) UI.toast(`🎮 Partida liberada. Restam ${M().fichas().livres}.`);
      return true;
    }
    const h = M().hoje(), falta = M().QUESTOES_POR_JOGO - (h.feitas % M().QUESTOES_POR_JOGO);
    UI.modal(`<h3>🔒 Primeiro a prova</h3><p class="mut" style="margin:8px 0">Corrija mais <b>${Math.min(falta, h.falta)}</b> questões de prova e ganhe 1 partida. Batendo a meta (${h.feitas}/${h.meta}), joga à vontade.</p>
      <button class="btn ac full" onclick="UI.fecharModal();Nav.ir('prova')">✍️ Ir para a prova</button><button class="btn gh full" style="margin-top:10px" onclick="UI.fecharModal()">Voltar</button>
      <p class="small mut" style="margin-top:10px">Dá para desligar em Provas → Modo disciplina.</p>`);
    return false;
  };

  return { cartaoHoje, central, prova, depois, abrir, refazer, atacar, lancar, salvarReal, mudarMeta, mudarTrava, responder, corrigir, sair, podeJogar };
})();
