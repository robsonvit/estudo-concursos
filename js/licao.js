/* Aula organizada: cada cartão tem "Em palavras simples", tópicos separados (um por linha),
   "No dia a dia" e um teste rápido. Explicações e exemplos vêm de dados/facil-*.js (window.FACIL);
   os testes rápidos usam as frases V/F e lacunas dos jogos do tema. */
const Licao = (() => {
  const { fmt, esc } = Visual;
  const MARCA_INICIO = /^(\*\*|==|\[\[)(.+?)(\*\*|==|\]\])\s*:\s*/;
  const MAX_TESTES_CARTAO = 2;
  let testes = [];

  const facil = id => window.FACIL?.[CURSO.id]?.[id] || null;

  /* ---------- quebra um parágrafo em tópicos ---------- */
  const partes = linha => String(linha)
    .split(/(?<=[.;!?)])\s+(?=(?:\*\*|==|\[\[)[^*=\]]{1,60}?(?:\*\*|==|\]\])\s*[:(])/)
    .flatMap(p => p.split(/\s+·\s+/))
    .map(p => p.trim()).filter(Boolean);

  const topico = p => {
    const [texto, ...ex] = p.split(/\s+(?=Ex\.:|Exemplo:)/);
    const exemplo = ex.length ? `<div class="tex">✏️ ${fmt(ex.join(' '))}</div>` : '';
    const m = texto.match(MARCA_INICIO);
    return m
      ? `<li class="topi"><span class="tterm">${esc(m[2])}</span><span class="tdef">${fmt(texto.slice(m[0].length))}</span>${exemplo}</li>`
      : `<li class="topi"><span class="tdef">${fmt(texto)}</span>${exemplo}</li>`;
  };

  const topicos = linhas => `<ul class="topicos">${linhas.flatMap(partes).map(topico).join('')}</ul>`;

  /* ---------- testes rápidos distribuídos pelos cartões ---------- */
  const palavras = s => new Set(String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]{4,}/g) || []);
  const afinidade = (texto, conj) => [...palavras(texto)].filter(w => conj.has(w)).length;

  const distribuir = (t, cards) => {
    const j = Jogos.dados(t.id) || {};
    const conj = cards.map(c => palavras((c.linhas || []).join(' ') + ' ' + c.h));
    const itens = [
      ...(j.vf || []).map(([f, v, e]) => ({ tipo: 'vf', f, v, e })),
      ...(j.lac || []).map(([f, r, er]) => ({ tipo: 'lac', f, r, ops: UI.embaralhar([r, ...er]) }))
    ];
    const porCartao = cards.map(() => []);
    itens.forEach(it => {
      const notas = conj.map((c, i) => (porCartao[i].length >= MAX_TESTES_CARTAO ? -1 : afinidade(it.f + ' ' + (it.r || ''), c)));
      const melhor = notas.indexOf(Math.max(...notas));
      if (melhor >= 0 && notas[melhor] >= 0) porCartao[melhor].push(it);
    });
    return porCartao;
  };

  const teste = it => {
    const k = testes.push(it) - 1;
    const corpo = it.tipo === 'vf'
      ? `<p>${fmt(it.f)}</p><div class="tqops"><button data-t="${k}" data-r="1">👍 Verdade</button><button data-t="${k}" data-r="0">👎 Mentira</button></div>`
      : `<p>${fmt(it.f.replace('___', '______'))}</p><div class="tqops">${it.ops.map(o => `<button data-t="${k}" data-r="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
    return `<div class="tq"><b>✋ Teste rápido</b>${corpo}<div class="tqfb" id="tqfb${k}"></div></div>`;
  };

  const responder = btn => {
    const it = testes[Number(btn.dataset.t)];
    const box = btn.closest('.tq');
    if (!it || box.classList.contains('feito')) return;
    const certo = it.tipo === 'vf' ? (btn.dataset.r === '1') === it.v : btn.dataset.r === it.r;
    box.classList.add('feito', certo ? 'ok' : 'no');
    btn.classList.add('esc');
    box.querySelectorAll('button').forEach(b => {
      const correta = it.tipo === 'vf' ? (b.dataset.r === '1') === it.v : b.dataset.r === it.r;
      if (correta) b.classList.add('cert');
    });
    const expl = it.tipo === 'vf' ? it.e : `Resposta: ${it.r}`;
    box.querySelector('.tqfb').innerHTML = `${certo ? '🎉 Isso aí!' : '💡 Quase!'} ${fmt(expl || '')}`;
    UI.som(certo ? 'ok' : 'no');
    if (certo) { Estado.ganharXP(2); const r = btn.getBoundingClientRect(); UI.flutuar('+2 XP', r.left, r.top); }
  };

  /* ---------- cartões ---------- */
  const caixa = (cls, titulo, txt) => txt ? `<div class="${cls}"><b>${titulo}</b><div>${fmt(txt)}</div></div>` : '';

  const cartao = (c, i, extra) => `<article class="acard" style="animation-delay:${Math.min(i, 6) * 0.06}s">
      <div class="acab"><div class="anum">${i + 1}</div><h3>${esc(c.h)}</h3></div>
      ${caixa('simples', '🗣️ Em palavras simples', extra.c?.[0])}
      ${c.linhas ? `<div class="prova"><b>📚 Para a prova</b>${topicos(c.linhas)}</div>` : ''}
      ${c.html || ''}
      ${caixa('diadia', '🏠 No dia a dia', extra.c?.[1])}
      ${c.dg ? Desenho.html(c.dg) : ''}
      ${(extra.testes || []).map(teste).join('')}
    </article>`;

  const montar = (t, cards) => {
    testes = [];
    const f = facil(t.id);
    const comLinhas = cards.map(c => (c.linhas ? c : { ...c, linhas: [] }));
    const qs = distribuir(t, comLinhas);
    return cards.map((c, i) => cartao(c, i, { c: f?.c?.[i], testes: qs[i] })).join('');
  };

  const ligar = () => {
    const box = document.getElementById('cards');
    if (box) box.onclick = e => { const b = e.target.closest('.tq button'); if (b) responder(b); };
  };

  return { montar, ligar, facil, topicos };
})();
