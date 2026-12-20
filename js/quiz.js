/* Motor de questões: treino (com correção na hora) e simulado (cronometrado). */
const Quiz = (() => {
  const { fmt } = Visual;
  const LETRAS = 'ABCDE';
  const NOMES = { 1: 'Fácil', 2: 'Médio', 3: 'Difícil' };
  const XP = { 1: 10, 2: 20, 3: 30 };
  let Q = null;
  let relogio = null;

  const pararRelogio = () => { clearInterval(relogio); relogio = null; };
  const desenhar = () => { UI.raiz().innerHTML = html(); };

  const iniciar = ({ titulo, questoes, simulado = false, minutos = 0, revisao = false, aoFim = null }) => {
    pararRelogio();
    if (!questoes.length) { UI.toast('Nenhuma questão disponível aqui.'); return; }
    Q = {
      titulo, simulado, revisao, aoFim, i: 0, fim: false,
      lista: questoes.map(q => ({ q, ordem: UI.embaralhar(q.alts.map((_, k) => k)), resp: null })),
      restante: minutos * 60
    };
    if (simulado) {
      relogio = setInterval(() => {
        Q.restante -= 1;
        const el = document.getElementById('timer');
        if (el) el.textContent = mmss(Q.restante);
        if (Q.restante <= 0) { UI.toast('⏰ Tempo esgotado!'); entregar(); }
      }, 1000);
    }
    Nav.ir('quiz');
  };

  const mmss = s => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, '0')}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;

  const responder = k => {
    const item = Q.lista[Q.i];
    if (Q.simulado) { item.resp = k; desenhar(); return; }
    if (item.resp != null) return;
    item.resp = k;
    const acertou = item.ordem[k] === item.q.c;
    const combo = Estado.responder(item.q.id, item.q.n, acertou, Q.revisao);
    UI.som(acertou ? 'ok' : 'no');
    desenhar();
    if (acertou) {
      const el = document.querySelector('.alt.ok');
      const r = el?.getBoundingClientRect();
      UI.flutuar(`+${XP[item.q.n]} XP`, r ? r.right - 90 : null, r ? r.top : null);
      if (combo >= 3) UI.flutuar(`🔥 COMBO x${combo}`, null, null, 'combo');
    }
    UI.conquistasNovas();
  };

  const proxima = () => {
    if (Q.i < Q.lista.length - 1) { Q.i += 1; desenhar(); window.scrollTo({ top: 0 }); return; }
    if (Q.simulado) { entregar(); return; }
    finalizar();
  };
  const anterior = () => { if (Q.i > 0) { Q.i -= 1; desenhar(); } };

  const entregar = () => {
    pararRelogio();
    Q.lista.forEach(it => {
      if (it.resp != null) Estado.responder(it.q.id, it.q.n, it.ordem[it.resp] === it.q.c);
    });
    finalizar();
  };

  const finalizar = () => {
    const acertos = Q.lista.filter(it => it.resp != null && it.ordem[it.resp] === it.q.c).length;
    Q.fim = true;
    Q.pct = Math.round((acertos / Q.lista.length) * 100);
    Q.acertos = acertos;
    if (Q.simulado) {
      const porDisc = {};
      Q.lista.forEach(it => {
        const d = it.q.disc.id;
        porDisc[d] = porDisc[d] || { ok: 0, tot: 0 };
        porDisc[d] = { ok: porDisc[d].ok + (it.resp != null && it.ordem[it.resp] === it.q.c ? 1 : 0), tot: porDisc[d].tot + 1 };
      });
      Q.porDisc = porDisc;
      Estado.registrarSimulado(Q.pct, porDisc);
    }
    Q.aoFim?.(Q.pct);
    UI.som('fim');
    if (Q.pct >= 70) UI.confete();
    desenhar();
    UI.conquistasNovas();
  };

  const sair = () => {
    if (Q && !Q.fim && Q.lista.some(it => it.resp != null)) {
      UI.modal(`<h3>Sair agora?</h3><p class="mut">${Q.simulado ? 'O simulado será perdido.' : 'As respostas já dadas ficam salvas.'}</p><div class="grid g2" style="margin-top:12px"><button class="btn gh" onclick="UI.fecharModal()">Continuar</button><button class="btn ac" onclick="UI.fecharModal();Quiz.forcarSaida()">Sair</button></div>`);
      return;
    }
    forcarSaida();
  };
  const forcarSaida = () => { pararRelogio(); Q = null; Nav.voltar(); };

  const tela = () => {
    const it = Q.lista[Q.i], q = it.q, respondido = it.resp != null;
    const pct = Math.round(((Q.i + (respondido && !Q.simulado ? 1 : 0)) / Q.lista.length) * 100);
    const classe = k => {
      if (Q.simulado) return it.resp === k ? 'sel' : '';
      if (!respondido) return '';
      if (it.ordem[k] === q.c) return 'ok';
      return it.resp === k ? 'no' : '';
    };
    const alts = it.ordem.map((orig, k) =>
      `<button class="alt ${classe(k)}" onclick="Quiz.responder(${k})" ${respondido && !Q.simulado ? 'disabled' : ''}><span class="lt">${LETRAS[k]}</span><span>${fmt(q.alts[orig])}</span></button>`).join('');
    const feedback = respondido && !Q.simulado
      ? `<div class="exp"><b>${it.ordem[it.resp] === q.c ? '✅ Acertou!' : `❌ Resposta: ${LETRAS[it.ordem.indexOf(q.c)]}`}</b><div>${fmt(q.exp)}</div></div>
         <button class="btn full" onclick="Quiz.proxima()">${Q.i < Q.lista.length - 1 ? 'Próxima →' : 'Ver resultado 🏁'}</button>` : '';
    const navSim = Q.simulado
      ? `<div class="grid" style="margin-top:6px;grid-template-columns:1fr 1.4fr 1fr;gap:8px"><button class="btn gh" onclick="Quiz.anterior()">←</button><button class="btn" onclick="Quiz.proxima()">${Q.i < Q.lista.length - 1 ? 'Próxima →' : 'Entregar'}</button><button class="btn ac" onclick="Quiz.confirmarEntrega()">🏁</button></div>` : '';
    return `<div class="top"><button class="back" onclick="Quiz.sair()" aria-label="Sair">✕</button><h1>${Q.titulo}</h1>${Q.simulado ? `<div class="lvl">⏱️ <span id="timer" class="timer">${mmss(Q.restante)}</span></div>` : `<div class="lvl">🔥 ${Estado.get().combo}</div>`}</div>
      <div class="bar" style="margin-bottom:14px"><i style="width:${pct}%"></i></div>
      <div class="card">
        <div class="qhead"><span class="lvlb l${q.n}">${NOMES[q.n]}</span><span class="small mut">${q.disc.ic} ${q.tema.t}</span><span class="sp"></span><span class="small mut">${Q.i + 1}/${Q.lista.length}</span></div>
        <div class="enun">${fmt(q.enun)}</div>${alts}${feedback}${navSim}
      </div>`;
  };

  const confirmarEntrega = () => {
    const vazias = Q.lista.filter(it => it.resp == null).length;
    UI.modal(`<h3>Entregar o simulado?</h3><p class="mut">${vazias ? `Faltam ${vazias} questões sem resposta.` : 'Todas respondidas.'}</p><div class="grid g2" style="margin-top:12px"><button class="btn gh" onclick="UI.fecharModal()">Voltar</button><button class="btn ac" onclick="UI.fecharModal();Quiz.entregar()">Entregar</button></div>`);
  };

  const resultado = () => {
    const estrelas = Q.pct >= 90 ? 3 : Q.pct >= 70 ? 2 : Q.pct >= 50 ? 1 : 0;
    const erradas = Q.lista.filter(it => it.resp == null || it.ordem[it.resp] !== it.q.c);
    const frase = Q.pct >= 90 ? 'Gabaritou! A banca que lute. 🏆' : Q.pct >= 70 ? 'Nota de aprovado! 💪' : Q.pct >= 50 ? 'Quase lá. Revise os erros abaixo.' : 'Bora de novo: leia o resumo e os macetes.';
    const disc = Q.porDisc ? `<div class="card"><h3>Por matéria</h3>${Object.entries(Q.porDisc).map(([d, v]) => { const D = CAT.disc(d); const p = Math.round((v.ok / v.tot) * 100); return `<div style="margin-top:10px"><div class="row small"><b>${D.ic} ${D.nome}</b><span class="sp"></span>${v.ok}/${v.tot} (${p}%)</div><div class="bar"><i style="width:${p}%;background:${D.cor}"></i></div></div>`; }).join('')}</div>` : '';
    return `<div class="top"><button class="back" onclick="Quiz.forcarSaida()">←</button><h1>Resultado</h1></div>
      <div class="stack">
        <div class="card hero" style="text-align:center"><div style="font-size:44px;letter-spacing:6px">${'⭐'.repeat(estrelas)}${'☆'.repeat(3 - estrelas)}</div>
          <div class="count" style="margin:8px 0">${Q.pct}%</div><p>${Q.acertos} de ${Q.lista.length} · ${frase}</p></div>
        ${disc}
        <div class="grid g2">${erradas.length ? `<button class="btn ac" onclick="Quiz.refazerErradas()">🔁 Refazer as ${erradas.length} erradas</button>` : ''}<button class="btn gh" onclick="Quiz.forcarSaida()">Continuar</button></div>
        ${erradas.map(it => `<div class="card"><div class="small mut">${it.q.disc.ic} ${it.q.tema.t} · <span class="lvlb l${it.q.n}">${NOMES[it.q.n]}</span></div><p style="margin:8px 0">${fmt(it.q.enun)}</p>
          ${it.resp != null ? `<div class="small" style="color:var(--no)">Você marcou: ${fmt(it.q.alts[it.ordem[it.resp]])}</div>` : '<div class="small mut">Sem resposta</div>'}
          <div class="exp">✅ ${fmt(it.q.alts[it.q.c])}<div class="small mut">${fmt(it.q.exp)}</div></div></div>`).join('')}
      </div>`;
  };

  const refazerErradas = () => {
    const erradas = Q.lista.filter(it => it.resp == null || it.ordem[it.resp] !== it.q.c).map(it => it.q);
    iniciar({ titulo: '🔁 Refazendo erros', questoes: UI.embaralhar(erradas), revisao: true });
  };

  const html = () => (Q ? (Q.fim ? resultado() : tela()) : '<p class="mut">Nenhuma questão em andamento.</p>');

  /* Atalhos de início */
  const doTema = (id, n) => {
    const t = CAT.tema(id);
    const qs = CAT.qsDoTema(id).filter(q => !n || q.n === n);
    const total = CAT.temas.length;
    iniciar({
      titulo: `${t.ic} ${n ? NOMES[n] : 'Todas'}`,
      questoes: n ? UI.embaralhar(qs) : [...qs].sort((a, b) => a.n - b.n),
      aoFim: n ? null : pct => { if (pct >= 60) Estado.concluirTema(id, pct, total); }
    });
  };
  const chefao = discId => iniciar({
    titulo: '👹 Chefão',
    questoes: UI.embaralhar(CAT.qsDaDisc(discId).filter(q => q.n === 3)),
    aoFim: pct => { if (pct === 100) Estado.conquistar('chefao'); }
  });
  const revisao = () => iniciar({ titulo: '🔁 Revisão', questoes: UI.embaralhar(Estado.vencidos(Estado.get().qs).map(CAT.q).filter(Boolean)), revisao: true });
  const simulado = () => {
    const cfg = CURSO.simulado;
    const qs = CURSO.disciplinas.flatMap(d => UI.embaralhar(CAT.qsDaDisc(d.id)).slice(0, cfg.questoes[d.id] || 0));
    iniciar({ titulo: '⏱️ Simulado', questoes: qs, simulado: true, minutos: cfg.minutos });
  };

  return { iniciar, responder, proxima, anterior, entregar, confirmarEntrega, sair, forcarSaida, refazerErradas, html, doTema, chefao, revisao, simulado };
})();
