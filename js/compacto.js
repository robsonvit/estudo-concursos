/* Encolhe o progresso antes de mandar para a planilha (o Google aceita no máximo 50 mil letras por célula)
   e abre de volta ao baixar. Funções puras: não mudam o que recebem. Aceita os dois formatos (antigo e encolhido). */
const Compacto = (() => {
  const MS_DIA = 864e5;
  const BASE = Date.UTC(2026, 0, 1);

  const diaParaNum = iso => Math.round((Date.parse(`${iso}T00:00:00Z`) - BASE) / MS_DIA);
  const numParaDia = n => new Date(BASE + n * MS_DIA).toISOString().slice(0, 10);

  const semCauda = lista => {
    const fim = lista.reduce((ult, x, i) => (x == null ? ult : i + 1), 0);
    return lista.slice(0, fim);
  };
  const mapear = (mapa, fn) => Object.fromEntries(Object.entries(mapa || {}).map(([k, v]) => [k, fn(v)]));
  const semVazios = obj => Object.fromEntries(Object.entries(obj).filter(([, v]) => v != null));

  /* Registro de questão ou flashcard: [acertos, erros, caixa, próxima revisão, quando, volta, resultado]. */
  const fecharReg = r => (Array.isArray(r) ? r : semCauda([
    r.ok, r.err, r.caixa,
    r.prox ? diaParaNum(r.prox) : null,
    r.t ? Math.floor((r.t - BASE) / 1000) : null,
    r.v, r.r
  ]));
  const abrirReg = r => {
    if (!Array.isArray(r)) return r;
    const [ok, err, caixa, prox, t, v, res] = r;
    return semVazios({ ok, err, caixa, prox: prox == null ? null : numParaDia(prox), t: t == null ? null : BASE + t * 1000, v, r: res });
  };

  /* Dia de estudo: [xp, questões, acertos, questões de prova corrigidas, meta batida]. */
  const fecharDia = d => (Array.isArray(d) ? d : semCauda([d.xp, d.q, d.ok, d.p || null, d.b ? 1 : null]));
  const abrirDia = d => {
    if (!Array.isArray(d)) return d;
    const [xp, q, ok, p, b] = d;
    return semVazios({ xp: xp || 0, q: q || 0, ok: ok || 0, p, b });
  };

  const aplicar = (est, reg, dia) => (!est || typeof est !== 'object' ? est : {
    ...est, qs: mapear(est.qs, reg), fc: mapear(est.fc, reg), dias: mapear(est.dias, dia)
  });

  /* Concurso grande (Caparaó tem 720 questões): quando passa de GRANDE letras, junta os registros do mesmo tema em um texto só.
     { "port.interp.0": [3,1], "port.interp.1": [2] } → { "port.interp.": "3,1;2" }, com números em base 36. */
  const GRANDE = 30000;
  const B36 = 36;
  const partir = id => /^(.*\D)(\d+)$/.exec(id);
  const agrupar = mapa => {
    const pares = Object.entries(mapa || {});
    const soltos = pares.filter(([id, r]) => !partir(id) || !Array.isArray(r));
    const grupos = pares.filter(([id, r]) => partir(id) && Array.isArray(r)).reduce((m, [id, r]) => {
      const [, pre, n] = partir(id);
      const lista = m.get(pre) || m.set(pre, []).get(pre);
      lista[Number(n)] = r.map(x => (x == null ? '' : x.toString(B36))).join(',');
      return m;
    }, new Map());
    return Object.fromEntries([...soltos, ...[...grupos].map(([pre, l]) => [pre, Array.from(l, x => x ?? '').join(';')])]);
  };
  /* Se o mesmo registro vier junto e solto (aparelho com versão antiga), fica o mais novo. */
  const T = 4;
  const maisNovo = (a, b) => (a && (a[T] || 0) > (b[T] || 0) ? a : b);
  const desagrupar = mapa => Object.entries(mapa || {}).reduce((m, [id, r]) => {
    const itens = typeof r !== 'string' ? [[id, r]]
      : r.split(';').map((s, n) => [id + n, s && s.split(',').map(x => (x === '' ? null : parseInt(x, B36)))]).filter(([, x]) => x);
    itens.forEach(([k, x]) => m.set(k, Array.isArray(x) && Array.isArray(m.get(k)) ? maisNovo(m.get(k), x) : x));
    return m;
  }, new Map());

  const fechar = est => {
    const simples = aplicar(est, fecharReg, fecharDia);
    if (!simples || typeof simples !== 'object' || JSON.stringify(simples).length <= GRANDE) return simples;
    return { ...simples, qs: agrupar(simples.qs), fc: agrupar(simples.fc) };
  };
  const abrir = est => (!est || typeof est !== 'object' ? est
    : aplicar({ ...est, qs: Object.fromEntries(desagrupar(est.qs)), fc: Object.fromEntries(desagrupar(est.fc)) }, abrirReg, abrirDia));

  return { fechar, abrir };
})();
