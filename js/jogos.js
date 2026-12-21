/* Jogos: fase do tema (múltipla escolha, V/F, ordenar, ligar pares, lacuna), Relâmpago e Memória. */
const Jogos = (() => {
  const { fmt, esc } = Visual;
  const TEMPO_MC = 90, TEMPO_VF = 20, TEMPO_REL = 60;
  const CORES_PAR = ['#22c55e', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6'];
  const NOMES = { mc: 'Múltipla escolha', vf: 'Verdadeiro ou falso', ordem: 'Monte a sequência', pares: 'Ligue as colunas', lac: 'Complete a lacuna', assoc: 'Qual é o par?', lembra: 'Lembra? (flashcard)' };

  const dados = id => ((window.JOGOS || {})[CURSO.id] || {})[id] || null;
  const cor = t => dados(t.id)?.cor || t.disc.cor;
  const embaralhar = UI.embaralhar;
  let G = null;
  let relogio = null;

  const parar = () => { clearTimeout(relogio); clearInterval(relogio); relogio = null; };
  const palco = () => document.getElementById('palco');

  /* ---------- montar a fase ---------- */
  const escolherQuestoes = id => {
    const qs = embaralhar(CAT.qsDoTema(id));
    const porNivel = [1, 2, 3].map(n => qs.find(q => q.n === n)).filter(Boolean);
    return [...porNivel, ...qs.filter(q => !porNivel.includes(q))].slice(0, 4);
  };

  const passosDaFase = t => {
    const j = dados(t.id) || {};
    const mc = escolherQuestoes(t.id).map(q => ({ k: 'mc', q }));
    const vf = embaralhar(j.vf || []).slice(0, 4).map(v => ({ k: 'vf', v }));
    const lac = embaralhar(j.lac || []).slice(0, 2).map(l => ({ k: 'lac', l }));
    const ordem = j.ordem ? [{ k: 'ordem', o: j.ordem }] : [];
    const pares = j.pares ? [{ k: 'pares', p: embaralhar(j.pares).slice(0, 5) }] : [];
    return [mc[0], vf[0], ordem[0], mc[1], lac[0], vf[1], pares[0], mc[2], vf[2], lac[1], mc[3], vf[3]].filter(Boolean);
  };

  /* Treino misturado: TODAS as questões do tema + desafios de outros tipos, em ordem sorteada,
     sem dois do mesmo tipo seguidos quando possível. */
  const intercalar = lista => {
    const resto = [...lista], out = [];
    while (resto.length) {
      const i = resto.findIndex(x => !out.length || x.k !== out[out.length - 1].k);
      out.push(...resto.splice(i < 0 ? 0 : i, 1));
    }
    return out;
  };

  const passosDoMix = t => {
    const j = dados(t.id) || {};
    const pares = j.pares || [];
    const mc = embaralhar(CAT.qsDoTema(t.id)).map(q => ({ k: 'mc', q }));
    const vf = embaralhar(j.vf || []).slice(0, 4).map(v => ({ k: 'vf', v }));
    const lac = embaralhar(j.lac || []).slice(0, 2).map(l => ({ k: 'lac', l }));
    const assoc = pares.length >= 3 ? embaralhar(pares).slice(0, 2).map(p => ({ k: 'assoc', p, todos: pares })) : [];
    const lembra = embaralhar(t.flash || []).slice(0, 2).map(f => ({ k: 'lembra', f }));
    const extras = [...(j.ordem ? [{ k: 'ordem', o: j.ordem }] : []), ...(pares.length ? [{ k: 'pares', p: embaralhar(pares).slice(0, 5) }] : [])];
    return intercalar(embaralhar([...mc, ...vf, ...lac, ...assoc, ...lembra, ...extras]));
  };

  const mix = id => {
    const t = CAT.tema(id);
    const passos = passosDoMix(t);
    if (!passos.length) { UI.toast('Este tema ainda não tem desafios.'); return; }
    G = { tipo: 'fase', titulo: `🎲 ${t.t}`, cor: cor(t), tema: t, passos, i: 0, pts: 0, max: 0, combo: 0, xp: 0 };
    Nav.ir('jogo');
  };

  const fase = id => {
    const t = CAT.tema(id);
    const passos = passosDaFase(t);
    if (!passos.length) { UI.toast('Este tema ainda não tem fase.'); return; }
    G = { tipo: 'fase', titulo: `${t.ic} ${t.t}`, cor: cor(t), tema: t, passos, i: 0, pts: 0, max: 0, combo: 0, xp: 0 };
    Nav.ir('jogo');
  };

  /* ---------- casca da tela ---------- */
  const html = () => {
    if (!G) return '<p class="mut">Nenhum jogo em andamento.</p>';
    const extra = G.tipo === 'relampago' ? '<span class="relogio" id="rel">60</span>' : G.tipo === 'memoria' ? '<span class="relogio" id="mov">0</span>' : '<span class="combo2" id="cb"></span>';
    return `<div style="--c:${G.cor}"><div class="top"><button class="back" onclick="Jogos.sair()" aria-label="Sair">✕</button><h1>${esc(G.titulo)}</h1>${extra}</div>
      ${G.tipo === 'fase' ? '<div class="gbar"><i id="pg"></i></div>' : ''}<div class="palco" id="palco"></div></div>`;
  };

  const montar = () => {
    if (!G) return;
    if (G.tipo === 'fase') return mostrar();
    if (G.tipo === 'relampago') return Relampago.montar(G);
    if (G.tipo === 'memoria') return Memoria.montar(G);
  };

  const sair = () => { parar(); G = null; Nav.voltar(); };

  /* ---------- pontuação e retorno ---------- */
  const pontuar = (ok, got, max) => {
    G.pts += got; G.max += max;
    G.combo = ok ? G.combo + 1 : 0;
    UI.som(ok ? 'ok' : 'no');
    if (!ok && navigator.vibrate) navigator.vibrate(120);
    const cb = document.getElementById('cb');
    if (cb) cb.textContent = G.combo > 1 ? `🔥 x${G.combo}` : '';
    if (ok && G.combo >= 3) { UI.flutuar(`🔥 COMBO x${G.combo}`, null, null, 'combo'); UI.som('combo'); }
  };
  const ganhar = n => { G.xp += n; Estado.ganharXP(n); UI.flutuar(`+${n} XP`, innerWidth / 2 - 30, innerHeight / 3); };

  const retorno = (ok, texto, titulo) => {
    const f = palco().querySelector('.fb');
    f.className = `fb show ${ok ? 'ok' : 'no'}`;
    f.innerHTML = `<h4>${titulo || (ok ? '✅ Isso!' : '❌ Quase. Veja por quê:')}</h4><div>${texto}</div><button class="btn full" id="nx" style="margin-top:12px">Continuar →</button>`;
    const nx = document.getElementById('nx');
    nx.onclick = proximo;
    nx.focus({ preventScroll: true });
    f.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    UI.conquistasNovas();
  };

  const proximo = () => { G.i += 1; mostrar(); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const barraTempo = (seg, aoAcabar) => {
    const b = palco().querySelector('.tbar i');
    b.style.transition = 'none'; b.style.width = '100%'; void b.offsetWidth;
    b.style.transition = `width ${seg}s linear`; b.style.width = '0';
    parar();
    relogio = setTimeout(() => { if (palco()) aoAcabar(); }, seg * 1000);
  };
  const congelarTempo = () => {
    parar();
    const b = palco()?.querySelector('.tbar i');
    if (b) { const w = getComputedStyle(b).width; b.style.transition = 'none'; b.style.width = w; }
  };

  /* ---------- cada tipo de desafio ---------- */
  const cabeca = st => `<div class="kind">${NOMES[st.k]} · ${G.i + 1} de ${G.passos.length}</div>`;

  const mc = st => {
    const q = st.q, ordem = embaralhar(q.alts.map((_, k) => k));
    palco().innerHTML = `${cabeca(st)}<div class="tbar"><i></i></div><span class="lvlb l${q.n}">${['', 'Fácil', 'Médio', 'Difícil'][q.n]}</span>
      <h3 class="q">${fmt(q.enun)}</h3><div class="opts">${ordem.map((k, i) => `<button class="opt" data-i="${i}"><b>${'ABCDE'[i]}</b> ${fmt(q.alts[k])}</button>`).join('')}</div><div class="fb"></div>`;
    const bs = [...palco().querySelectorAll('.opt')];
    const responder = i => {
      congelarTempo();
      bs.forEach((b, j) => { b.disabled = true; if (ordem[j] === q.c) b.classList.add('ok'); else if (j === i) b.classList.add('no'); });
      const ok = i >= 0 && ordem[i] === q.c;
      Estado.responder(q.id, q.n, ok);
      if (ok) G.xp += ({ 1: 10, 2: 20, 3: 30 })[q.n] || 10;
      pontuar(ok, ok ? 1 : 0, 1);
      retorno(ok, `${i < 0 ? '⏰ Tempo esgotado. ' : ''}<b>Resposta:</b> ${fmt(String(q.alts[q.c]).replace(/\.$/, ''))}. ${fmt(q.exp)}`);
    };
    bs.forEach((b, i) => { b.onclick = () => responder(i); });
    barraTempo(TEMPO_MC, () => responder(-1));
  };

  const vf = st => {
    const [frase, certo, exp] = st.v;
    palco().innerHTML = `${cabeca(st)}<div class="tbar"><i></i></div><h3 class="q">${fmt(frase)}</h3>
      <div class="vf"><button class="v">✅ Verdadeiro</button><button class="f">❌ Falso</button></div><div class="fb"></div>`;
    const bs = [...palco().querySelectorAll('.vf button')];
    const responder = r => {
      congelarTempo();
      bs.forEach(b => { b.disabled = true; });
      const ok = r === certo;
      pontuar(ok, ok ? 1 : 0, 1);
      if (ok) ganhar(5);
      retorno(ok, `${r === null ? '⏰ Tempo esgotado. ' : ''}<b>${certo ? 'Verdadeiro' : 'Falso'}.</b> ${fmt(exp)}`);
    };
    bs[0].onclick = () => responder(true);
    bs[1].onclick = () => responder(false);
    barraTempo(TEMPO_VF, () => responder(null));
  };

  const balancar = b => { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); };
  const notaDeErros = err => (err <= 1 ? 2 : err <= 3 ? 1 : 0);

  const ordem = st => {
    const itens = st.o.i;
    let pos = 0, err = 0;
    palco().innerHTML = `${cabeca(st)}<h3 class="q">${esc(st.o.h)}</h3><p class="small mut">Toque nos itens na ordem certa.</p>
      <div class="seq" id="sq"><em>comece pelo primeiro…</em></div><div class="pool">${embaralhar(itens.map((t, j) => ({ t, j }))).map(x => `<button data-j="${x.j}">${fmt(x.t)}</button>`).join('')}</div><div class="fb"></div>`;
    const sq = document.getElementById('sq');
    palco().querySelectorAll('.pool button').forEach(b => {
      b.onclick = () => {
        if (+b.dataset.j !== pos) { err += 1; UI.som('no'); balancar(b); return; }
        if (!pos) sq.innerHTML = '';
        sq.insertAdjacentHTML('beforeend', `<span><i>${pos + 1}</i>${fmt(itens[pos])}</span>`);
        b.remove(); pos += 1; UI.som('ok');
        if (pos < itens.length) return;
        const nota = notaDeErros(err);
        pontuar(nota > 0, nota, 2);
        if (nota) ganhar(nota * 8);
        retorno(nota > 0, err ? `Você errou ${err} toque${err > 1 ? 's' : ''}. Leia a sequência em voz alta uma vez.` : 'Ordem perfeita, sem nenhum erro.', err ? 'Sequência completa' : '🏆 Perfeito!');
      };
    });
  };

  const pares = st => {
    const p = st.p;
    let sel = null, feitos = 0, err = 0;
    palco().innerHTML = `${cabeca(st)}<h3 class="q">Toque num item da esquerda e depois no par dele à direita.</h3>
      <div class="pares"><div class="col">${p.map((x, j) => `<button data-l="${j}">${fmt(x[0])}</button>`).join('')}</div>
      <div class="col">${embaralhar(p.map((x, j) => ({ t: x[1], j }))).map(x => `<button data-r="${x.j}">${fmt(x.t)}</button>`).join('')}</div></div><div class="fb"></div>`;
    const L = [...palco().querySelectorAll('[data-l]')], R = [...palco().querySelectorAll('[data-r]')];
    L.forEach(b => { b.onclick = () => { if (b.disabled) return; L.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = +b.dataset.l; }; });
    R.forEach(b => {
      b.onclick = () => {
        if (sel === null || b.disabled) return;
        if (+b.dataset.r !== sel) { err += 1; UI.som('no'); balancar(b); return; }
        const corPar = CORES_PAR[feitos % CORES_PAR.length];
        [L[sel], b].forEach(x => { x.classList.remove('sel'); x.classList.add('feito'); x.style.setProperty('--pc', corPar); x.disabled = true; });
        sel = null; feitos += 1; UI.som('ok');
        if (feitos < p.length) return;
        const nota = notaDeErros(err);
        pontuar(nota > 0, nota, 2);
        if (nota) ganhar(nota * 8);
        retorno(nota > 0, err ? `${err} tentativa${err > 1 ? 's' : ''} errada${err > 1 ? 's' : ''}. Releia os pares coloridos.` : 'Todos os pares certos de primeira.', err ? 'Pares completos' : '🏆 Perfeito!');
      };
    });
  };

  const lacuna = st => {
    const [frase, resp, erradas] = st.l;
    const partes = esc(frase).split('___');
    palco().innerHTML = `${cabeca(st)}<h3 class="q lac">${partes[0]}<span class="buraco" id="bur">______</span>${partes[1] || ''}</h3>
      <div class="pool">${embaralhar([resp, ...erradas]).map(o => `<button>${esc(o)}</button>`).join('')}</div><div class="fb"></div>`;
    const bur = document.getElementById('bur');
    const bs = [...palco().querySelectorAll('.pool button')];
    bs.forEach(b => {
      b.onclick = () => {
        const ok = b.textContent === resp;
        bs.forEach(x => { x.disabled = true; if (x.textContent === resp) x.classList.add('ok'); });
        if (!ok) b.classList.add('no');
        bur.textContent = resp; bur.classList.add(ok ? 'cheio' : 'errado');
        pontuar(ok, ok ? 1 : 0, 1);
        if (ok) ganhar(5);
        retorno(ok, `<b>Resposta:</b> ${esc(resp)}.`);
      };
    });
  };

  /* "Qual é o par?": um item da esquerda e 4 opções da direita. */
  const assoc = st => {
    const [a, b] = st.p;
    const ops = embaralhar([b, ...embaralhar(st.todos.filter(x => x[1] !== b).map(x => x[1])).slice(0, 3)]);
    palco().innerHTML = `${cabeca(st)}<div class="tbar"><i></i></div><h3 class="q">🔗 <b>${fmt(a)}</b> combina com…</h3>
      <div class="opts">${ops.map((o, i) => `<button class="opt" data-i="${i}"><b>${'ABCD'[i]}</b> ${fmt(o)}</button>`).join('')}</div><div class="fb"></div>`;
    const bs = [...palco().querySelectorAll('.opt')];
    const responder = i => {
      congelarTempo();
      bs.forEach((x, j) => { x.disabled = true; if (ops[j] === b) x.classList.add('ok'); else if (j === i) x.classList.add('no'); });
      const ok = i >= 0 && ops[i] === b;
      pontuar(ok, ok ? 1 : 0, 1);
      if (ok) ganhar(5);
      retorno(ok, `${i < 0 ? '⏰ Tempo esgotado. ' : ''}<b>${fmt(a)}</b> → ${fmt(b)}.`);
    };
    bs.forEach((x, i) => { x.onclick = () => responder(i); });
    barraTempo(TEMPO_VF + 10, () => responder(-1));
  };

  /* "Lembra?": pergunta do flashcard; a pessoa tenta lembrar, vira a carta e diz se acertou. */
  const lembra = st => {
    const [frente, verso] = st.f;
    palco().innerHTML = `${cabeca(st)}<div class="cartao-lembra" id="cl"><div class="cl-frente">🧠 ${fmt(frente)}<small>Pense na resposta e toque para virar</small></div>
      <div class="cl-verso">${fmt(verso)}</div></div><div class="vf" id="clr" style="visibility:hidden"><button class="v">✅ Eu lembrava</button><button class="f">🤔 Não lembrava</button></div><div class="fb"></div>`;
    const cl = document.getElementById('cl'), r = document.getElementById('clr');
    cl.onclick = () => { if (cl.classList.contains('vira')) return; cl.classList.add('vira'); UI.som('virar'); r.style.visibility = 'visible'; };
    const responder = ok => {
      r.querySelectorAll('button').forEach(b => { b.disabled = true; });
      pontuar(ok, ok ? 1 : 0, 1);
      if (ok) ganhar(4);
      retorno(ok, ok ? 'Boa memória! Esse já está gravado.' : 'Tudo bem: ler a resposta agora já ajuda a fixar.', ok ? '✅ Lembrou!' : '📌 Agora você sabe');
    };
    r.querySelector('.v').onclick = () => responder(true);
    r.querySelector('.f').onclick = () => responder(false);
  };

  const TIPOS = { mc, vf, ordem, pares, lac: lacuna, assoc, lembra };

  const mostrar = () => {
    const pg = document.getElementById('pg');
    if (pg) pg.style.width = `${(G.i / G.passos.length) * 100}%`;
    if (G.i >= G.passos.length) return fim();
    const st = G.passos[G.i];
    palco().classList.remove('entra'); void palco().offsetWidth; palco().classList.add('entra');
    TIPOS[st.k](st);
  };

  /* ---------- resultado ---------- */
  const fim = () => {
    parar();
    const pct = Math.round((G.pts / Math.max(1, G.max)) * 100);
    const est = pct >= 85 ? 3 : pct >= 60 ? 2 : 1;
    Estado.salvarEstrelas(G.tema.id, est);
    ganhar(est * 10);
    UI.som('fim');
    if (est === 3) UI.confete();
    const msg = est === 3 ? 'Mandou muito bem! A banca que lute. 🏆' : est === 2 ? 'Bom! Mais uma rodada e fixa de vez.' : 'Valeu o treino. Releia a aula e tente de novo.';
    const prox = CAT.ordem[CAT.ordem.findIndex(x => x.id === G.tema.id) + 1];
    palco().innerHTML = `<div class="resfase"><div class="estrelas">${[1, 2, 3].map(k => `<span class="${est >= k ? 'on' : ''}" style="animation-delay:${k * 0.25}s">★</span>`).join('')}</div>
      <h2>${pct}% de acerto</h2><p>${msg}</p><p><b>+${G.xp} XP</b> nesta rodada</p>
      ${Sono.cartao()}
      <div class="grid g2" style="margin-top:16px"><button class="btn ac" onclick="Jogos.${G.titulo.startsWith('🎲') ? 'mix' : 'fase'}('${G.tema.id}')">🔁 Jogar de novo</button>
      <button class="btn gh" onclick="Jogos.sair()">📖 Voltar à aula</button>
      ${prox ? `<button class="btn" style="grid-column:1/-1" onclick="Nav.ir('tema',{id:'${prox.id}'})">Próximo tema: ${prox.ic} ${esc(prox.t)} →</button>` : ''}</div></div>`;
    UI.conquistasNovas();
  };

  /* ---------- modos rápidos (Relâmpago e Memória ficam em jogos-modos.js) ---------- */
  const iniciar = estado => { parar(); G = estado; Nav.ir('jogo'); };

  return { dados, cor, fase, mix, html, montar, sair, parar, iniciar, CORES_PAR, get estado() { return G; }, set relogio(v) { relogio = v; } };
})();
