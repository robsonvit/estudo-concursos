/* Progresso salvo no aparelho: XP, níveis, conquistas, revisão espaçada. */
const Estado = (() => {
  const CHAVE = 'estudo-' + CURSO.id;
  const INTERVALOS = [1, 3, 7, 15, 30]; // dias da revisão espaçada (caixas de Leitner)
  const XP_NIVEL = { 1: 10, 2: 20, 3: 30 };
  const META_DIA = 150;
  const NIVEIS = [0, 100, 250, 500, 900, 1400, 2000, 2800, 3800, 5000, 6500, 8500, 11000];
  const TITULOS = ['Calouro', 'Estagiário', 'Plantonista', 'Residente', 'Clínico', 'Especialista', 'Mestre', 'Doutor', 'Professor', 'Terror da Banca', 'Lenda', 'Gabaritador', 'Aprovado!'];

  const CONQUISTAS = [
    ['primeira', '🌱', 'Primeiro passo', 'Responder a 1ª questão'],
    ['combo5', '🔥', 'Em chamas', '5 acertos seguidos'],
    ['combo10', '☄️', 'Imparável', '10 acertos seguidos'],
    ['tema1', '📗', 'Primeiro tema', 'Concluir 1 tema'],
    ['tema10', '📚', 'Biblioteca', 'Concluir 10 temas'],
    ['todos', '🏆', 'Edital zerado', 'Concluir todos os temas'],
    ['dias3', '📅', '3 dias seguidos', 'Estudar 3 dias seguidos'],
    ['dias7', '🗓️', 'Semana de ferro', '7 dias seguidos'],
    ['dias30', '💎', 'Disciplina de aço', '30 dias seguidos'],
    ['chefao', '👹', 'Derrotou o chefão', '100% num chefão'],
    ['simulado', '⏱️', 'Primeiro simulado', 'Terminar um simulado'],
    ['sim70', '🎯', 'Nota de aprovado', '70% ou mais no simulado'],
    ['rev50', '🔁', 'Revisor', '50 revisões feitas'],
    ['q100', '💯', 'Cem questões', 'Responder 100 questões'],
    ['meta', '⭐', 'Meta batida', 'Bater a meta de XP do dia'],
    ['prova1', '📝', 'Primeira prova ✔', 'Fazer e corrigir 1 prova inteira'],
    ['corrente7', '⛓️', 'Corrente de ferro', '7 dias seguidos batendo a meta de provas'],
    ['volta1', '🥇', 'Todas as provas', 'Fazer todas as provas 1 vez'],
    ['volta3', '👑', 'Três voltas', 'Fazer todas as provas 3 vezes'],
    ['real1', '📜', 'Prova de verdade', 'Terminar 1 prova real']
  ];

  const hoje = (d = new Date()) => {
    const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return z.toISOString().slice(0, 10);
  };
  const somaDias = (iso, n) => hoje(new Date(new Date(iso + 'T12:00').getTime() + n * 864e5));

  /* Método das provas: volta atual, meta por dia, trava dos jogos, notas das provas e das provas reais. */
  const novoMt = () => ({ volta: 1, meta: 25, metaT: 0, trava: true, provas: {}, reais: {}, jogos: { d: '', n: 0 } });
  const novo = () => ({ mt: novoMt(), xp: 0, inicio: hoje(), dias: {}, temas: {}, qs: {}, fc: {}, conq: [], sims: [], revisoes: 0, combo: 0, melhorCombo: 0, dataProva: CURSO.dataProva, tema: 'light', som: true, visual2: true });

  let S = (() => {
    try {
      const lido = Compacto.abrir(JSON.parse(localStorage.getItem(CHAVE) || '{}'));
      const salvo = { ...novo(), ...lido, mt: { ...novoMt(), ...lido.mt } };
      // Visual novo (colorido): passa para o tema claro uma única vez.
      return salvo.visual2 ? salvo : { ...salvo, tema: 'light', visual2: true };
    } catch (e) { console.error('Progresso corrompido, começando do zero.', e); return novo(); }
  })();

  let ouvinte = null;
  const aoSalvar = fn => { ouvinte = fn; };
  const salvar = (avisar = true) => {
    try { localStorage.setItem(CHAVE, JSON.stringify(S)); }
    catch (e) { console.error('Não foi possível salvar o progresso.', e); }
    if (avisar && ouvinte) ouvinte();
  };

  /* Junta o progresso de outro aparelho com o deste, sem perder nada. */
  const maisNovo = (a, b) => (!a ? b : !b ? a : ((b.t || 0) > (a.t || 0) ? b : a));
  const juntarMapa = (a = {}, b = {}, fn) => Object.keys({ ...a, ...b }).reduce((o, k) => ({ ...o, [k]: fn(a[k], b[k]) }), {});
  const juntarDia = (a, b) => (!a ? b : !b ? a : { xp: Math.max(a.xp, b.xp), q: Math.max(a.q, b.q), ok: Math.max(a.ok, b.ok), p: Math.max(a.p || 0, b.p || 0), b: a.b || b.b ? 1 : 0 });
  const juntarTema = (a, b) => (!a ? b : !b ? a : { visto: !!(a.visto || b.visto), conc: !!(a.conc || b.conc), melhor: Math.max(a.melhor || 0, b.melhor || 0), est: Math.max(a.est || 0, b.est || 0) });
  const juntarMt = (x, y) => {
    const a = { ...novoMt(), ...x }, b = { ...novoMt(), ...y };
    const cfg = b.metaT > a.metaT ? b : a;
    const jogos = a.jogos.d === b.jogos.d ? { d: a.jogos.d, n: Math.max(a.jogos.n, b.jogos.n) } : (b.jogos.d > a.jogos.d ? b.jogos : a.jogos);
    return { volta: Math.max(a.volta, b.volta), meta: cfg.meta, metaT: cfg.metaT, trava: cfg.trava, provas: { ...b.provas, ...a.provas }, reais: juntarMapa(a.reais, b.reais, maisNovo), jogos };
  };
  /* Junta dois progressos (puro: não muda nenhum dos dois). Também usado para os outros concursos. */
  const juntar = (local, remoto) => {
    const A = Compacto.abrir(local), r = Compacto.abrir(remoto);
    const sims = [...(A.sims || []), ...(r.sims || [])];
    const unicos = sims.filter((s, i) => sims.findIndex(x => x.data === s.data && x.pct === s.pct) === i).sort((a, b) => a.data.localeCompare(b.data));
    return {
      ...A,
      mt: juntarMt(A.mt, r.mt),
      xp: Math.max(A.xp || 0, r.xp || 0),
      inicio: [A.inicio, r.inicio].filter(Boolean).sort()[0],
      dias: juntarMapa(A.dias, r.dias, juntarDia),
      temas: juntarMapa(A.temas, r.temas, juntarTema),
      qs: juntarMapa(A.qs, r.qs, maisNovo),
      fc: juntarMapa(A.fc, r.fc, maisNovo),
      conq: [...new Set([...(A.conq || []), ...(r.conq || [])])],
      sims: unicos,
      revisoes: Math.max(A.revisoes || 0, r.revisoes || 0),
      melhorCombo: Math.max(A.melhorCombo || 0, r.melhorCombo || 0),
      recRel: Math.max(A.recRel || 0, r.recRel || 0),
      dataProva: (r.dataProvaT || 0) > (A.dataProvaT || 0) ? r.dataProva : A.dataProva,
      dataProvaT: Math.max(A.dataProvaT || 0, r.dataProvaT || 0)
    };
  };
  const mesclar = r => {
    if (!r || typeof r !== 'object') return;
    S = juntar(S, r);
    salvar(false);
  };
  /* O que vai para a planilha (preferências do aparelho ficam fora). */
  const paraNuvem = () => { const { tema, som, combo, visual2, ...resto } = S; return Compacto.fechar(resto); };
  const set = patch => { S = { ...S, ...patch }; salvar(); return S; };
  const get = () => S;

  const nivel = () => {
    const i = NIVEIS.filter(x => S.xp >= x).length - 1;
    const prox = NIVEIS[i + 1] ?? NIVEIS[i];
    const pct = prox === NIVEIS[i] ? 100 : Math.round(((S.xp - NIVEIS[i]) / (prox - NIVEIS[i])) * 100);
    return { n: i + 1, titulo: TITULOS[i], pct, falta: Math.max(0, prox - S.xp) };
  };

  const dia = (d = hoje()) => S.dias[d] || { xp: 0, q: 0, ok: 0 };

  const sequencia = () => {
    let n = 0;
    let d = dia().q > 0 ? hoje() : somaDias(hoje(), -1);
    while (S.dias[d] && S.dias[d].q > 0) { n++; d = somaDias(d, -1); }
    return n;
  };

  const novasConq = [];
  const conquistar = id => {
    if (S.conq.includes(id)) return;
    set({ conq: [...S.conq, id] });
    novasConq.push(CONQUISTAS.find(c => c[0] === id));
  };
  const pegarNovasConq = () => novasConq.splice(0);

  const ganharXP = n => {
    const d = dia();
    const antes = d.xp;
    set({ xp: S.xp + n, dias: { ...S.dias, [hoje()]: { ...d, xp: d.xp + n } } });
    if (antes < META_DIA && antes + n >= META_DIA) conquistar('meta');
  };

  const agendar = (reg, acertou) => {
    const caixa = acertou ? Math.min((reg.caixa ?? -1) + 1, INTERVALOS.length - 1) : 0;
    return { ...reg, caixa, prox: somaDias(hoje(), INTERVALOS[caixa]), t: Date.now() };
  };

  const responder = (qid, nivelQ, acertou, revisao = false) => {
    // Questão de outro concurso (matéria em comum): o registro fica no progresso dele.
    const fora = Comum.ehFora(qid);
    const reg = (fora ? Comum.reg('qs', qid) : S.qs[qid]) || { ok: 0, err: 0 };
    const novoReg = agendar({ ...reg, ok: reg.ok + (acertou ? 1 : 0), err: reg.err + (acertou ? 0 : 1) }, acertou);
    const d = dia();
    const combo = acertou ? S.combo + 1 : 0;
    if (fora) Comum.gravar('qs', qid, novoReg);
    set({
      ...(fora ? {} : { qs: { ...S.qs, [qid]: novoReg } }),
      dias: { ...S.dias, [hoje()]: { ...d, q: d.q + 1, ok: d.ok + (acertou ? 1 : 0) } },
      combo, melhorCombo: Math.max(S.melhorCombo, combo),
      revisoes: S.revisoes + (revisao ? 1 : 0)
    });
    if (acertou) ganharXP(XP_NIVEL[nivelQ] || 10);
    conquistar('primeira');
    if (combo >= 5) conquistar('combo5');
    if (combo >= 10) conquistar('combo10');
    if (S.revisoes >= 50) conquistar('rev50');
    if (Object.values(S.dias).reduce((a, x) => a + x.q, 0) >= 100) conquistar('q100');
    const seq = sequencia();
    if (seq >= 3) conquistar('dias3');
    if (seq >= 7) conquistar('dias7');
    if (seq >= 30) conquistar('dias30');
    return combo;
  };

  /* Prova do método: guarda no registro da questão a volta (v), o resultado (r) e, no chute, a revisão para amanhã. */
  const marcarProva = (qid, patch) => {
    if (!S.qs[qid]) { console.error('Questão sem registro:', qid); return; }
    set({ qs: { ...S.qs, [qid]: { ...S.qs[qid], ...patch, t: Date.now() } } });
  };
  /* Soma questões de prova corrigidas hoje; batida = a meta do dia foi alcançada. */
  const somarProva = (n, batida) => {
    const d = dia();
    set({ dias: { ...S.dias, [hoje()]: { ...d, p: (d.p || 0) + n, b: d.b || batida ? 1 : 0 } } });
  };

  const flash = (fid, lembrou) => {
    if (Comum.ehFora(fid)) {
      Comum.gravar('fc', fid, agendar(Comum.reg('fc', fid) || {}, lembrou));
      set({ revisoes: S.revisoes + 1 });
    } else set({ fc: { ...S.fc, [fid]: agendar(S.fc[fid] || {}, lembrou) }, revisoes: S.revisoes + 1 });
    if (lembrou) ganharXP(5);
    if (S.revisoes >= 50) conquistar('rev50');
  };

  const concluirTema = (tid, pct, totalTemas) => {
    const t = S.temas[tid] || {};
    const jaConcluido = t.conc;
    set({ temas: { ...S.temas, [tid]: { ...t, conc: true, melhor: Math.max(t.melhor || 0, pct) } } });
    if (!jaConcluido) ganharXP(50);
    const n = Object.values(S.temas).filter(x => x.conc).length;
    if (n >= 1) conquistar('tema1');
    if (n >= 10) conquistar('tema10');
    if (n >= totalTemas) conquistar('todos');
  };

  const salvarEstrelas = (tid, n) => {
    const t = S.temas[tid] || {};
    if ((t.est || 0) >= n) return;
    set({ temas: { ...S.temas, [tid]: { ...t, est: n } } });
  };

  const marcarVisto = tid => set({ temas: { ...S.temas, [tid]: { ...(S.temas[tid] || {}), visto: true } } });

  const registrarSimulado = (pct, porDisc) => {
    set({ sims: [...S.sims, { data: hoje(), pct, porDisc }] });
    ganharXP(100 + pct);
    conquistar('simulado');
    if (pct >= 70) conquistar('sim70');
  };

  const vencidos = mapa => Object.entries(mapa).filter(([, r]) => r.prox && r.prox <= hoje()).map(([id]) => id);

  const exportar = () => btoa(unescape(encodeURIComponent(JSON.stringify(S))));
  const importar = codigo => {
    const dados = JSON.parse(decodeURIComponent(escape(atob(codigo.trim()))));
    if (typeof dados !== 'object' || dados === null || typeof dados.xp !== 'number') throw new Error('Código inválido');
    const lido = Compacto.abrir(dados);
    S = { ...novo(), ...lido, mt: { ...novoMt(), ...lido.mt } };
    salvar();
  };
  const zerar = () => { S = novo(); salvar(); };

  return { aoSalvar, juntar, mesclar, paraNuvem, get, set, hoje, somaDias, nivel, dia, sequencia, ganharXP, responder, marcarProva, somarProva, flash, concluirTema, salvarEstrelas, marcarVisto, registrarSimulado, vencidos, exportar, importar, zerar, pegarNovasConq, conquistar, CONQUISTAS, META_DIA };
})();
