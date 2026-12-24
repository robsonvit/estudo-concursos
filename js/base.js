/* Base: catálogo, navegação, efeitos (som, voz, confete, modal). */
const CAT = (() => {
  const temas = [];
  const questoes = [];
  const flashes = [];
  CURSO.disciplinas.forEach(d => d.temas.forEach(t => {
    const tema = { ...t, disc: d };
    temas.push(tema);
    t.q.forEach((q, i) => questoes.push({ id: `${d.id}.${t.id}.${i}`, n: q[0], enun: q[1], alts: q[2], c: q[3], exp: q[4], tema, disc: d }));
    (t.flash || []).forEach((f, i) => flashes.push({ id: `${d.id}.${t.id}.f${i}`, f: f[0], v: f[1], tema }));
  }));
  const porId = lista => Object.fromEntries(lista.map(x => [x.id, x]));
  const mapaT = porId(temas), mapaQ = porId(questoes), mapaF = porId(flashes);

  // Ordem de estudo: intercala matérias na proporção do peso (matéria de peso 14 aparece
  // mais vezes que a de peso 5), temas mais cobrados primeiro dentro de cada matéria.
  const ordem = (() => {
    const filas = CURSO.disciplinas.map(d => ({ d, feitos: 0, fila: [...d.temas].sort((a, b) => b.prio - a.prio) }));
    const out = [];
    const vez = f => (f.d.peso || 1) / (f.feitos + 1);
    for (let n = 0; n < temas.length; n++) {
      const abertas = filas.filter(f => f.fila.length);
      if (!abertas.length) break;
      const f = abertas.reduce((a, b) => (vez(b) > vez(a) ? b : a));
      out.push(mapaT[f.fila.shift().id]);
      f.feitos += 1;
    }
    return out;
  })();

  return {
    temas, questoes, flashes, ordem,
    tema: id => mapaT[id], q: id => mapaQ[id], fc: id => mapaF[id],
    disc: id => CURSO.disciplinas.find(d => d.id === id),
    qsDoTema: id => questoes.filter(q => q.tema.id === id),
    qsDaDisc: id => questoes.filter(q => q.disc.id === id)
  };
})();

