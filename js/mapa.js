/* Mapa mental exagerado do tema: centro explosivo, ramos coloridos ligados por curvas,
   palavras-chave gigantes, números-ímã, desenhos, macetes em post-it e pegadinhas em fita de perigo.
   Montado sozinho a partir dos dados do tema (resumo, aula dos jogos, visual, macetes, pegadinhas). */
const Mapa = (() => {
  const { fmt, esc } = Visual;
  const CORES = ['#7c3aed', '#0ea5e9', '#22c55e', '#f97316', '#ec4899', '#14b8a6', '#eab308', '#6366f1'];
  const ICONES = ['🎯', '🔑', '🧩', '⚡', '🧪', '📌', '🌟', '🚀', '🎪', '🧲'];
  const GIROS = [-3, 2, -1.5, 3, -2.5, 1.5, -1, 2.5];
  const MAX_CHIPS = 6;
  const MAX_FRASE = 90;
  const MARCAS = /\*\*(.+?)\*\*|==(.+?)==|\[\[(.+?)\]\]/g;

  let ramosAtuais = [];
  let temaAtual = null;

  const limpar = s => String(s).replace(/\*\*|==|\[\[|\]\]/g, '');
  const curta = s => { const p = limpar(s); return p.length > MAX_FRASE ? `${p.slice(0, MAX_FRASE - 1).trim()}…` : p; };
  const temNumero = s => /\d/.test(s);
  const termos = linhas => [...new Set(linhas.flatMap(l => [...String(l).matchAll(MARCAS)].map(m => (m[1] || m[2] || m[3]).trim())))];
  const emojiInicial = s => (String(s).match(/^\p{Extended_Pictographic}/u) || [])[0];

  /* ---------- monta os ramos a partir dos dados ---------- */
  const gruposDoResumo = t => {
    const j = Jogos.dados(t.id);
    if (j?.aula?.length) {
      const usados = new Set(j.aula.flatMap(a => a[2]));
      const resto = t.resumo.filter((_, i) => !usados.has(i));
      return [
        ...j.aula.map(([h, dg, idx]) => ({ h, dg, linhas: idx.map(i => t.resumo[i]).filter(Boolean) })),
        ...(resto.length ? [{ h: 'Mais para gravar', linhas: resto }] : [])
      ].filter(g => g.linhas.length);
    }
    return t.resumo.reduce((acc, r, i) => (i % 2 ? [...acc.slice(0, -1), { ...acc[acc.length - 1], linhas: [...acc[acc.length - 1].linhas, r] }] : [...acc, { h: `Bloco ${acc.length + 1}`, linhas: [r] }]), []);
  };

  const ramoNumeros = t => {
    const vis = (Array.isArray(t.visual) ? t.visual : [t.visual]).find(v => v?.tipo === 'numeros');
    if (vis) return { tipo: 'num', h: vis.titulo || 'Números-ímã', ic: '🔢', nums: vis.itens.map(([n, r]) => [limpar(n), limpar(r)]) };
    const nums = termos(t.resumo).filter(temNumero).slice(0, 5);
    return nums.length >= 2 ? { tipo: 'num', h: 'Números-ímã', ic: '🔢', nums: nums.map(n => [n, '']) } : null;
  };

  const montarRamos = t => {
    const comuns = gruposDoResumo(t).map((g, i) => {
      const kws = termos(g.linhas);
      const palavras = kws.length ? kws : g.linhas.map(l => limpar(l).split(/\s+/).slice(0, 3).join(' '));
      return { tipo: 'comum', h: g.h, ic: emojiInicial(g.h) || ICONES[i % ICONES.length], dg: g.dg, linhas: g.linhas,
        grito: palavras[0], chips: palavras.slice(1, MAX_CHIPS), frase: curta(g.linhas[0]) };
    });
    return [
      ...comuns,
      ramoNumeros(t),
      t.macetes?.length ? { tipo: 'mac', h: 'Macetes', ic: '💡', linhas: t.macetes } : null,
      t.pegas?.length ? { tipo: 'pega', h: 'Pegadinhas da banca', ic: '🚨', linhas: t.pegas } : null
    ].filter(Boolean).map((r, i) => ({ ...r, cor: r.tipo === 'mac' ? '#eab308' : r.tipo === 'pega' ? '#ef4444' : CORES[i % CORES.length], giro: GIROS[i % GIROS.length] }));
  };

  /* ---------- desenho de cada ramo ---------- */
  const chip = (s, i) => `<span class="kw${temNumero(s) ? ' kn' : ''}" style="--g:${GIROS[(i + 3) % GIROS.length]}deg;font-size:${15 + ((i * 7) % 3) * 3}px">${esc(s)}</span>`;

  const miolo = {
    comum: r => `<div class="grito"><span class="kw">${esc(r.grito)}</span>!</div>
      <div class="chips">${r.chips.map(chip).join('')}</div>
      <p class="frase">“${esc(r.frase)}”</p>
      ${r.dg ? `<div class="mini">${Desenho.html(r.dg)}</div>` : ''}`,
    num: r => `<div class="numsb">${r.nums.map(([n, d], i) => `<div class="nb" style="--g:${GIROS[i % GIROS.length]}deg"><b class="kw kn">${esc(n)}</b>${d ? `<span>${esc(d)}</span>` : ''}</div>`).join('')}</div>`,
    mac: r => r.linhas.map(l => `<div class="postit">${fmt(l)}</div>`).join(''),
    pega: r => `<div class="fita"><span>⚠ CUIDADO ⚠</span></div>${r.linhas.map(l => `<p class="alerta">❌ ${fmt(l)}</p>`).join('')}`
  };

  const ramo = (r, i) => `<button class="ramo r-${r.tipo}" data-i="${i}" style="--rc:${r.cor};--g:${r.giro}deg;animation-delay:${(0.15 + i * 0.12).toFixed(2)}s">
    <span class="rcab"><span class="ric">${r.ic}</span><span class="rh">${esc(r.h)}</span></span>${miolo[r.tipo](r)}</button>`;

  const tela = t => {
    temaAtual = t;
    ramosAtuais = montarRamos(t);
    return `<div class="mmbar">
        <button class="btn gh" onclick="Mapa.esconder()" id="mmEsc">🙈 Esconder palavras</button>
        <button class="btn gh" onclick="Mapa.ouvir()">🔊 Ouvir o mapa</button></div>
      <p class="small mut" style="margin-bottom:10px">Olhe o mapa inteiro, feche os olhos e tente lembrar de cada ramo. Toque num ramo para ampliar.</p>
      <div class="mm" id="mm"><svg class="mmlinhas" id="mmLinhas" aria-hidden="true"></svg>
        <div class="mmcentro"><div class="burst"></div><span class="cic">${t.ic}</span><b>${esc(t.t)}</b><span class="csub">${ramosAtuais.length} ramos para gravar</span></div>
        ${ramosAtuais.map(ramo).join('')}</div>`;
  };

  /* ---------- curvas ligando o centro aos ramos ---------- */
  const desenharLinhas = (animar = true) => {
    const box = document.getElementById('mm');
    const svg = document.getElementById('mmLinhas');
    if (!box || !svg) return;
    const b = box.getBoundingClientRect();
    const c = box.querySelector('.mmcentro').getBoundingClientRect();
    const cx = c.left + c.width / 2 - b.left, cy = c.top + c.height / 2 - b.top;
    svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
    svg.innerHTML = [...box.querySelectorAll('.ramo')].map((el, i) => {
      const r = el.getBoundingClientRect();
      const rx = r.left + r.width / 2 - b.left, ry = r.top + r.height / 2 - b.top;
      const horiz = Math.abs(rx - cx) > Math.abs(ry - cy) * 0.6;
      const tx = horiz ? (rx > cx ? r.left - b.left : r.right - b.left) : rx;
      const ty = horiz ? ry : (ry > cy ? r.top - b.top : r.bottom - b.top);
      const d = horiz
        ? `M${cx} ${cy}C${(cx + tx) / 2} ${cy} ${(cx + tx) / 2} ${ty} ${tx} ${ty}`
        : `M${cx} ${cy}C${cx} ${(cy + ty) / 2} ${tx} ${(cy + ty) / 2} ${tx} ${ty}`;
      const cor = ramosAtuais[i]?.cor || '#888';
      return `<path d="${d}" class="lg" style="stroke:${cor}"/><path d="${d}" class="lv${animar ? '' : ' fixo'}" style="stroke:${cor};animation-delay:${(i * 0.12).toFixed(2)}s"/><circle cx="${tx}" cy="${ty}" r="7" style="fill:${cor}"/>`;
    }).join('');
  };

  const ampliar = i => {
    const r = ramosAtuais[i];
    if (!r) return;
    const corpo = r.tipo === 'num' ? miolo.num(r)
      : `${r.dg ? Desenho.html(r.dg) : ''}${r.tipo === 'comum' ? `<div class="chips" style="margin:12px 0">${[r.grito, ...r.chips].map(chip).join('')}</div>` : ''}
         <ul class="mmlista">${r.linhas.map(l => `<li>${fmt(l)}</li>`).join('')}</ul>`;
    UI.modal(`<div class="mmzoom" style="--rc:${r.cor}"><h2><span>${r.ic}</span> ${esc(r.h)}</h2>${corpo}
      <div class="row" style="margin-top:14px"><button class="btn gh sp" onclick="UI.falar(${esc(JSON.stringify([r.h, ...(r.linhas || r.nums.map(n => n.join(': ')))]))})">🔊 Ouvir</button><button class="btn sp" onclick="UI.fecharModal()">Fechar</button></div></div>`);
  };

  const esconder = () => {
    const box = document.getElementById('mm');
    if (!box) return;
    const on = box.classList.toggle('oculto');
    box.querySelectorAll('.kw.ver').forEach(k => k.classList.remove('ver'));
    document.getElementById('mmEsc').textContent = on ? '👀 Mostrar palavras' : '🙈 Esconder palavras';
    if (on) UI.toast('Toque em cada palavra borrada depois de tentar lembrar.');
  };

  const ouvir = () => {
    if (!temaAtual) return;
    UI.falar([`Mapa mental: ${temaAtual.t}.`, ...ramosAtuais.map(r => r.tipo === 'num'
      ? `${r.h}: ${r.nums.map(n => n.filter(Boolean).join(', ')).join('. ')}`
      : r.tipo === 'comum' ? `${r.h}: ${[r.grito, ...r.chips].join(', ')}` : `${r.h}: ${r.linhas.join('. ')}`)]);
  };

  /* Liga cliques e curvas depois que a tela aparece. */
  const ligar = () => {
    const box = document.getElementById('mm');
    if (!box) return;
    box.onclick = e => {
      const kw = e.target.closest('.kw');
      if (kw && box.classList.contains('oculto')) { kw.classList.toggle('ver'); return; }
      const el = e.target.closest('.ramo');
      if (el) ampliar(Number(el.dataset.i));
    };
    setTimeout(desenharLinhas, 800);
  };

  window.addEventListener('resize', () => requestAnimationFrame(() => desenharLinhas(false)));

  return { tela, ligar, esconder, ouvir, ampliar };
})();
