/* Matérias em comum entre concursos (ex.: Português no Odonto e no PCMG).
   - Acha a mesma matéria pelo nome, mesmo escrito diferente ("Português" = "Língua Portuguesa").
   - Questões e flashcards da matéria nos OUTROS concursos entram na revisão e no caderno de erros daqui.
   - Responder uma questão de outro concurso grava no progresso DELE (aparece igual lá).
   - Tema parecido concluído lá (ex.: "Crase" e "Crase") conta como feito aqui.
   Ids de fora têm a forma "idDoConcurso|disc.tema.n". */
const Comum = (() => {
  const SEP = '|';
  const K_SUJOS = 'comum-sujos';
  const sem = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  /* Mesma matéria com nomes diferentes. A ordem importa: "processual penal" antes de "penal". */
  const REGRAS = [
    ['portugues', /portugu/],
    ['sus', /\bsus\b|saude publica|saude coletiva|politicas? de saude/],
    ['informatica', /informatica/],
    ['rlm', /raciocinio|matematica|\blogic/],
    ['proc-penal', /processual penal|processo penal/],
    ['leg-penal', /penal extravagante|legislacao penal|leis penais/],
    ['penal', /direito penal/],
    ['constitucional', /constitucional/],
    ['administrativo', /administrativ/],
    ['dh', /direitos humanos/],
    ['med-legal', /medicina legal/],
    ['criminologia', /criminologia/],
    ['odontologia', /odontolog/]
  ];
  const materia = nome => {
    const n = sem(nome);
    const r = REGRAS.find(([, re]) => re.test(n));
    return r ? r[0] : n.replace(/[^a-z0-9]+/g, '-');
  };

  /* Palavras do título que dizem o assunto do tema. */
  const VAZIAS = new Set(['sentido', 'sentidos', 'efeitos', 'texto', 'textos', 'tipos', 'palavras', 'principios', 'nocoes', 'basica', 'basico', 'geral', 'gerais', 'conceito', 'conceitos', 'outros', 'estrutura', 'sobre', 'entre', 'aspectos', 'verbal', 'nominal', 'especie', 'teoria', 'sistemas', 'protecao']);
  const palavras = titulo => sem(titulo).replace(/(\d)\.(\d)/g, '$1$2').split(/[^a-z0-9]+/)
    .filter(w => (/^\d+$/.test(w) ? w.length >= 4 && !/^(19|20)\d\d$/.test(w) : w.length >= 5) && !VAZIAS.has(w));

  const nomeCurso = c => `${c.cargo} · ${String(c.orgao || '').replace(/^Prefeitura (Municipal )?de /, '').replace(/ \(.*\)/, '')}`;

  /* ---------- catálogo dos irmãos ---------- */
  const minhas = Object.fromEntries(CURSO.disciplinas.map(d => [materia(d.nome), d]));
  const irmas = Conteudo.lista
    .filter(c => c.id !== CURSO.id)
    .map(c => window.comAula(c))
    .flatMap(c => c.disciplinas.filter(d => minhas[materia(d.nome)]).map(d => ({ curso: c, disc: d, minha: minhas[materia(d.nome)] })));

  const temasFora = irmas.flatMap(({ curso, disc, minha }) => disc.temas.map(t => ({ ...t, disc: minha, discFora: disc, fora: curso, pal: palavras(t.t) })));
  const questoes = temasFora.flatMap(t => t.q.map((q, i) => ({
    id: `${t.fora.id}${SEP}${t.discFora.id}.${t.id}.${i}`, n: q[0], enun: q[1], alts: q[2], c: q[3], exp: q[4], tema: t, disc: t.disc, fora: t.fora
  })));
  const flashes = temasFora.flatMap(t => (t.flash || []).map((f, i) => ({ id: `${t.fora.id}${SEP}${t.discFora.id}.${t.id}.f${i}`, f: f[0], v: f[1], tema: t, fora: t.fora })));

  /* ---------- progresso guardado dos outros concursos ---------- */
  const VAZIO = () => ({ xp: 0, dias: {}, temas: {}, qs: {}, fc: {}, conq: [], sims: [], revisoes: 0, melhorCombo: 0 });
  const cache = {};
  const ler = id => {
    if (!cache[id]) {
      try { cache[id] = { ...VAZIO(), ...Compacto.abrir(JSON.parse(localStorage.getItem('estudo-' + id) || '{}')) }; }
      catch (e) { console.error('Progresso ilegível de', id, e); cache[id] = VAZIO(); }
    }
    return cache[id];
  };
  const lerSujos = () => { try { return JSON.parse(localStorage.getItem(K_SUJOS) || '[]'); } catch (e) { return []; } };
  const gravarEstado = (id, st, sujo = true) => {
    cache[id] = st;
    try {
      localStorage.setItem('estudo-' + id, JSON.stringify(st));
      if (sujo) localStorage.setItem(K_SUJOS, JSON.stringify([...new Set([...lerSujos(), id])]));
    } catch (e) { console.error('Não foi possível salvar o progresso de', id, e); }
  };

  const ehFora = id => String(id).includes(SEP);
  const partes = id => { const i = id.indexOf(SEP); return [id.slice(0, i), id.slice(i + 1)]; };
  const reg = (tipo, id) => { const [cid, qid] = partes(id); return ler(cid)[tipo][qid]; };
  const gravar = (tipo, id, r) => {
    const [cid, qid] = partes(id);
    const st = ler(cid);
    gravarEstado(cid, { ...st, [tipo]: { ...st[tipo], [qid]: r } });
  };
  /* Registro de qualquer questão (daqui ou de fora). */
  const registro = q => (ehFora(q.id) ? reg('qs', q.id) : Estado.get().qs[q.id]);

  /* ---------- listas para revisão e caderno ---------- */
  const hoje = () => Estado.hoje();
  /* A mesma questão pode existir em dois concursos (Caparaó reaproveita temas de Conceição de Ipanema).
     inedita: tira as que já existem aqui e as repetidas entre os outros.
     semDobra: só tira a de fora se a daqui já foi respondida (senão a revisão dela sumiria). */
  const chave = x => x.enun || x.f;
  const daqui = new Map(CURSO.disciplinas.flatMap(d => d.temas.flatMap(t => [
    ...t.q.map((q, i) => [q[1], ['qs', `${d.id}.${t.id}.${i}`]]),
    ...(t.flash || []).map((f, i) => [f[0], ['fc', `${d.id}.${t.id}.f${i}`]])
  ])));
  const unicas = l => [...new Map(l.map(x => [chave(x), x])).values()];
  const inedita = l => unicas(l.filter(x => !daqui.has(chave(x))));
  const respondidaAqui = x => { const a = daqui.get(chave(x)); return !!a && !!Estado.get()[a[0]][a[1]]; };
  const semDobra = l => unicas(l.filter(x => !respondidaAqui(x)));

  const vencidas = () => semDobra(questoes.filter(q => { const r = reg('qs', q.id); return r?.prox && r.prox <= hoje(); }));
  const flashVencidos = () => semDobra(flashes.filter(f => { const r = reg('fc', f.id); return r?.prox && r.prox <= hoje(); }));
  const pendente = r => (r?.err || 0) > 0 && (r?.caixa ?? 0) < 2;
  const erros = () => semDobra(questoes.filter(q => pendente(reg('qs', q.id))));

  /* Desempenho da matéria nos outros concursos. */
  const porDisc = discId => irmas.filter(x => x.minha.id === discId).map(({ curso, disc }) => {
    const st = ler(curso.id);
    const regs = questoes.filter(q => q.fora.id === curso.id && q.tema.discFora.id === disc.id).map(q => reg('qs', q.id)).filter(Boolean);
    const ok = regs.reduce((a, r) => a + (r.ok || 0), 0), tot = regs.reduce((a, r) => a + (r.ok || 0) + (r.err || 0), 0);
    const conc = disc.temas.filter(t => st.temas[t.id]?.conc).length;
    return { curso, nome: nomeCurso(curso), disc, ok, tot, conc, total: disc.temas.length, erros: questoes.filter(q => q.fora.id === curso.id && q.tema.discFora.id === disc.id && pendente(reg('qs', q.id))).length };
  });
  const somaRegs = discId => porDisc(discId).reduce((a, x) => ({ ok: a.ok + x.ok, tot: a.tot + x.tot }), { ok: 0, tot: 0 });

  /* Tema daqui conta como feito se os temas parecidos concluídos lá cobrem todos os assuntos dele.
     Ex.: "Concordância e regência" só conta quando "Concordância" E "Regência" foram concluídos lá. */
  const feitoFora = t => {
    const minhasPal = palavras(t.t);
    const parecidos = temasFora.filter(x => x.disc.id === t.disc.id && x.pal.some(p => minhasPal.includes(p)));
    if (!parecidos.length) return null;
    const assuntos = minhasPal.filter(p => parecidos.some(x => x.pal.includes(p)));
    const feitos = parecidos.filter(x => ler(x.fora.id).temas[x.id]?.conc);
    const cobertos = new Set(feitos.flatMap(x => x.pal));
    if (!feitos.length || !assuntos.every(p => cobertos.has(p))) return null;
    return { onde: [...new Set(feitos.map(x => nomeCurso(x.fora)))], temas: feitos.map(x => x.t) };
  };
  const concluido = t => !!(Estado.get().temas[t.id]?.conc || feitoFora(t));

  /* O que foi estudado num dia nos outros concursos (a meta de provas do dia vale para todos). */
  const diasFora = d => Conteudo.lista.filter(c => c.id !== CURSO.id).map(c => ler(c.id).dias[d]).filter(Boolean);

  /* ---------- nuvem ---------- */
  const paraNuvem = id => { const { tema, som, combo, visual2, ...resto } = ler(id); return Compacto.fechar(resto); };
  const mesclarNuvem = (id, r) => {
    if (id === CURSO.id || !r || typeof r !== 'object') return;
    const local = ler(id);
    gravarEstado(id, Estado.juntar(local, r), false);
  };
  const sujos = () => lerSujos().filter(id => id !== CURSO.id);
  const limpar = id => { try { localStorage.setItem(K_SUJOS, JSON.stringify(lerSujos().filter(x => x !== id))); } catch (e) { console.error(e); } };

  return { materia, nomeCurso, ehFora, reg, gravar, registro, vencidas, flashVencidos, erros, inedita, porDisc, somaRegs, feitoFora, concluido, diasFora, paraNuvem, mesclarNuvem, sujos, limpar, irmas, questoes, flashes };
})();