const UI = (() => {
  const raiz = () => document.getElementById('app');
  const embaralhar = arr => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  const toast = msg => {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  };

  const modal = html => {
    fecharModal();
    const m = document.createElement('div');
    m.className = 'modal';
    m.id = 'modal';
    m.innerHTML = `<div class="card">${html}</div>`;
    m.addEventListener('click', e => { if (e.target === m) fecharModal(); });
    document.body.appendChild(m);
    return m;
  };
  const fecharModal = () => document.getElementById('modal')?.remove();

  const confete = (n = 80) => {
    const cores = ['#ffc83d', '#ff5a36', '#7c5cff', '#22c55e', '#0ea5a4'];
    for (let i = 0; i < n; i++) {
      const c = document.createElement('i');
      c.className = 'conf';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = cores[i % cores.length];
      c.style.animationDuration = 1.6 + Math.random() * 1.6 + 's';
      c.style.animationDelay = Math.random() * 0.4 + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 3800);
    }
  };

  const flutuar = (texto, x, y, classe = 'xpf') => {
    const f = document.createElement('div');
    f.className = classe;
    f.textContent = texto;
    if (x != null) { f.style.left = x + 'px'; f.style.top = y + 'px'; }
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 1100);
  };

  let ctx = null;
  /* Efeitos sonoros sintetizados (não precisam de arquivo). Cada som = lista de notas [freq, início, duração, onda, volume]. */
  const SONS = {
    ok: [[660, 0, 0.12, 'triangle', 0.09], [880, 0.08, 0.16, 'triangle', 0.09], [1320, 0.16, 0.12, 'sine', 0.05]],
    no: [[220, 0, 0.16, 'sawtooth', 0.06], [160, 0.1, 0.22, 'sawtooth', 0.06]],
    fim: [[523, 0, 0.18, 'triangle', 0.08], [659, 0.1, 0.18, 'triangle', 0.08], [784, 0.2, 0.18, 'triangle', 0.08], [1046, 0.3, 0.35, 'triangle', 0.09]],
    clique: [[1200, 0, 0.03, 'sine', 0.025]],
    aba: [[700, 0, 0.05, 'sine', 0.04], [1000, 0.04, 0.06, 'sine', 0.035]],
    virar: [[400, 0, 0.07, 'triangle', 0.05], [800, 0.05, 0.09, 'triangle', 0.05]],
    combo: [[784, 0, 0.08, 'square', 0.035], [988, 0.06, 0.08, 'square', 0.035], [1175, 0.12, 0.08, 'square', 0.035], [1568, 0.18, 0.18, 'square', 0.04]],
    conquista: [[523, 0, 0.12, 'triangle', 0.08], [784, 0.1, 0.12, 'triangle', 0.08], [1046, 0.2, 0.12, 'triangle', 0.08], [1568, 0.32, 0.4, 'sine', 0.07], [2093, 0.42, 0.35, 'sine', 0.04]],
    alerta: [[880, 0, 0.12, 'sine', 0.08], [660, 0.16, 0.12, 'sine', 0.08], [880, 0.32, 0.12, 'sine', 0.08], [660, 0.48, 0.2, 'sine', 0.08]],
    tic: [[1500, 0, 0.02, 'square', 0.02]],
    pop: [[300, 0, 0.06, 'sine', 0.07], [600, 0.02, 0.08, 'sine', 0.05]]
  };
  const som = tipo => {
    if (!Estado.get().som) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      (SONS[tipo] || [[440, 0, 0.1, 'sine', 0.05]]).forEach(([f, ini, dur, onda, vol]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = onda;
        const t0 = ctx.currentTime + ini;
        o.frequency.setValueAtTime(f, t0);
        g.gain.setValueAtTime(vol, t0);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g).connect(ctx.destination);
        o.start(t0); o.stop(t0 + dur + 0.02);
      });
    } catch (e) { console.warn('Som indisponível', e); }
  };

  /* Clique suave em botões comuns; abas têm som próprio. Os botões de resposta já tocam acerto/erro. */
  document.addEventListener('click', e => {
    const b = e.target.closest('button, .item, .tile');
    if (!b || b.matches('.alt, .opt') || b.closest('.opts, .vf, .tqops, .pool, .pares, .mem, .flip')) return;
    som(b.closest('.tabs, .nav') ? 'aba' : 'clique');
  }, true);

  const limparMarcas = s => s.replace(/\*\*|==/g, '');
  const falar = textos => {
    if (!('speechSynthesis' in window)) { toast('Seu navegador não tem leitura em voz alta.'); return; }
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); toast('Leitura parada'); return; }
    const voz = speechSynthesis.getVoices().find(v => v.lang.startsWith('pt-BR')) || speechSynthesis.getVoices().find(v => v.lang.startsWith('pt'));
    textos.forEach(t => {
      const u = new SpeechSynthesisUtterance(limparMarcas(t));
      u.lang = 'pt-BR';
      u.rate = 1.05;
      if (voz) u.voice = voz;
      speechSynthesis.speak(u);
    });
  };

  const conquistasNovas = () => {
    Estado.pegarNovasConq().forEach((c, i) => setTimeout(() => {
      toast(`${c[1]} Conquista: ${c[2]}!`);
      som('conquista');
      confete(40);
    }, i * 900));
  };

  return { raiz, embaralhar, toast, modal, fecharModal, confete, flutuar, som, falar, conquistasNovas };
})();

/* Navegação simples com pilha (botão voltar). */
const Nav = (() => {
  const pilha = [];
  const ABAS = [['hoje', '🏠', 'Hoje'], ['provas', '📝', 'Provas'], ['materias', '📚', 'Matérias'], ['revisao', '🔁', 'Revisão'], ['simulado', '⏱️', 'Simulado'], ['perfil', '👤', 'Perfil']];
  let atual = null;

  const desenharBarra = aba => {
    document.getElementById('nav').innerHTML = ABAS.map(([id, ic, t]) =>
      `<button class="${id === aba ? 'on' : ''}" data-aba="${id}"><span>${ic}</span>${t}</button>`).join('');
  };

  const ir = (tela, params = {}, empilhar = true) => {
    const transitoria = atual && ['quiz', 'flash', 'jogo', 'prova'].includes(atual.tela);
    if (tela !== 'jogo') Jogos.parar();
    if (empilhar && atual && !transitoria) pilha.push(atual);
    atual = { tela, params };
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const fn = Telas[tela];
    if (!fn) { console.error('Tela inexistente:', tela); return; }
    UI.raiz().innerHTML = fn(params);
    desenharBarra(Telas.abaDe(tela));
    window.scrollTo({ top: 0, behavior: 'instant' });
    Telas.depois?.(tela, params);
    UI.conquistasNovas();
  };
  const voltar = () => { const ant = pilha.pop(); ant ? ir(ant.tela, ant.params, false) : ir('hoje', {}, false); };
  const raizAba = aba => { pilha.length = 0; atual = null; ir(aba); };
  const recarregar = () => atual && ir(atual.tela, atual.params, false);

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-aba]');
    if (b && b.closest('#nav')) raizAba(b.dataset.aba);
  });

  return { ir, voltar, raizAba, recarregar };
})();
