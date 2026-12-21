/* Aula do tema.
   - Aula completa (dados/aula-*.js, window.AULA): seções longas, com explicação passo a passo, desenho,
     exemplo, "como a banca cobra" e testes rápidos variados.
   - Resumão (cartões curtos): "Em palavras simples", tópicos, "No dia a dia" (dados/facil-*.js).
   Os testes rápidos sorteiam tipos diferentes: V/F, lacuna, múltipla escolha, "qual é o par?" e "lembra?". */
const Licao = (() => {
  const { fmt, esc } = Visual;
  const MARCA_INICIO = /^(\*\*|==|\[\[)(.+?)(\*\*|==|\]\])\s*:\s*/;
  const MAX_TESTES_CARTAO = 2;
  const MAX_TESTES_SECAO = 3;
  const PALAVRAS_POR_MINUTO = 170;
  const XP_TESTE = 2;
  let testes = [];
  let secoesAtuais = [];

  const facil = id => window.FACIL?.[CURSO.id]?.[id] || null;
  const completa = id => window.AULA?.[CURSO.id]?.[id]?.s || null;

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

  /* ---------- banco de testes rápidos (tipos variados) ---------- */
  const palavras = s => new Set(String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]{4,}/g) || []);
  const afinidade = (texto, conj) => [...palavras(texto)].filter(w => conj.has(w)).length;
  const sortear = (lista, n) => UI.embaralhar(lista).slice(0, n);

  const escolha = (rot, f, certa, erradas, e) => {
    const ops = UI.embaralhar([certa, ...erradas]);
    return { tipo: 'esc', rot, f, ops, r: ops.indexOf(certa), e };
  };

  const bancoDeTestes = t => {
    const j = Jogos.dados(t.id) || {};
    const pares = j.pares || [];
    const vf = (j.vf || []).map(([f, v, e]) => ({ tipo: 'vf', rot: '✋ Verdade ou mentira?', f, v, e }));
    const lac = (j.lac || []).map(([f, r, er]) => escolha('🧩 Complete a frase', f.replace('___', '______'), r, er, `Resposta: **${r}**.`));
    const mc = CAT.qsDoTema(t.id).filter(q => q.n < 3).map(q =>
      escolha('🎯 Escolha a certa', q.enun, q.alts[q.c], q.alts.filter((_, k) => k !== q.c), q.exp));
    const assoc = pares.length >= 3 ? pares.map(([a, b]) =>
      escolha('🔗 Qual é o par?', `**${a}** combina com…`, b, sortear(pares.filter(p => p[1] !== b).map(p => p[1]), 3), `**${a}** → ${b}.`)) : [];
    const lembra = (t.flash || []).map(([f, v]) => ({ tipo: 'lem', rot: '🧠 Lembra?', f, v }));
    return UI.embaralhar([...vf, ...lac, ...mc, ...assoc, ...lembra]);
  };

  /* Distribui os testes pelos cartões, pelo assunto, sem repetir o mesmo tipo no mesmo cartão. */
  const distribuir = (t, textos, maximo) => {
    const conj = textos.map(palavras);
    const porCartao = textos.map(() => []);
    bancoDeTestes(t).forEach(it => {
      const notas = conj.map((c, i) => {
        const lista = porCartao[i];
        if (lista.length >= maximo) return -1;
        const repetido = lista.some(x => x.rot === it.rot);
        return afinidade(`${it.f} ${it.v || ''} ${it.e || ''}`, c) - (repetido ? 2 : 0);
      });
      const melhor = notas.indexOf(Math.max(...notas));
      if (melhor >= 0 && notas[melhor] >= 0) porCartao[melhor].push(it);
    });
    return porCartao;
  };

  const teste = it => {
    const k = testes.push(it) - 1;
    const tipo = it.tipo === 'vf' ? 'tvf' : it.tipo === 'lem' ? 'tlem' : 'tesc';
    let corpo;
    if (it.tipo === 'vf') {
      corpo = `<p>${fmt(it.f)}</p><div class="tqops"><button data-t="${k}" data-r="1">👍 Verdade</button><button data-t="${k}" data-r="0">👎 Mentira</button></div>`;
    } else if (it.tipo === 'lem') {
      corpo = `<p>${fmt(it.f)}</p><div class="tqverso" id="tqv${k}">${fmt(it.v)}</div>
        <div class="tqops"><button data-t="${k}" data-r="ver" class="ver">👀 Mostrar resposta</button></div>
        <div class="tqops tqauto" id="tqa${k}"><button data-t="${k}" data-r="1">✅ Eu lembrava</button><button data-t="${k}" data-r="0">🤔 Não lembrava</button></div>`;
    } else {
      corpo = `<p>${fmt(it.f)}</p><div class="tqops col">${it.ops.map((o, i) => `<button data-t="${k}" data-r="${i}">${fmt(o)}</button>`).join('')}</div>`;
    }
    return `<div class="tq ${tipo}"><b>${it.rot}</b>${corpo}<div class="tqfb" id="tqfb${k}"></div></div>`;
  };

  const acertou = (it, r) => (it.tipo === 'vf' ? (r === '1') === it.v : it.tipo === 'lem' ? r === '1' : Number(r) === it.r);

  const responder = btn => {
    const k = Number(btn.dataset.t);
    const it = testes[k];
    const box = btn.closest('.tq');
    if (!it || box.classList.contains('feito')) return;
    if (btn.dataset.r === 'ver') {
      box.classList.add('aberto');
      UI.som('virar');
      return;
    }
    const certo = acertou(it, btn.dataset.r);
    box.classList.add('feito', certo ? 'ok' : 'no');
    btn.classList.add('esc');
    if (it.tipo !== 'lem') box.querySelectorAll('button').forEach(b => { if (acertou(it, b.dataset.r)) b.classList.add('cert'); });
    const expl = it.tipo === 'lem' ? (certo ? 'Memória afiada!' : 'Normal. Ele volta na revisão até grudar.') : it.e;
    box.querySelector('.tqfb').innerHTML = `${certo ? '🎉 Isso aí!' : '💡 Quase!'} ${fmt(expl || '')}`;
    UI.som(certo ? 'ok' : 'no');
    if (certo) { Estado.ganharXP(XP_TESTE); const r = btn.getBoundingClientRect(); UI.flutuar(`+${XP_TESTE} XP`, r.left, r.top); }
  };

  /* ---------- resumão (cartões curtos) ---------- */
  const caixa = (cls, titulo, txt) => txt ? `<div class="${cls}"><b>${titulo}</b><div>${fmt(txt)}</div></div>` : '';

  const cartao = (c, i, extra) => `<article class="acard" style="animation-delay:${Math.min(i, 6) * 0.06}s">
      <div class="acab"><div class="anum">${i + 1}</div><h3>${esc(c.h)}</h3></div>
      ${caixa('simples', '🗣️ Em palavras simples', extra.c?.[0])}
      ${c.linhas?.length ? `<div class="prova"><b>📚 Para a prova</b>${topicos(c.linhas)}</div>` : ''}
      ${c.html || ''}
      ${caixa('diadia', '🏠 No dia a dia', extra.c?.[1])}
      ${c.dg ? Desenho.html(c.dg) : ''}
      ${(extra.testes || []).map(teste).join('')}
    </article>`;

  const montar = (t, cards, { comTestes = true } = {}) => {
    if (comTestes) testes = [];
    const f = facil(t.id);
    const qs = comTestes ? distribuir(t, cards.map(c => `${(c.linhas || []).join(' ')} ${c.h}`), MAX_TESTES_CARTAO) : [];
    return cards.map((c, i) => cartao(c, i, { c: f?.c?.[i], testes: qs[i] })).join('');
  };

  /* ---------- aula completa (seções longas) ---------- */
  const textoDaSecao = s => [s.t, ...(s.p || []).flat(), s.ex || '', s.cai || ''].join(' ');
  const paragrafo = p => (Array.isArray(p)
    ? `<ul class="llista">${p.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>`
    : `<p>${fmt(p)}</p>`);

  const secao = (s, i, qs) => `<article class="acard longa" style="animation-delay:${Math.min(i, 6) * 0.06}s">
      <div class="acab"><div class="anum">${i + 1}</div><h3>${esc(s.t)}</h3><button class="ouvir" data-ouvir="${i}" aria-label="Ouvir esta parte">🔊</button></div>
      <div class="ltexto">${(s.p || []).map(paragrafo).join('')}</div>
      ${s.d ? Desenho.html(s.d) : ''}
      ${s.v ? Visual.render(s.v) : ''}
      ${caixa('exemplo', '✏️ Exemplo', s.ex)}
      ${caixa('cai', '🎯 Como a banca cobra', s.cai)}
      ${qs.map(teste).join('')}
    </article>`;

  const minutosDeLeitura = secs => Math.max(1, Math.round(secs.map(textoDaSecao).join(' ').split(/\s+/).length / PALAVRAS_POR_MINUTO));

  const montarCompleta = (t, secs) => {
    testes = [];
    secoesAtuais = secs;
    const qs = distribuir(t, secs.map(textoDaSecao), MAX_TESTES_SECAO);
    return `<div class="aulatopo"><div><b>📖 Aula completa</b><span>${secs.length} partes · ~${minutosDeLeitura(secs)} min de leitura · testes no caminho</span></div>
        <div class="lerbar"><i id="lerpg"></i></div></div>
      ${secs.map((s, i) => secao(s, i, qs[i])).join('')}`;
  };

  const ouvir = i => {
    const s = secoesAtuais[i];
    if (s) UI.falar([s.t, ...(s.p || []).flat(), s.ex ? `Exemplo: ${s.ex}` : '', s.cai ? `Como a banca cobra: ${s.cai}` : ''].filter(Boolean));
  };

  const progressoLeitura = () => {
    const box = document.getElementById('cards'), barra = document.getElementById('lerpg');
    if (!box || !barra) { removeEventListener('scroll', progressoLeitura); return; }
    const r = box.getBoundingClientRect();
    const feito = Math.min(1, Math.max(0, (innerHeight - r.top) / Math.max(1, r.height)));
    barra.style.width = `${Math.round(feito * 100)}%`;
  };

  const ligar = () => {
    const box = document.getElementById('cards');
    if (!box) return;
    box.onclick = e => {
      const b = e.target.closest('.tq button');
      if (b) { responder(b); return; }
      const o = e.target.closest('[data-ouvir]');
      if (o) ouvir(Number(o.dataset.ouvir));
    };
    removeEventListener('scroll', progressoLeitura);
    if (document.getElementById('lerpg')) { addEventListener('scroll', progressoLeitura, { passive: true }); progressoLeitura(); }
  };

  return { montar, montarCompleta, completa, ligar, facil, topicos, bancoDeTestes };
})();
