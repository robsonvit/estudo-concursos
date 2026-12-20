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

  // Ordem de estudo: intercala matérias pelo peso, temas mais cobrados primeiro.
  const ordem = (() => {
    const filas = CURSO.disciplinas.map(d => ({ d, fila: [...d.temas].sort((a, b) => b.prio - a.prio) }));
    const out = [];
    let resta = true;
    while (resta) {
      resta = false;
      filas.forEach(f => {
        const vezes = Math.max(1, Math.round(f.d.peso / 25));
        for (let i = 0; i < vezes && f.fila.length; i++) { out.push(mapaT[f.fila.shift().id]); resta = true; }
      });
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
  const som = tipo => {
    if (!Estado.get().som) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const notas = { ok: [660, 880], no: [220, 160], fim: [523, 659, 784, 1046] }[tipo] || [440];
      notas.forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = tipo === 'no' ? 'sawtooth' : 'triangle';
        o.frequency.value = f;
        const t0 = ctx.currentTime + i * 0.09;
        g.gain.setValueAtTime(0.08, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.18);
        o.connect(g).connect(ctx.destination);
        o.start(t0); o.stop(t0 + 0.2);
      });
    } catch (e) { console.warn('Som indisponível', e); }
  };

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
      confete(40);
    }, i * 900));
  };

  return { raiz, embaralhar, toast, modal, fecharModal, confete, flutuar, som, falar, conquistasNovas };
})();

/* Navegação simples com pilha (botão voltar). */
const Nav = (() => {
  const pilha = [];
  const ABAS = [['hoje', '🏠', 'Hoje'], ['materias', '📚', 'Matérias'], ['revisao', '🔁', 'Revisão'], ['simulado', '⏱️', 'Simulado'], ['perfil', '👤', 'Perfil']];
  let atual = null;

  const desenharBarra = aba => {
    document.getElementById('nav').innerHTML = ABAS.map(([id, ic, t]) =>
      `<button class="${id === aba ? 'on' : ''}" data-aba="${id}"><span>${ic}</span>${t}</button>`).join('');
  };

  const ir = (tela, params = {}, empilhar = true) => {
    const transitoria = atual && ['quiz', 'flash', 'jogo'].includes(atual.tela);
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
