/* Modos rápidos: Relâmpago (60 s de desafios sorteados de todos os temas) e Memória (achar os pares). */
const Relampago = (() => {
  const { fmt } = Visual;
  const SEGUNDOS = 60, XP_ACERTO = 3;

  /* Pool sorteado de todos os temas: V/F, lacunas, "qual é o par?" e questões fáceis. */
  const doTema = t => {
    const j = Jogos.dados(t.id) || {};
    const pares = j.pares || [];
    const vf = (j.vf || []).map(([f, v, e]) => ({ t, rot: '✅ ou ❌?', f, ops: ['✅ Verdadeiro', '❌ Falso'], r: v ? 0 : 1, e, vf: true }));
    const lac = (j.lac || []).map(([f, r, er]) => ({ t, rot: '🧩 Complete', f: f.replace('___', '______'), ops: UI.embaralhar([r, ...er]), certa: r, e: `Era **${r}**.` }));
    const assoc = pares.length >= 3 ? pares.map(([a, b]) => ({ t, rot: '🔗 Qual é o par?', f: `**${a}** →`, ops: UI.embaralhar([b, ...UI.embaralhar(pares.filter(x => x[1] !== b).map(x => x[1])).slice(0, 2)]), certa: b, e: `**${a}** → ${b}.` })) : [];
    const mc = UI.embaralhar(CAT.qsDoTema(t.id).filter(q => q.n === 1)).slice(0, 2).map(q => ({ t, rot: '🎯 Questão rápida', f: q.enun, ops: UI.embaralhar(q.alts), certa: q.alts[q.c], e: q.exp }));
    return [...vf, ...lac, ...assoc, ...mc].map(x => (x.vf ? x : { ...x, r: x.ops.indexOf(x.certa) }));
  };
  const todas = () => CAT.temas.flatMap(doTema);

  const iniciar = () => {
    const pool = UI.embaralhar(todas());
    if (!pool.length) { UI.toast('Ainda não há desafios.'); return; }
    if (!MetodoTelas.podeJogar()) return;
    Jogos.iniciar({ tipo: 'relampago', titulo: '⚡ Relâmpago', cor: '#f97316', pool, acertos: 0, total: 0, resta: SEGUNDOS });
  };

  const pergunta = G => {
    if (!G.pool.length) G.pool = UI.embaralhar(todas());
    const it = G.pool.pop();
    const pal = document.getElementById('palco');
    pal.style.setProperty('--c', Jogos.cor(it.t));
    pal.innerHTML = `<div class="kind">${it.rot} · ${it.t.ic} ${it.t.t} · acertos: ${G.acertos} · recorde: ${Estado.get().recRel || 0}</div>
      <h3 class="q">${fmt(it.f)}</h3><div class="${it.vf ? 'vf' : 'opts'}">${it.ops.map((o, i) => `<button class="${it.vf ? (i ? 'f' : 'v') : 'opt'}" data-i="${i}">${fmt(o)}</button>`).join('')}</div>
      ${G.ultimo ? `<p class="ultimo">${G.ultimo}</p>` : ''}`;
    const responder = i => {
      const ok = i === it.r;
      G.total += 1;
      if (ok) { G.acertos += 1; Estado.ganharXP(XP_ACERTO); }
      UI.som(ok ? 'ok' : 'no');
      pal.classList.remove('flash-ok', 'flash-no'); void pal.offsetWidth; pal.classList.add(ok ? 'flash-ok' : 'flash-no');
      G.ultimo = ok ? '' : `❌ Anterior: ${fmt(it.e || '')}`;
      pergunta(G);
    };
    pal.querySelectorAll('[data-i]').forEach(b => { b.onclick = () => responder(Number(b.dataset.i)); });
  };

  const fim = G => {
    const rec = G.acertos > (Estado.get().recRel || 0);
    if (rec) Estado.set({ recRel: G.acertos });
    UI.som('fim');
    if (rec) UI.confete();
    document.getElementById('palco').innerHTML = `<div class="resfase"><div class="count">${G.acertos}</div><h2>acerto${G.acertos === 1 ? '' : 's'} em ${G.total}</h2>
      <p>${rec ? '🏆 Novo recorde!' : `Recorde: ${Estado.get().recRel || 0}`}</p><p><b>+${G.acertos * XP_ACERTO} XP</b></p>
      <div class="grid g2" style="margin-top:16px"><button class="btn ac" onclick="Relampago.iniciar()">🔁 De novo</button><button class="btn gh" onclick="Jogos.sair()">Sair</button></div></div>`;
    UI.conquistasNovas();
  };

  const montar = G => {
    pergunta(G);
    const el = () => document.getElementById('rel');
    Jogos.relogio = setInterval(() => {
      if (!el()) { Jogos.parar(); return; }
      G.resta -= 1;
      el().textContent = G.resta;
      if (G.resta <= 10) el().classList.add('urg');
      if (G.resta <= 0) { Jogos.parar(); fim(G); }
    }, 1000);
  };

  return { iniciar, montar };
})();

