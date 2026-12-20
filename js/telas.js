/* Telas principais. Cada função devolve o HTML da tela. */
const Telas = (() => {
  const { fmt, esc, DENTE } = Visual;
  const S = () => Estado.get();
  const estrelas = n => '★'.repeat(n) + '☆'.repeat(3 - n);
  const NOMES_NIVEL = { 1: 'Fácil', 2: 'Médio', 3: 'Difícil' };

  const topo = (titulo, voltar = true) => {
    const nv = Estado.nivel();
    return `<div class="top">${voltar ? '<button class="back" onclick="Nav.voltar()" aria-label="Voltar">←</button>' : ''}<h1>${titulo}</h1><div class="lvl">⚡ Nv ${nv.n} · ${S().xp} XP</div></div>`;
  };

  const diasAteProva = () => {
    if (!S().dataProva) return null;
    return Math.ceil((new Date(S().dataProva + 'T08:00') - new Date()) / 864e5);
  };

  const saudacao = () => { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; };

  const temaDoDia = () => CAT.ordem.find(t => !S().temas[t.id]?.conc) || null;
  const pendentes = () => ({ q: Estado.vencidos(S().qs).filter(CAT.q).length, f: Estado.vencidos(S().fc).filter(CAT.fc).length });

  const progressoDisc = d => {
    const conc = d.temas.filter(t => S().temas[t.id]?.conc).length;
    return { conc, total: d.temas.length, pct: Math.round((conc / d.temas.length) * 100) };
  };

  const taxaDisc = d => {
    const regs = CAT.qsDaDisc(d.id).map(q => S().qs[q.id]).filter(Boolean);
    const ok = regs.reduce((a, r) => a + r.ok, 0), tot = regs.reduce((a, r) => a + r.ok + r.err, 0);
    return tot ? ok / tot : null;
  };

  const itemTema = (t, i = 0) => {
    const st = S().temas[t.id] || {};
    return `<button class="item" style="animation-delay:${i * 0.04}s" onclick="Nav.ir('tema',{id:'${t.id}'})">
      <div class="ic" style="background:${t.disc.cor}22">${t.ic}</div>
      <div class="sp"><h3>${esc(t.t)}</h3><div class="small mut">${t.disc.nome} · <span class="stars">${estrelas(t.prio)}</span></div></div>
      ${st.conc ? `<span class="done">✅ ${st.melhor || 0}%</span>` : st.visto ? '<span class="pill">👀 visto</span>' : '<span class="pill">novo</span>'}</button>`;
  };

  /* ---------- HOJE ---------- */
  const hoje = () => {
    const nv = Estado.nivel(), d = Estado.dia(), dias = diasAteProva(), t = temaDoDia(), p = pendentes();
    const meta = Math.min(100, Math.round((d.xp / Estado.META_DIA) * 100));
    const contagem = dias == null
      ? `<div class="small">Edital ainda não saiu</div><button class="btn gh" style="margin-top:8px;color:#fff;background:rgba(255,255,255,.15)" onclick="Nav.raizAba('perfil')">📅 Definir data da prova</button>`
      : `<div class="count">${Math.max(0, dias)}</div><div class="small">dias para a prova</div>`;
    return `${topo(`${saudacao()}, Doutor! 🦷`, false)}
    <div class="stack">
      <div class="card hero">${DENTE}
        <div class="row" style="align-items:flex-start">
          <div class="sp">${contagem}<div class="small" style="margin-top:10px">${esc(CURSO.cargo)} · ${esc(CURSO.orgao)}</div><div class="small">Banca: <b>${esc(CURSO.banca)}</b></div></div>
          <div class="ring" style="--p:${meta}"><i>${d.xp}/${Estado.META_DIA}</i></div>
        </div>
        <div class="row small" style="margin-top:14px"><b>Nv ${nv.n} · ${nv.titulo}</b><span class="sp"></span>🔥 ${Estado.sequencia()} dias seguidos</div>
        <div class="bar" style="margin-top:6px"><i style="width:${nv.pct}%"></i></div>
        <div class="small" style="margin-top:4px;opacity:.85">Faltam ${nv.falta} XP para o próximo nível</div>
      </div>
      ${t ? `<div class="card"><div class="pill">🎯 TEMA DE HOJE</div>
        <div class="row" style="margin:12px 0"><div class="ic" style="font-size:40px">${t.ic}</div><div class="sp"><h2>${esc(t.t)}</h2><div class="mut small">${t.disc.nome} · <span class="stars">${estrelas(t.prio)}</span></div></div></div>
        <button class="btn ac full" onclick="Nav.ir('tema',{id:'${t.id}'})">Começar agora 🚀</button></div>`
        : '<div class="card"><h2>🏆 Você concluiu todos os temas!</h2><p class="mut">Agora foque em revisão e simulados.</p></div>'}
      <div class="grid g2">
        <button class="item" onclick="Nav.raizAba('revisao')"><div class="ic">🔁</div><div class="sp"><h3>Revisão de hoje</h3><div class="small mut">${p.q} questões · ${p.f} flashcards</div></div>${p.q + p.f ? `<span class="pill" style="background:var(--ac);color:#fff">${p.q + p.f}</span>` : '<span class="done">✓</span>'}</button>
        <button class="item" onclick="Extras.cincoMin()"><div class="ic">⚡</div><div class="sp"><h3>Modo 5 minutos</h3><div class="small mut">5 questões rápidas, para a fila ou o ônibus</div></div></button>
        <button class="item" onclick="Extras.pomodoro()"><div class="ic">🍅</div><div class="sp"><h3>Pomodoro anti-sono</h3><div class="small mut">25 min de foco + mini-desafio</div></div></button>
        <button class="item" onclick="Nav.ir('erros')"><div class="ic">📕</div><div class="sp"><h3>Caderno de erros</h3><div class="small mut">Tudo que você errou, num lugar só</div></div></button>
      </div>
      <div class="card"><h3>⏱️ Sua rotina de hoje (${CURSO.rotina.reduce((a, r) => a + r.min, 0)} min)</h3>
        <div class="rotina" style="margin-top:12px">${CURSO.rotina.map(r => `<div class="rot"><span>${r.ic}</span>${r.t}<div class="mut">${r.min} min</div></div>`).join('')}</div>
        <p class="small mut" style="margin-top:10px">Sábado: simulado. Domingo: caderno de erros.</p></div>
    </div>`;
  };

  /* ---------- MATÉRIAS ---------- */
  const materias = () => {
    const termo = CURSO.disciplinas.map(d => {
      const tx = taxaDisc(d);
      return { d, tx, score: d.peso * (1 - (tx ?? 0.5)) };
    }).sort((a, b) => b.score - a.score);
    const maxScore = Math.max(...termo.map(x => x.score), 1);
    return `${topo('Matérias', false)}
    <div class="stack">
      ${CURSO.disciplinas.map((d, i) => {
        const p = progressoDisc(d);
        return `<button class="item" style="animation-delay:${i * 0.06}s" onclick="Nav.ir('disciplina',{id:'${d.id}'})">
          <div class="ic" style="background:${d.cor}33">${d.ic}</div>
          <div class="sp"><h3>${d.nome}</h3><div class="small mut">${p.conc}/${p.total} temas · peso ~${d.peso}%</div><div class="bar" style="margin-top:6px"><i style="width:${p.pct}%;background:${d.cor}"></i></div></div><span>›</span></button>`;
      }).join('')}
      <div class="card"><h3>🌡️ Termômetro de prioridade</h3><p class="small mut">Junta o peso da matéria com a sua taxa de erro. Barra maior = estude mais.</p>
        ${termo.map(x => `<div style="margin-top:12px"><div class="row small"><b>${x.d.ic} ${x.d.nome}</b><span class="sp"></span>${x.tx == null ? 'sem dados' : Math.round(x.tx * 100) + '% de acerto'}</div>
          <div class="bar" style="margin-top:4px"><i style="width:${Math.round((x.score / maxScore) * 100)}%"></i></div></div>`).join('')}
      </div>
    </div>`;
  };

  const disciplina = ({ id }) => {
    const d = CAT.disc(id);
    const temas = CAT.temas.filter(t => t.disc.id === id).sort((a, b) => b.prio - a.prio);
    return `${topo(`${d.ic} ${d.nome}`)}
    <div class="stack">
      <button class="item" onclick="Quiz.chefao('${id}')" style="border-color:var(--no)"><div class="ic">👹</div><div class="sp"><h3>Chefão da matéria</h3><div class="small mut">Só questões difíceis. Gabarite para vencer.</div></div></button>
      ${temas.map(itemTema).join('')}
    </div>`;
  };

  /* ---------- TEMA ---------- */
  const ABAS_TEMA = [['resumo', '🧠 Resumo'], ['macetes', '💡 Macetes'], ['flash', '⚡ Flashcards'], ['questoes', '✍️ Questões']];
  const tema = ({ id, aba = 'resumo' }) => {
    const t = CAT.tema(id);
    Estado.marcarVisto(id);
    const qs = CAT.qsDoTema(id);
    const corpo = {
      resumo: () => `<div class="row" style="margin-bottom:12px"><span class="pill">${t.disc.ic} ${t.disc.nome}</span><span class="stars">${estrelas(t.prio)}</span><span class="sp"></span>
          <button class="btn gh" onclick="Telas.ouvir('${id}')">🔊 Ouvir</button></div>
        <div class="res">${t.resumo.map((r, i) => `<p style="animation-delay:${i * 0.05}s">${fmt(r)}</p>`).join('')}</div>
        ${Visual.render(t.visual)}
        <button class="btn full" onclick="Nav.ir('tema',{id:'${id}',aba:'macetes'},false)">Ver macetes →</button>`,
      macetes: () => `<h3 style="margin-bottom:10px">💡 Macetes para gravar</h3>${t.macetes.map(m => `<div class="tip mac"><span>💡</span><div>${fmt(m)}</div></div>`).join('')}
        <h3 style="margin:18px 0 10px">🚨 Pegadinhas da banca</h3>${t.pegas.map(m => `<div class="tip pega"><span>🚨</span><div>${fmt(m)}</div></div>`).join('')}
        <button class="btn full" style="margin-top:16px" onclick="Nav.ir('tema',{id:'${id}',aba:'flash'},false)">Treinar flashcards →</button>`,
      flash: () => `<p class="mut" style="margin-bottom:12px">Toque no cartão para virar. Seja honesto: o jogo traz de volta o que você esqueceu.</p>
        <button class="btn full" onclick="Extras.flash(CAT.flashes.filter(f=>f.tema.id==='${id}'),'${esc(t.t)}')">Começar ${t.flash.length} flashcards ⚡</button>
        <button class="btn gh full" style="margin-top:10px" onclick="Nav.ir('tema',{id:'${id}',aba:'questoes'},false)">Ir para questões →</button>`,
      questoes: () => `<p class="mut" style="margin-bottom:12px">Faça "Todas" com 60% ou mais para concluir o tema (+50 XP).</p>
        <div class="grid g3">${[1, 2, 3].map(n => `<button class="btn gh" onclick="Quiz.doTema('${id}',${n})"><span class="lvlb l${n}">${NOMES_NIVEL[n]}</span> ${qs.filter(q => q.n === n).length} questões</button>`).join('')}</div>
        <button class="btn ac full" style="margin-top:12px" onclick="Quiz.doTema('${id}',0)">🎯 Todas (${qs.length}) — concluir tema</button>
        ${S().temas[id]?.conc ? `<p class="done" style="margin-top:12px">✅ Tema concluído · melhor nota ${S().temas[id].melhor}%</p>` : ''}`
    };
    return `${topo(`${t.ic} ${esc(t.t)}`)}
      <div class="tabs">${ABAS_TEMA.map(([k, r]) => `<button class="${k === aba ? 'on' : ''}" onclick="Nav.ir('tema',{id:'${id}',aba:'${k}'},false)">${r}</button>`).join('')}</div>
      <div class="card">${corpo[aba]()}</div>`;
  };

  const ouvir = id => { const t = CAT.tema(id); UI.falar([t.t, ...t.resumo]); };

  /* ---------- REVISÃO ---------- */
  const revisao = () => {
    const p = pendentes();
    const erros = CAT.questoes.filter(q => (S().qs[q.id]?.err || 0) > 0 && (S().qs[q.id]?.caixa ?? 0) < 2).length;
    return `${topo('Revisão espaçada', false)}
    <div class="stack">
      <div class="card"><p class="mut">O jogo traz de volta cada questão e flashcard em <b>1, 3, 7, 15 e 30 dias</b>. Errou? Volta para o começo. É assim que a memória fixa.</p></div>
      <button class="item" onclick="Quiz.revisao()" ${p.q ? '' : 'disabled style="opacity:.5"'}><div class="ic">✍️</div><div class="sp"><h3>Questões para revisar</h3><div class="small mut">${p.q} vencem hoje</div></div></button>
      <button class="item" onclick="Extras.flash(Estado.vencidos(Estado.get().fc).map(CAT.fc).filter(Boolean),'Revisão')" ${p.f ? '' : 'disabled style="opacity:.5"'}><div class="ic">⚡</div><div class="sp"><h3>Flashcards para revisar</h3><div class="small mut">${p.f} vencem hoje</div></div></button>
      <button class="item" onclick="Nav.ir('erros')"><div class="ic">📕</div><div class="sp"><h3>Caderno de erros</h3><div class="small mut">${erros} questões ainda não dominadas</div></div></button>
      <button class="item" onclick="Extras.cincoMin()"><div class="ic">⚡</div><div class="sp"><h3>Modo 5 minutos</h3><div class="small mut">5 questões aleatórias</div></div></button>
    </div>`;
  };

  const erros = () => {
    const lista = CAT.questoes.filter(q => (S().qs[q.id]?.err || 0) > 0 && (S().qs[q.id]?.caixa ?? 0) < 2);
    return `${topo('📕 Caderno de erros')}
    <div class="stack">
      ${lista.length ? `<button class="btn ac full" onclick="Quiz.iniciar({titulo:'Caderno de erros',questoes:UI.embaralhar(CAT.questoes.filter(q=>(Estado.get().qs[q.id]?.err||0)>0&&(Estado.get().qs[q.id]?.caixa??0)<2)),revisao:true})">Treinar meus ${lista.length} erros 💪</button>` : '<div class="card"><h3>Nenhum erro pendente 🎉</h3><p class="mut">Questão errada aparece aqui até você acertá-la duas vezes na revisão.</p></div>'}
      ${lista.map(q => `<div class="card"><div class="small mut">${q.disc.ic} ${q.tema.t} · <span class="lvlb l${q.n}">${NOMES_NIVEL[q.n]}</span> · errou ${S().qs[q.id].err}x</div><p style="margin:8px 0">${fmt(q.enun)}</p><div class="exp">✅ ${fmt(q.alts[q.c])}<div class="small mut">${fmt(q.exp)}</div></div></div>`).join('')}
    </div>`;
  };

  /* ---------- SIMULADO ---------- */
  const simulado = () => {
    const cfg = CURSO.simulado, total = Object.values(cfg.questoes).reduce((a, b) => a + b, 0);
    const hist = S().sims.slice(-8);
    return `${topo('Simulado', false)}
    <div class="stack">
      <div class="card hero"><h2>⏱️ Simulado no estilo da prova</h2><p style="margin:8px 0">${total} questões · ${cfg.minutos} min · gabarito só no final</p>
        <div class="small">${CURSO.disciplinas.map(d => `${d.ic} ${d.nome}: ${cfg.questoes[d.id] || 0}`).join(' · ')}</div>
        <button class="btn ac full" style="margin-top:14px" onclick="Quiz.simulado()">Começar simulado</button></div>
      <div class="card"><h3>📈 Suas notas</h3>${hist.length ? `<div class="row" style="align-items:flex-end;height:130px;gap:8px;margin-top:12px">${hist.map(s => `<div style="flex:1;text-align:center"><div class="small"><b>${s.pct}%</b></div><div style="height:${Math.max(6, s.pct)}px;border-radius:8px 8px 0 0;background:${s.pct >= 70 ? 'var(--ok)' : 'var(--ac)'}"></div><div class="small mut">${s.data.slice(5).split('-').reverse().join('/')}</div></div>`).join('')}</div>` : '<p class="mut">Nenhum simulado ainda. Meta: 70% ou mais.</p>'}</div>
    </div>`;
  };

  /* ---------- PERFIL ---------- */
  const perfil = () => {
    const nv = Estado.nivel(), st = S();
    const tot = Object.values(st.dias).reduce((a, x) => ({ q: a.q + x.q, ok: a.ok + x.ok }), { q: 0, ok: 0 });
    return `${topo('Perfil', false)}
    <div class="stack">
      <div class="card hero">${DENTE}<h2>Nv ${nv.n} · ${nv.titulo}</h2><p>${st.xp} XP · 🔥 ${Estado.sequencia()} dias · ${tot.q} questões · ${tot.q ? Math.round((tot.ok / tot.q) * 100) : 0}% de acerto</p><div class="bar" style="margin-top:10px"><i style="width:${nv.pct}%"></i></div></div>
      <div class="card"><h3>🏅 Conquistas (${st.conq.length}/${Estado.CONQUISTAS.length})</h3><div class="badges" style="margin-top:12px">${Estado.CONQUISTAS.map(([id, ic, n, d]) => `<div class="badge ${st.conq.includes(id) ? '' : 'off'}" title="${d}"><span>${ic}</span>${n}<div class="mut">${d}</div></div>`).join('')}</div></div>
      <div class="card"><h3>☁️ Sincronização</h3><p class="small" id="syncinfo" style="margin:8px 0">${Sync.texto()}</p>
        ${Sync.ligado() ? '<button class="btn gh" onclick="Sync.sincronizar()">🔄 Sincronizar agora</button>' : ''}</div>
      ${Conteudo.lista.length > 1 ? `<div class="card"><h3>🎯 Concurso</h3><div class="stack" style="margin-top:10px">${Conteudo.lista.map(c => `<button class="item" onclick="Conteudo.trocar('${esc(c.id)}')"><div class="sp"><h3>${esc(c.cargo)}</h3><div class="small mut">${esc(c.orgao)} · ${esc(c.banca)}</div></div>${c.id === CURSO.id ? '<span class="done">✓ atual</span>' : '›'}</button>`).join('')}</div></div>` : ''}
      <div class="card"><h3>📲 Instalar o app</h3><p class="small mut">Android e PC: botão abaixo (ou menu do navegador → "Instalar app"). iPhone: abra no Safari → Compartilhar → "Adicionar à Tela de Início".</p>
        <button class="btn gh" style="margin-top:10px" onclick="App.instalar()">⬇️ Instalar</button></div>
      <div class="card"><h3>📅 Data da prova</h3><p class="small mut">Edital: ${esc(CURSO.edital)}. Coloque a data quando sair.</p><input type="date" id="dprova" value="${st.dataProva || ''}" onchange="Estado.set({dataProva:this.value||null,dataProvaT:Date.now()});UI.toast('Data salva')"></div>
      <div class="card"><h3>⚙️ Preferências</h3><div class="grid g2" style="margin-top:10px">
        <button class="btn gh" onclick="Telas.alternarTema()">${st.tema === 'light' ? '🌙 Modo escuro' : '☀️ Modo claro'}</button>
        <button class="btn gh" onclick="Estado.set({som:!Estado.get().som});Nav.recarregar()">${st.som ? '🔊 Som ligado' : '🔇 Som desligado'}</button></div></div>
      <div class="card"><h3>📲 Levar progresso para outro aparelho</h3><p class="small mut">Copie o código aqui e cole no outro aparelho (celular ↔ PC).</p>
        <div class="grid g2" style="margin-top:10px"><button class="btn gh" onclick="Telas.copiarCodigo()">📋 Copiar meu código</button><button class="btn gh" onclick="Telas.colarCodigo()">📥 Colar código</button></div></div>
      <div class="card"><h3>ℹ️ Sobre</h3><p class="small mut">${esc(CURSO.cargo)} · ${esc(CURSO.orgao)} · Banca ${esc(CURSO.banca)}. Versão do app ${esc(CONFIG.versao)}.</p>
        <button class="btn gh" style="margin-top:10px" onclick="Telas.zerar()">🗑️ Zerar progresso</button></div>
    </div>`;
  };

  const aplicarTema = () => { document.documentElement.dataset.theme = S().tema === 'light' ? 'light' : 'dark'; };
  const alternarTema = () => { Estado.set({ tema: S().tema === 'light' ? 'dark' : 'light' }); aplicarTema(); Nav.recarregar(); };

  const copiarCodigo = () => {
    const cod = Estado.exportar();
    UI.modal(`<h3>📋 Seu código de progresso</h3><textarea readonly onclick="this.select()">${cod}</textarea><button class="btn full" style="margin-top:10px" onclick="navigator.clipboard.writeText(document.querySelector('#modal textarea').value).then(()=>UI.toast('Copiado!'),()=>UI.toast('Selecione e copie manualmente'))">Copiar</button>`);
  };
  const colarCodigo = () => {
    UI.modal(`<h3>📥 Colar código</h3><p class="small mut">Isso substitui o progresso deste aparelho.</p><textarea id="codin" placeholder="Cole aqui"></textarea><button class="btn full" style="margin-top:10px" onclick="Telas.importar()">Importar</button>`);
  };
  const importar = () => {
    try { Estado.importar(document.getElementById('codin').value); UI.fecharModal(); aplicarTema(); UI.toast('Progresso importado ✅'); Nav.raizAba('hoje'); }
    catch (e) { console.error(e); UI.toast('Código inválido. Copie de novo no outro aparelho.'); }
  };
  const zerar = () => {
    UI.modal(`<h3>Zerar todo o progresso?</h3><p class="mut">Apaga o progresso deste aparelho. Com a sincronização ligada, o que está na planilha volta na próxima sincronização. Para apagar de vez, apague a linha na aba Progresso da planilha.</p><div class="grid g2" style="margin-top:12px"><button class="btn gh" onclick="UI.fecharModal()">Cancelar</button><button class="btn ac" onclick="Estado.zerar();UI.fecharModal();Nav.raizAba('hoje')">Zerar</button></div>`);
  };

  const ABA = { hoje: 'hoje', materias: 'materias', disciplina: 'materias', tema: 'materias', revisao: 'revisao', erros: 'revisao', simulado: 'simulado', perfil: 'perfil', quiz: null, flash: null };
  const abaDe = tela => ABA[tela] ?? null;

  return { hoje, materias, disciplina, tema, revisao, erros, simulado, perfil, quiz: () => Quiz.html(), flash: () => Extras.htmlFlash(), abaDe, ouvir, aplicarTema, alternarTema, copiarCodigo, colarCodigo, importar, zerar, temaDoDia };
})();
