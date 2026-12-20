/* Desenhos 2D animados (SVG). Aqui ficam as peças comuns; os desenhos de cada tema
   ficam em desenhos-port-sus.js e desenhos-odonto.js. Uso: Desenho.html('nome'). */
window.DG = window.DG || {};
const Desenho = (() => {
  const C = { R: '#ef4444', G: '#22c55e', B: '#3b82f6', Y: '#f59e0b', P: '#8b5cf6', K: '#94a3b8', O: '#f97316', T: '#14b8a6', Pk: '#ec4899', N: '#1e293b', W: '#ffffff' };
  const TEMA = 'var(--c)';

  const svg = (inner, rotulo, h = 200, w = 320) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${rotulo}">${inner}</svg>`;
  const t = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="tx ${c}">${s}</text>`;
  const tl = (x, y, linhas, c = '', a = 'middle', dy = 13) => `<text x="${x}" y="${y}" text-anchor="${a}" class="tx ${c}">${linhas.map((l, i) => `<tspan x="${x}" dy="${i ? dy : 0}">${l}</tspan>`).join('')}</text>`;
  const atr = (i, passo = 0.22) => `style="animation-delay:${(i * passo).toFixed(2)}s"`;
  const ret = (x, y, w, h, cor, r = 10, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" style="fill:${cor}" ${extra}/>`;
  const seta = (x1, y1, x2, y2, c = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" class="ar ${c}"/>`;

  /* Caixa colorida com texto branco (uma ou várias linhas). */
  const caixa = (x, y, w, h, txt, cor, { cls = 'a-pop', i = 0, tc = 'w', fs = '' } = {}) => {
    const linhas = Array.isArray(txt) ? txt : [txt];
    const y0 = y + h / 2 - ((linhas.length - 1) * 13) / 2 + 4;
    return `<g class="${cls}" ${atr(i)}>${ret(x, y, w, h, cor)}${tl(x + w / 2, y0, linhas, `${tc} ${fs}`)}</g>`;
  };

  /* Dentes: molar e incisivo (40×50), desenhados em (x, y) com escala s. */
  const MOLAR = 'M4 10Q4 0 12 2Q20 5 28 2Q36 0 36 10Q37 22 32 26L30 46Q28 50 25 46L21 30L19 30L15 46Q12 50 10 46L8 26Q3 22 4 10Z';
  const INCISIVO = 'M8 4Q20 0 32 4L30 26Q26 30 22 48Q20 52 18 48Q14 30 10 26Z';
  const dente = (x, y, s = 1, { tipo = 'molar', cor = '#fff', borda = '#94a3b8', dentro = '' } = {}) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path d="${tipo === 'molar' ? MOLAR : INCISIVO}" style="fill:${cor};stroke:${borda};stroke-width:${2 / s}"/>${dentro}</g>`;

  /* ---------- Modelos prontos ---------- */
  // Grade de etiquetas coloridas que aparecem uma a uma. itens: [texto | [linhas], cor]
  const chips = (itens, { cols = 2, topo = 0, titulo = '' } = {}) => {
    const n = itens.length, linhas = Math.ceil(n / cols);
    const y0 = 8 + topo + (titulo ? 18 : 0), area = 192 - y0;
    const w = (304 - (cols - 1) * 8) / cols, h = Math.min(56, (area - (linhas - 1) * 8) / linhas);
    return (titulo ? t(160, 18 + topo, titulo, 'b') : '') + itens.map(([txt, cor], i) =>
      caixa(8 + (i % cols) * (w + 8), y0 + Math.floor(i / cols) * (h + 8), w, h, txt, cor, { i, fs: (Array.isArray(txt) && txt.length > 2) || w < 120 ? 's' : '' })).join('');
  };

  // Fluxo em passos com bolinha correndo. itens: [texto | [linhas]]
  const passos = (itens, cor = TEMA) => {
    const n = itens.length, w = Math.min(70, (304 - (n - 1) * 12) / n), gap = (304 - n * w) / Math.max(1, n - 1);
    const xs = itens.map((_, i) => 8 + i * (w + gap));
    const caixas = itens.map((txt, i) => caixa(xs[i], 70, w, 60, txt, cor, { i, fs: 's' })).join('');
    const setas = xs.slice(1).map((x, i) => seta(xs[i] + w + 1, 100, x - 3, 100)).join('');
    return `${caixas}${setas}<circle r="6" style="fill:${C.Y}"><animateMotion dur="4s" repeatCount="indefinite" path="M${xs[0] + w / 2} 150 H${xs[n - 1] + w / 2}"/></circle>`;
  };

  // Escada: degraus que crescem. itens: [rótulo, texto, cor]
  const escada = (itens, alt = 184) => {
    const n = itens.length, h = Math.min(40, (alt - (n - 1) * 6) / n);
    return itens.map(([r, txt, cor], i) => {
      const w = 220 + Math.round((84 * (i + 1)) / n);
      return `<g class="a-cresce" ${atr(i, 0.3)}>${ret(8, 8 + i * (h + 6), w, h, cor, 8)}${t(18, 8 + i * (h + 6) + h / 2 + 5, r, 'w b', 'start')}${t(46, 8 + i * (h + 6) + h / 2 + 4, txt, 'w s', 'start')}</g>`;
    }).join('');
  };

  // Barras horizontais. itens: [rótulo, valor, texto, cor]
  const barras = (itens, max) => {
    const n = itens.length, h = Math.min(28, (180 - (n - 1) * 10) / n);
    return itens.map(([r, v, txt, cor], i) => {
      const y = 12 + i * (h + 10), w = Math.max(30, (v / max) * 210);
      const dentro = w >= 96;
      return `${t(84, y + h / 2 + 4, r, 'b', 'end')}<g class="a-cresce" ${atr(i, 0.25)}>${ret(92, y, w, h, cor, 7)}</g>${t(dentro ? 96 : 98 + w, y + h / 2 + 4, txt, dentro ? 'w s' : 's b', 'start')}`;
    }).join('');
  };

  // Comparação lado a lado com VS pulsando. a/b: { t, l: [linhas], cor }
  const vs = (a, b) => {
    const lado = (x, o, i) => `<g class="a-pop" ${atr(i, 0.3)}>${ret(x, 8, 140, 184, o.cor, 14)}${t(x + 70, 32, o.t, 'w b')}${o.l.map((l, k) => tl(x + 70, 62 + k * 34, Array.isArray(l) ? l : [l], 'w s')).join('')}</g>`;
    return `${lado(8, a, 0)}${lado(172, b, 1)}<g class="a-pulse"><circle cx="160" cy="100" r="18" style="fill:${C.Y}"/>${t(160, 105, 'VS', 'b')}</g>`;
  };

  const html = nome => {
    const fn = window.DG[nome];
    if (!fn) return '';
    try { return `<div class="dg">${fn()}</div>`; }
    catch (e) { console.error('Desenho com erro:', nome, e); return ''; }
  };

  return { C, TEMA, svg, t, tl, atr, ret, seta, caixa, dente, chips, passos, escada, barras, vs, html };
})();
