/* Método das provas (estratégia principal): resolver prova inteira, corrigir uma por uma, dar ✔ e repetir.
   Aqui fica só a lógica. As telas estão em metodo-telas.js.
   Cada questão guarda no próprio registro: v = última volta em que caiu numa prova, r = resultado (códigos em R). */
const Metodo = (() => {
  const S = () => Estado.get();
  const R = { ERROU: 0, SABIA: 1, CHUTOU: 2, NAO_SABIA: 3, CONFUNDIU: 4, LEU_ERRADO: 5, ACERTOU: 9 };
  const PENDENTES = [R.ERROU, R.ACERTOU]; // respondida, mas ainda sem correção
  const METAS = [10, 25, 50, 100];
  const VOLTAS_ALVO = 3;
  const QUESTOES_POR_JOGO = 10;
  const TAM_ATAQUE = 10;
  const MIN_PARA_AVALIAR = 5;

  const mt = () => S().mt;
  const mudar = patch => Estado.set({ mt: { ...mt(), ...patch } });
  const configurar = patch => mudar({ ...patch, metaT: Date.now() });

  /* ---------- montagem das provas ---------- */
  /* Fila do tema: um nível de cada vez (fácil, médio, difícil...), começando pelo nível "inicio". */
  const filaDoTema = (qs, inicio) => {
    const niveis = [1, 2, 3].map(n => qs.filter(q => q.n === n));
    const maior = Math.max(...niveis.map(l => l.length));
    return Array.from({ length: maior }, (_, i) => [0, 1, 2].map(j => niveis[(inicio + j) % 3][i])).flat().filter(Boolean);
  };
  /* Fila da matéria: alterna os temas; o nível inicial muda a cada tema. Sempre dá a mesma ordem. */
  const filaDaDisc = (d, iDisc) => {
    const porTema = d.temas.map((t, k) => filaDoTema(CAT.qsDoTema(t.id), k + iDisc));
    const maior = Math.max(0, ...porTema.map(l => l.length));
    return Array.from({ length: maior }, (_, i) => porTema.map(l => l[i]).filter(Boolean)).flat();
  };

  /* Reparte TODAS as questões em provas do tamanho da prova oficial, com todas as matérias em cada uma. */
  const provas = (() => {
    const tamanho = Object.values(CURSO.simulado.questoes).reduce((a, b) => a + b, 0) || 40;
    const n = Math.max(1, Math.round(CAT.questoes.length / tamanho));
    const filas = CURSO.disciplinas.map(filaDaDisc);
    const fatia = (l, i) => l.slice(Math.floor((i * l.length) / n), Math.floor(((i + 1) * l.length) / n));
    return Array.from({ length: n }, (_, i) => ({ n: i + 1, qs: filas.flatMap(f => fatia(f, i)) }));
  })();
  const total = provas.reduce((a, p) => a + p.qs.length, 0);

  /* ---------- andamento ---------- */
  const reg = q => S().qs[q.id] || {};
  const respondida = q => (reg(q).v || 0) >= mt().volta;
  const pendente = q => respondida(q) && PENDENTES.includes(reg(q).r);
  const corrigida = q => respondida(q) && !pendente(q);
  const feitas = p => p.qs.filter(corrigida).length;
  const completa = p => p.qs.every(corrigida);
  const marca = n => mt().provas[`${mt().volta}.${n}`] || null;

  const provaAtual = () => provas.find(p => !marca(p.n)) || null;
  const questaoAtual = p => p.qs.find(q => !corrigida(q)) || null;

  /* ---------- dia, meta e corrente ---------- */
  const somaDia = d => {
    const lista = [S().dias[d], ...Comum.diasFora(d)].filter(Boolean);
    return { p: lista.reduce((a, x) => a + (x.p || 0), 0), b: lista.some(x => x.b) };
  };
  const hoje = () => {
    const d = somaDia(Estado.hoje());
    const meta = mt().meta;
    return { feitas: d.p, meta, batida: d.b || d.p >= meta, falta: Math.max(0, meta - d.p), pct: Math.min(100, Math.round((d.p / meta) * 100)) };
  };
  const corrente = () => {
    let d = somaDia(Estado.hoje()).b ? Estado.hoje() : Estado.somaDias(Estado.hoje(), -1);
    let n = 0;
    while (somaDia(d).b) { n += 1; d = Estado.somaDias(d, -1); }
    return n;
  };
  const semana = () => Array.from({ length: 7 }, (_, i) => {
    const d = Estado.somaDias(Estado.hoje(), i - 6);
    return { d, ...somaDia(d) };
  });
  /* Ontem ficou devendo? (só depois que a pessoa já começou o método) */
  const deveOntem = () => {
    const ontem = Estado.somaDias(Estado.hoje(), -1);
    const comecou = Object.entries(S().dias).some(([d, x]) => d <= ontem && x.p > 0);
    return comecou && !somaDia(ontem).b;
  };

  /* Soma questões de prova no dia. Devolve true quando ESTA soma bateu a meta. */
  const contar = n => {
    const antes = hoje().batida;
    Estado.somarProva(n, somaDia(Estado.hoje()).p + n >= mt().meta);
    const bateu = !antes && hoje().batida;
    if (bateu) {
      Estado.ganharXP(50);
      if (corrente() >= 7) Estado.conquistar('corrente7');
    }
    return bateu;
  };

  /* ---------- responder e corrigir ---------- */
  const responder = (q, acertou) => {
    const combo = Estado.responder(q.id, q.n, acertou);
    Estado.marcarProva(q.id, { v: mt().volta, r: acertou ? R.ACERTOU : R.ERROU });
    return combo;
  };
  const corrigir = (q, codigo) => {
    // Chute certo não vale como aprendido: volta amanhã na revisão.
    const extra = codigo === R.CHUTOU ? { caixa: 0, prox: Estado.somaDias(Estado.hoje(), 1) } : {};
    Estado.marcarProva(q.id, { r: codigo, ...extra });
    return contar(1);
  };

  const contagem = lista => lista.reduce((a, q) => {
    const r = reg(q).r;
    return { ...a, [r]: (a[r] || 0) + 1 };
  }, {});
  const acertosDe = lista => lista.filter(q => [R.SABIA, R.CHUTOU].includes(reg(q).r)).length;

  /* Fecha a prova: guarda a nota, dá o ✔ e, se foi a última, abre a volta seguinte. */
  const fecharProva = p => {
    const volta = mt().volta;
    const ok = acertosDe(p.qs), tot = p.qs.length, pct = Math.round((ok / tot) * 100);
    const disc = CURSO.disciplinas
      .map(d => ({ id: d.id, qs: p.qs.filter(q => q.disc.id === d.id) }))
      .filter(x => x.qs.length)
      .reduce((o, x) => ({ ...o, [x.id]: [acertosDe(x.qs), x.qs.length] }), {});
    const c = contagem(p.qs);
    const nota = { d: Estado.hoje(), ok, tot, disc, c: [R.SABIA, R.CHUTOU, R.NAO_SABIA, R.CONFUNDIU, R.LEU_ERRADO].map(k => c[k] || 0) };
    const anterior = mt().provas[`${volta - 1}.${p.n}`] || null;
    const guardadas = { ...mt().provas, [`${volta}.${p.n}`]: nota };
    const fimDaVolta = provas.every(x => guardadas[`${volta}.${x.n}`]);
    mudar({ provas: guardadas, volta: fimDaVolta ? volta + 1 : volta });
    Estado.ganharXP(100 + pct);
    Estado.conquistar('prova1');
    if (fimDaVolta) Estado.conquistar('volta1');
    if (fimDaVolta && volta >= VOLTAS_ALVO) Estado.conquistar('volta3');
    return { n: p.n, volta, nota, pct, anterior, fimDaVolta };
  };

  /* ---------- ponto fraco ---------- */
  const avaliar = qs => {
    const feitas_ = qs.filter(q => reg(q).v && !PENDENTES.includes(reg(q).r));
    const sabia = feitas_.filter(q => reg(q).r === R.SABIA).length;
    return { tot: feitas_.length, sabia, pct: feitas_.length ? Math.round((sabia / feitas_.length) * 100) : null };
  };
  const materias = () => CURSO.disciplinas
    .map(d => ({ d, ...avaliar(CAT.qsDaDisc(d.id)) }))
    .sort((a, b) => (a.pct ?? 101) - (b.pct ?? 101));
  const temasFracos = (max = 3) => CAT.temas
    .map(t => ({ t, ...avaliar(CAT.qsDoTema(t.id)) }))
    .filter(x => x.tot >= 2 && x.pct < 100)
    .sort((a, b) => a.pct - b.pct || b.tot - a.tot)
    .slice(0, max);
  const fraco = () => materias().find(x => x.tot >= MIN_PARA_AVALIAR && x.pct < 100) || null;

  /* Primeiro o que errou ou chutou, depois a mesma matéria em outro concurso, depois o resto já visto. */
  const questoesDoAtaque = discId => {
    const vistas = CAT.qsDaDisc(discId).filter(q => reg(q).v);
    const erradas = UI.embaralhar(vistas.filter(q => reg(q).r !== R.SABIA));
    const fora = UI.embaralhar(Comum.inedita(Comum.questoes.filter(q => q.disc.id === discId)));
    const certas = UI.embaralhar(vistas.filter(q => reg(q).r === R.SABIA));
    return [...erradas, ...fora, ...certas].slice(0, TAM_ATAQUE);
  };

  /* ---------- ritmo ---------- */
  const ritmo = () => {
    const nestaVolta = provas.reduce((a, p) => a + (marca(p.n) ? p.qs.length : feitas(p)), 0);
    const restaVolta = total - nestaVolta;
    const restaTudo = Math.max(0, VOLTAS_ALVO - mt().volta) * total + restaVolta;
    const dias = n => Math.ceil(n / mt().meta);
    const prova = S().dataProva;
    const ate = prova ? Math.round((Date.parse(prova) - Date.parse(Estado.hoje())) / 864e5) : null;
    return {
      nestaVolta, total,
      fimVolta: Estado.somaDias(Estado.hoje(), dias(restaVolta)),
      fimTudo: Estado.somaDias(Estado.hoje(), dias(restaTudo)),
      porDia: ate > 0 ? Math.ceil(restaTudo / ate) : null
    };
  };

  /* ---------- trava dos jogos ---------- */
  const fichas = () => {
    const j = mt().jogos;
    const usadas = j.d === Estado.hoje() ? j.n : 0;
    return { livres: Math.max(0, Math.floor(hoje().feitas / QUESTOES_POR_JOGO) - usadas), usadas };
  };
  const semLimite = () => !mt().trava || hoje().batida;
  /* true = pode jogar (gasta uma ficha). Falso = quem chamou deve parar. */
  const gastarFicha = () => {
    if (semLimite()) return true;
    const f = fichas();
    if (!f.livres) return false;
    mudar({ jogos: { d: Estado.hoje(), n: f.usadas + 1 } });
    return true;
  };

  /* ---------- provas de verdade ---------- */
  const reais = () => (window.PROVAS_REAIS || {})[CURSO.id] || null;
  const notaReal = id => mt().reais[id] || null;
  const MAX_REAL = 200;
  const lancarReal = (id, feitasN, acertosN, terminou) => {
    const validos = [feitasN, acertosN].every(Number.isInteger) && feitasN >= 1 && feitasN <= MAX_REAL && acertosN >= 0 && acertosN <= feitasN;
    if (!validos) throw new Error(`Confira os números: de 1 a ${MAX_REAL} questões, e acertos até o total feito.`);
    const a = notaReal(id);
    const recomeca = !a || a.fim; // prova já terminada: começa a contar uma nova vez
    const base = recomeca ? { ok: 0, tot: 0, vez: (a?.vez || 0) + 1 } : a;
    mudar({ reais: { ...mt().reais, [id]: { ok: base.ok + acertosN, tot: base.tot + feitasN, vez: base.vez, fim: !!terminou, d: Estado.hoje(), t: Date.now() } } });
    Estado.ganharXP(feitasN * 5 + (terminou ? 100 : 0));
    if (terminou) Estado.conquistar('real1');
    return contar(feitasN);
  };

  return {
    R, METAS, VOLTAS_ALVO, QUESTOES_POR_JOGO, provas, total, mt, configurar,
    reg, respondida, pendente, corrigida, feitas, completa, marca, provaAtual, questaoAtual,
    hoje, corrente, semana, deveOntem, responder, corrigir, fecharProva,
    materias, temasFracos, fraco, questoesDoAtaque, ritmo, fichas, semLimite, gastarFicha,
    reais, notaReal, lancarReal
  };
})();
