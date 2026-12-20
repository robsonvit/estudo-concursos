/* Tela do tema (aula em cartões coloridos com desenhos) e mapa de temas da matéria. */
const Aula = (() => {
  const { fmt, esc } = Visual;
  const S = () => Estado.get();
  const NOMES_NIVEL = { 1: 'Fácil', 2: 'Médio', 3: 'Difícil' };
  const estrelas = (n, cls = '') => `<span class="est ${cls}">${[1, 2, 3].map(k => `<i class="${n >= k ? 'on' : ''}">★</i>`).join('')}</span>`;

  /* ---------- mapa de temas (tabuleiro) ---------- */
  const tile = (t, i) => {
    const st = S().temas[t.id] || {};
    const selo = st.conc ? `<span class="selo ok">✅ ${st.melhor || 0}%</span>` : st.visto ? '<span class="selo">👀 visto</span>' : '<span class="selo novo">novo</span>';
    return `<button class="tile" style="--c:${Jogos.cor(t)};animation-delay:${i * 0.04}s" onclick="Nav.ir('tema',{id:'${t.id}'})">
      <span class="n">${t.ic}</span><span class="bd"><span class="tt">${esc(t.t)}</span>${estrelas(st.est || 0)}<span class="small mut">cai muito: ${'🔥'.repeat(t.prio)}</span>${selo}</span></button>`;
  };

  const disciplina = ({ id }) => {
    const d = CAT.disc(id);
    const temas = CAT.temas.filter(t => t.disc.id === id).sort((a, b) => b.prio - a.prio);
    return `<div class="top"><button class="back" onclick="Nav.voltar()" aria-label="Voltar">←</button><h1>${d.ic} ${d.nome}</h1></div>
      <p class="mut" style="margin-bottom:12px">Toque num tema: aula com desenhos, depois a fase com desafios. As estrelas mostram seu melhor resultado.</p>
      <div class="board">${temas.map(tile).join('')}</div>
      <div class="grid g2" style="margin-top:16px">
        <button class="modo" style="--c:#ef4444" onclick="Quiz.chefao('${id}')"><b>👹 Chefão da matéria</b><span>Só questões difíceis. Gabarite para vencer.</span></button>
        <button class="modo" style="--c:#8b5cf6" onclick="Memoria.iniciar()"><b>🧠 Memória misturada</b><span>Ache os pares de vários temas.</span></button></div>`;
  };

  /* ---------- cartões da aula ---------- */
  const dicas = t => `${t.macetes.map(m => `<div class="tip mac"><span>💡</span><div>${fmt(m)}</div></div>`).join('')}
    ${t.pegas.map(m => `<div class="tip pega"><span>🚨</span><div>${fmt(m)}</div></div>`).join('')}`;

  const cartoes = t => {
    const j = Jogos.dados(t.id);
    const lista = j?.aula?.length
      ? j.aula.map(([h, dg, idx]) => ({ h, dg, linhas: idx.map(i => t.resumo[i]).filter(Boolean) }))
      : t.resumo.reduce((acc, r, i) => (i % 2 ? (acc[acc.length - 1].linhas.push(r), acc) : [...acc, { h: `Parte ${acc.length + 1}`, linhas: [r] }]), []);
    const usados = new Set(j?.aula?.flatMap(a => a[2]) || t.resumo.map((_, i) => i));
    const resto = t.resumo.filter((_, i) => !usados.has(i));
    return [
      ...lista.filter(c => c.linhas.length),
      ...(resto.length ? [{ h: 'Mais pontos para gravar', linhas: resto }] : []),
      ...(t.visual ? [{ h: 'Esquema resumo', html: Visual.render(t.visual) }] : []),
      { h: 'Macetes e pegadinhas', html: dicas(t) }
    ];
  };

  const cartao = (c, i) => `<article class="acard${c.dg ? '' : ' solo'}"><div class="atx"><div class="anum">${i + 1}</div><h3>${esc(c.h)}</h3>
    ${c.linhas ? `<ul>${c.linhas.map(l => `<li>${fmt(l)}</li>`).join('')}</ul>` : ''}${c.html || ''}</div>${c.dg ? Desenho.html(c.dg) : ''}</article>`;

  /* ---------- tela do tema ---------- */
  const ABAS = [['aula', '🎨 Aula'], ['mapa', '🧠 Mapa mental'], ['fase', '🎮 Fase'], ['flash', '⚡ Flashcards'], ['questoes', '✍️ Questões']];

  const corpo = {
    aula: t => {
      const cs = cartoes(t);
      return `<div class="cards" id="cards">${cs.map(cartao).join('')}</div>
        <div class="cnav"><button class="btn gh" id="pv">←</button><div class="dots" id="dots">${cs.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div><button class="btn gh" id="nxc">→</button></div>
        <button class="btn ac full grande" onclick="Jogos.fase('${t.id}')">🎮 Jogar a fase deste tema</button>
        <button class="btn gh full" style="margin-top:10px" onclick="Nav.ir('tema',{id:'${t.id}',aba:'mapa'},false)">🧠 Ver o mapa mental do tema</button>`;
    },
    mapa: t => Mapa.tela(t),
    fase: t => {
      const st = S().temas[t.id] || {};
      return `<div class="card"><div class="row"><div class="sp"><h3>Sua melhor fase</h3><p class="small mut">3 estrelas = 85% ou mais.</p></div>${estrelas(st.est || 0, 'grande')}</div></div>
        <div class="grid g2" style="margin-top:14px">
          <button class="modo" style="--c:var(--c)" onclick="Jogos.fase('${t.id}')"><b>🎮 Fase completa</b><span>12 desafios: múltipla escolha, V/F, ordenar, ligar colunas e lacunas.</span></button>
          <button class="modo" style="--c:#8b5cf6" onclick="Memoria.iniciar('${t.id}')"><b>🧠 Memória do tema</b><span>Vire as cartas e ache os pares.</span></button>
          <button class="modo" style="--c:#f97316" onclick="Relampago.iniciar()"><b>⚡ Relâmpago</b><span>60 segundos de V/F de todas as matérias.</span></button>
          <button class="modo" style="--c:#0ea5e9" onclick="Telas.ouvir('${t.id}')"><b>🔊 Ouvir o resumo</b><span>Para revisar de olhos fechados.</span></button></div>`;
    },
    flash: t => `<p class="mut" style="margin-bottom:12px">Toque no cartão para virar. Seja honesto: o jogo traz de volta o que você esqueceu.</p>
      <button class="btn full" onclick="Extras.flash(CAT.flashes.filter(f=>f.tema.id==='${t.id}'),'${esc(t.t)}')">Começar ${t.flash.length} flashcards ⚡</button>`,
    questoes: t => {
      const qs = CAT.qsDoTema(t.id);
      return `<p class="mut" style="margin-bottom:12px">Faça "Todas" com 60% ou mais para concluir o tema (+50 XP).</p>
        <div class="grid g3">${[1, 2, 3].map(n => `<button class="btn gh" onclick="Quiz.doTema('${t.id}',${n})"><span class="lvlb l${n}">${NOMES_NIVEL[n]}</span> ${qs.filter(q => q.n === n).length} questões</button>`).join('')}</div>
        <button class="btn ac full" style="margin-top:12px" onclick="Quiz.doTema('${t.id}',0)">🎯 Todas (${qs.length}): concluir tema</button>
        ${S().temas[t.id]?.conc ? `<p class="done" style="margin-top:12px">✅ Tema concluído · melhor nota ${S().temas[t.id].melhor}%</p>` : ''}`;
    }
  };

  const tela = ({ id, aba = 'aula' }) => {
    const t = CAT.tema(id);
    Estado.marcarVisto(id);
    const st = S().temas[id] || {};
    return `<div class="tela-tema" style="--c:${Jogos.cor(t)}">
      <div class="top"><button class="back" onclick="Nav.voltar()" aria-label="Voltar">←</button><h1 class="sp"></h1><button class="back" onclick="Telas.ouvir('${id}')" aria-label="Ouvir">🔊</button></div>
      <div class="thero"><div class="sp"><div class="small">${t.disc.ic} ${t.disc.nome} · cai muito: ${'🔥'.repeat(t.prio)}</div><h2>${esc(t.t)}</h2>${estrelas(st.est || 0)}</div><div class="tic">${t.ic}</div></div>
      <div class="tabs">${ABAS.map(([k, r]) => `<button class="${k === aba ? 'on' : ''}" onclick="Nav.ir('tema',{id:'${id}',aba:'${k}'},false)">${r}</button>`).join('')}</div>
      ${(corpo[aba] || corpo.aula)(t)}</div>`;
  };

  /* Liga o deslizar dos cartões depois que a tela aparece. */
  const depois = () => {
    Mapa.ligar();
    const box = document.getElementById('cards');
    if (!box) return;
    const dots = [...document.querySelectorAll('#dots i')];
    let cur = 0;
    const largura = () => box.clientWidth + 16;
    const ir = k => { cur = Math.max(0, Math.min(dots.length - 1, k)); box.scrollTo({ left: largura() * cur, behavior: 'smooth' }); };
    box.onscroll = () => { const k = Math.round(box.scrollLeft / largura()); cur = k; dots.forEach((d, i) => d.classList.toggle('on', i === k)); };
    document.getElementById('pv').onclick = () => ir(cur - 1);
    document.getElementById('nxc').onclick = () => ir(cur + 1);
  };

  return { tela, disciplina, depois, estrelas };
})();
