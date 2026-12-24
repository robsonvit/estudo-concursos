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

  const fechar = est => aplicar(est, fecharReg, fecharDia);
  const abrir = est => aplicar(est, abrirReg, abrirDia);

  return { fechar, abrir };
})();