const Memoria = (() => {
  const { fmt, esc } = Visual;
  const PARES = 6, VIRA_MS = 900;

  // Sem tema: sorteia pares de vários temas.
  const iniciar = (id = null) => {
    const base = id
      ? (Jogos.dados(id)?.pares || []).map(p => ({ p, t: CAT.tema(id) }))
      : CAT.temas.flatMap(t => (Jogos.dados(t.id)?.pares || []).map(p => ({ p, t })));
    const escolhidos = UI.embaralhar(base).slice(0, PARES);
    if (escolhidos.length < 3) { UI.toast('Poucos pares neste tema.'); return; }
    if (!MetodoTelas.podeJogar()) return;
    const cartas = UI.embaralhar(escolhidos.flatMap((x, par) => [{ txt: x.p[0], par, t: x.t, lado: 0 }, { txt: x.p[1], par, t: x.t, lado: 1 }]));
    const t = id ? CAT.tema(id) : null;
    Jogos.iniciar({ tipo: 'memoria', titulo: t ? `🧠 Memória · ${t.t}` : '🧠 Memória', cor: t ? Jogos.cor(t) : '#8b5cf6', cartas, abertas: [], achados: 0, mov: 0, total: escolhidos.length, id });
  };

  const montar = G => {
    const pal = document.getElementById('palco');
    pal.innerHTML = `<p class="small mut" style="margin-bottom:10px">Vire duas cartas. Achou o par? Elas ficam abertas com a mesma cor.</p>
      <div class="memo">${G.cartas.map((c, i) => `<button class="mc" data-i="${i}" style="--tc:${Jogos.cor(c.t)}"><span class="fr">?</span><span class="vs">${c.lado ? '' : `<small>${c.t.ic}</small>`}${fmt(c.txt)}</span></button>`).join('')}</div>`;
    pal.querySelectorAll('.mc').forEach(b => { b.onclick = () => virar(G, b); });
  };

  const virar = (G, b) => {
    if (G.abertas.length >= 2 || b.classList.contains('vira')) return;
    b.classList.add('vira');
    G.abertas.push(b);
    if (G.abertas.length < 2) return;
    G.mov += 1;
    document.getElementById('mov').textContent = `${G.mov} jogada${G.mov > 1 ? 's' : ''}`;
    const [a, c] = G.abertas.map(x => G.cartas[+x.dataset.i]);
    if (a.par === c.par) {
      const cor = Jogos.CORES_PAR[G.achados % Jogos.CORES_PAR.length];
      G.abertas.forEach(x => { x.classList.add('achou'); x.style.setProperty('--pc', cor); });
      G.abertas = []; G.achados += 1; UI.som('ok');
      if (G.achados === G.total) setTimeout(() => fim(G), 500);
      return;
    }
    UI.som('no');
    setTimeout(() => { G.abertas.forEach(x => x.classList.remove('vira')); G.abertas = []; }, VIRA_MS);
  };

  const fim = G => {
    const xp = Math.max(10, 40 - (G.mov - G.total) * 2);
    Estado.ganharXP(xp);
    UI.som('fim');
    if (G.mov <= G.total + 2) UI.confete();
    document.getElementById('palco').innerHTML = `<div class="resfase"><div class="count">${G.mov}</div><h2>jogadas para ${G.total} pares</h2><p><b>+${xp} XP</b></p>
      <div class="grid g2" style="margin-top:16px"><button class="btn ac" onclick="Memoria.iniciar(${G.id ? `'${esc(G.id)}'` : ''})">🔁 De novo</button><button class="btn gh" onclick="Jogos.sair()">Sair</button></div></div>`;
    UI.conquistasNovas();
  };

  return { iniciar, montar };
})();
