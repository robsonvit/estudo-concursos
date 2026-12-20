/* Esquemas visuais animados, gerados a partir dos dados de cada tema. */
const Visual = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // **negrito** e ==marca-texto==
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>').replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>');
  const atraso = i => `style="animation-delay:${(i * 0.12).toFixed(2)}s"`;
  const CORES = ['#22c55e', '#0ea5a4', '#3b82f6', '#7c5cff', '#f97316', '#ef4444'];

  const fluxo = v => `<div class="flow">${v.passos.map(([ic, t], i) =>
    `${i ? `<span class="ar" ${atraso(i * 2 - 1)}>➜</span>` : ''}<div class="st" ${atraso(i * 2)}><span>${ic}</span>${fmt(t)}</div>`).join('')}</div>`;

  const grade = v => `<div class="vgrid">${v.itens.map(([ic, t, d], i) =>
    `<div class="c" ${atraso(i)}><span>${ic}</span><b>${fmt(t)}</b><div class="small mut">${fmt(d)}</div></div>`).join('')}</div>`;

  const escada = v => {
    const n = v.degraus.length;
    return `<div class="esc">${v.degraus.map(([r, t], i) => {
      const w = 45 + Math.round((55 * (i + 1)) / n);
      const cor = CORES[Math.min(CORES.length - 1, Math.round((i * (CORES.length - 1)) / Math.max(1, n - 1)))];
      return `<div class="d" style="width:${w}%;background:${cor};animation-delay:${i * 0.15}s"><b>${fmt(r)}</b>${fmt(t)}</div>`;
    }).join('')}</div>`;
  };

  const lista = l => `<ul>${l.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>`;
  const comparar = v => `<div class="cmp"><div class="col"><h5>${fmt(v.a.t)}</h5>${lista(v.a.itens)}</div><div class="vs">VS</div><div class="col" style="animation-delay:.15s"><h5>${fmt(v.b.t)}</h5>${lista(v.b.itens)}</div></div>`;

  const numeros = v => `<div class="nums">${v.itens.map(([n, r], i) =>
    `<div class="n" ${atraso(i)}><b>${esc(n)}</b><span class="small mut">${fmt(r)}</span></div>`).join('')}</div>`;

  const TIPOS = { fluxo, grade, escada, comparar, numeros };

  const render = v => {
    if (!v) return '';
    const lista = Array.isArray(v) ? v : [v];
    return lista.map(x => TIPOS[x.tipo]
      ? `<div class="vis"><h4>📊 ${fmt(x.titulo || 'Esquema')}</h4>${TIPOS[x.tipo](x)}</div>`
      : '').join('');
  };

  const DENTE = `<svg class="tooth" viewBox="0 0 120 130" aria-hidden="true"><defs><linearGradient id="dg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe7ff"/></linearGradient></defs><path d="M20 30c0-18 18-26 40-14 22-12 40-4 40 14 0 22-8 32-10 52-2 22-6 40-14 40-9 0-8-30-16-30s-7 30-16 30c-8 0-12-18-14-40-2-20-10-30-10-52z" fill="url(#dg)" stroke="#c7d2fe" stroke-width="3"/><circle cx="45" cy="45" r="5" fill="#1e1b4b"/><circle cx="75" cy="45" r="5" fill="#1e1b4b"/><path d="M48 60q12 10 24 0" stroke="#1e1b4b" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="38" cy="56" r="5" fill="#fda4af" opacity=".7"/><circle cx="82" cy="56" r="5" fill="#fda4af" opacity=".7"/></svg>`;

  return { render, fmt, esc, DENTE };
})();
