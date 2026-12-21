/* Extras: flashcards, modo 5 minutos e pomodoro anti-sono. */
const Extras = (() => {
  const { fmt, esc } = Visual;
  const FOCO_MIN = 25, PAUSA_MIN = 5;
  const ACORDA = ['Levante e beba um copo de água 💧', 'Faça 10 polichinelos 🤸', 'Lave o rosto com água fria 🚿', 'Olhe para longe por 20 segundos 👀', 'Alongue pescoço e ombros 🙆', 'Respire fundo 5 vezes 🌬️'];
  let F = null;

  /* ---------- FLASHCARDS ---------- */
  const flash = (lista, titulo) => {
    if (!lista.length) { UI.toast('Nenhum flashcard aqui.'); return; }
    F = { titulo, lista: UI.embaralhar(lista), i: 0, virado: false, ok: 0 };
    Nav.ir('flash');
  };
  const desenhar = () => { UI.raiz().innerHTML = htmlFlash(); };
  const virar = () => { UI.som('virar'); F.virado = !F.virado; document.querySelector('.flip')?.classList.toggle('vira', F.virado); document.getElementById('fbtn').style.visibility = F.virado ? 'visible' : 'hidden'; };
  const marcar = lembrou => {
    Estado.flash(F.lista[F.i].id, lembrou);
    UI.som(lembrou ? 'ok' : 'no');
    F.ok += lembrou ? 1 : 0;
    F.i += 1;
    F.virado = false;
    if (F.i >= F.lista.length) { UI.som('fim'); if (F.ok === F.lista.length) UI.confete(); }
    desenhar();
    UI.conquistasNovas();
  };
  const htmlFlash = () => {
    if (!F) return '<p class="mut">Nada em andamento.</p>';
    const topo = `<div class="top"><button class="back" onclick="Nav.voltar()">✕</button><h1>⚡ ${esc(F.titulo)}</h1><div class="lvl">${Math.min(F.i + 1, F.lista.length)}/${F.lista.length}</div></div>`;
    if (F.i >= F.lista.length) {
      return `${topo}<div class="card hero" style="text-align:center"><div class="count">${F.ok}/${F.lista.length}</div><p>lembrados. Os esquecidos voltam amanhã na revisão.</p><button class="btn ac" style="margin-top:12px" onclick="Nav.voltar()">Continuar</button></div>`;
    }
    const c = F.lista[F.i];
    return `${topo}<div class="bar" style="margin-bottom:14px"><i style="width:${Math.round((F.i / F.lista.length) * 100)}%"></i></div>
      <div class="flip" onclick="Extras.virar()"><div class="in"><div class="f">${fmt(c.f)}</div><div class="v">${fmt(c.v)}</div></div></div>
      <p class="small mut" style="text-align:center;margin:10px 0">${c.tema.ic} ${esc(c.tema.t)} · toque para virar</p>
      <div id="fbtn" class="grid g2" style="visibility:hidden"><button class="btn gh" onclick="Extras.marcar(false)">😵 Esqueci</button><button class="btn" onclick="Extras.marcar(true)">😎 Lembrei</button></div>`;
  };

  /* ---------- MODO 5 MINUTOS ---------- */
  const cincoMin = () => {
    const vistos = CAT.questoes.filter(q => Estado.get().temas[q.tema.id]?.visto);
    const base = vistos.length >= 5 ? vistos : CAT.questoes;
    Quiz.iniciar({ titulo: '⚡ 5 minutos', questoes: UI.embaralhar(base).slice(0, 5) });
  };

  /* ---------- POMODORO ---------- */
  let P = null;
  const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const botao = () => {
    let b = document.getElementById('pomo');
    if (!P) { b?.remove(); return; }
    if (!b) { b = document.createElement('button'); b.id = 'pomo'; b.className = 'pomo'; b.onclick = menu; document.body.appendChild(b); }
    const s = Math.max(0, Math.round((P.fim - Date.now()) / 1000));
    b.textContent = `${P.fase === 'foco' ? '🍅' : '☕'} ${mmss(s)}`;
    if (s === 0) trocarFase();
  };
  const comecar = fase => {
    clearInterval(P?.id);
    P = { fase, fim: Date.now() + (fase === 'foco' ? FOCO_MIN : PAUSA_MIN) * 60000, id: setInterval(botao, 1000) };
    botao();
  };
  const pomodoro = () => {
    if (P) { menu(); return; }
    comecar('foco');
    UI.toast(`🍅 ${FOCO_MIN} min de foco. Celular longe das redes!`);
  };
  const parar = () => { clearInterval(P?.id); P = null; botao(); UI.fecharModal(); };
  const menu = () => UI.modal(`<h3>${P.fase === 'foco' ? '🍅 Foco' : '☕ Pausa'} em andamento</h3><div class="grid g2" style="margin-top:12px"><button class="btn gh" onclick="UI.fecharModal()">Continuar</button><button class="btn ac" onclick="Extras.parar()">Parar</button></div>`);
  const trocarFase = () => {
    UI.som('fim');
    if (P.fase === 'foco') {
      comecar('pausa');
      desafio();
    } else {
      parar();
      UI.modal(`<h3>☕ Pausa acabou!</h3><p class="mut">Pronto para mais ${FOCO_MIN} minutos?</p><button class="btn ac full" style="margin-top:12px" onclick="UI.fecharModal();Extras.pomodoro()">Mais um pomodoro 🍅</button>`);
    }
  };
  const desafio = () => {
    const c = CAT.flashes[Math.floor(Math.random() * CAT.flashes.length)];
    const acao = ACORDA[Math.floor(Math.random() * ACORDA.length)];
    Estado.ganharXP(15);
    UI.confete(40);
    UI.modal(`<h3>⏰ Pausa de ${PAUSA_MIN} min! Mini-desafio anti-sono</h3>
      <p style="margin:10px 0"><b>1.</b> ${acao}</p>
      <p><b>2.</b> Responda de cabeça: <b>${fmt(c.f)}</b></p>
      <div id="resp" class="exp" style="display:none">${fmt(c.v)}</div>
      <div class="grid g2" style="margin-top:12px"><button class="btn gh" onclick="document.getElementById('resp').style.display='block'">Ver resposta</button><button class="btn" onclick="UI.fecharModal()">Feito! +15 XP</button></div>`);
  };

  return { flash, virar, marcar, htmlFlash, cincoMin, pomodoro, parar };
})();
