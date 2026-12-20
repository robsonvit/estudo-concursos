/* Palácio da memória: o tema vira um passeio pela SUA casa, sempre na mesma ordem de cômodos.
   Em cada cômodo, uma cena absurda guarda uma ideia-chave. Cenas em dados/facil-*.js (campo p: [[cena, chave]]). */
const Palacio = (() => {
  const { fmt, esc } = Visual;
  const ROTA = [['🚪', 'Porta de entrada', '#f97316'], ['🛋️', 'Sala', '#8b5cf6'], ['🍳', 'Cozinha', '#22c55e'], ['🛏️', 'Quarto', '#0ea5e9'],
    ['🚿', 'Banheiro', '#14b8a6'], ['🌳', 'Quintal', '#eab308'], ['🚗', 'Garagem', '#ec4899']];
  let cenas = [];
  let tema = null;
  let guia = 0;
  let teste = null;

  /* Sem cenas escritas: monta cenas simples a partir dos títulos dos cartões. */
  const automaticas = t => {
    const j = Jogos.dados(t.id);
    const titulos = j?.aula?.map(a => a[0]) || t.resumo.slice(0, 5).map(r => r.replace(/\*\*|==|\[\[|\]\]/g, '').split(/[:.]/)[0]);
    return titulos.slice(0, ROTA.length).map(h => [`Imagine "${h}" escrito em letras GIGANTES e piscando aqui, ocupando o cômodo inteiro.`, h]);
  };

  const comodo = ([cena, chave], i) => {
    const [ic, nome, cor] = ROTA[i];
    return `<article class="comodo" style="--pc:${cor};animation-delay:${(i * 0.1).toFixed(1)}s" data-i="${i}">
      <div class="cnum">${i + 1}</div><div class="cic">${ic}</div>
      <div class="cbd"><h4>${nome}</h4><p>${fmt(cena)}</p><span class="chave">🔑 ${fmt(chave)}</span></div></article>`;
  };

  const tela = t => {
    tema = t;
    const f = Licao.facil(t.id);
    cenas = (f?.p?.length ? f.p : automaticas(t)).slice(0, ROTA.length);
    return `<div class="palintro"><div style="font-size:40px">🏰</div><div><b>Palácio da memória</b>
        <p class="small">Feche os olhos e imagine a <b>sua casa</b>. Ande pelos cômodos sempre nesta ordem. Em cada um, veja a cena absurda — quanto mais exagerada, mais gruda. Na prova, é só "andar" pela casa de novo.</p></div></div>
      <div class="grid g2" style="margin:12px 0">
        <button class="btn ac" onclick="Palacio.passeio()">🚶 Passeio guiado</button>
        <button class="btn gh" onclick="Palacio.testar()">🔍 Teste do palácio</button></div>
      <div class="casa">${cenas.map(comodo).join('<div class="passos" aria-hidden="true">👣</div>')}</div>`;
  };

  /* ---------- passeio guiado, um cômodo por vez ---------- */
  const passeio = (i = 0) => {
    guia = i;
    const [cena, chave] = cenas[i];
    const [ic, nome, cor] = ROTA[i];
    UI.modal(`<div class="palpasso" style="--pc:${cor}"><div class="small mut">Cômodo ${i + 1} de ${cenas.length}</div>
      <div class="pic">${ic}</div><h2>${nome}</h2><p class="pcena">${fmt(cena)}</p><span class="chave">🔑 ${fmt(chave)}</span>
      <p class="small mut" style="margin-top:10px">Feche os olhos 5 segundos e veja a cena com cor, som e cheiro.</p>
      <div class="row" style="margin-top:12px"><button class="btn gh" onclick="Palacio.ouvir()">🔊</button>
      ${i ? `<button class="btn gh sp" onclick="Palacio.passeio(${i - 1})">← Voltar</button>` : ''}
      <button class="btn sp" onclick="${i + 1 < cenas.length ? `Palacio.passeio(${i + 1})` : 'UI.fecharModal();Palacio.testar()'}">${i + 1 < cenas.length ? 'Próximo cômodo ➜' : 'Fazer o teste 🔍'}</button></div></div>`);
  };

  const ouvir = () => { const [cena, chave] = cenas[guia]; UI.falar([ROTA[guia][1], cena, `Chave: ${chave}`]); };

  /* ---------- teste: o que estava em cada cômodo? ---------- */
  const testar = () => { teste = { i: 0, pontos: 0, ordem: cenas.map((_, k) => k) }; perguntar(); };

  const perguntar = () => {
    if (teste.i >= teste.ordem.length) return final();
    const k = teste.ordem[teste.i];
    const [ic, nome, cor] = ROTA[k];
    const ops = UI.embaralhar(cenas.map((c, j) => j));
    UI.modal(`<div class="palpasso" style="--pc:${cor}"><div class="small mut">Pergunta ${teste.i + 1} de ${cenas.length} · ⭐ ${teste.pontos}</div>
      <div class="pic">${ic}</div><h2>O que estava no(a) ${nome}?</h2>
      <div class="palops">${ops.map(j => `<button onclick="Palacio.resp(${j},this)">${fmt(cenas[j][1])}</button>`).join('')}</div><div id="palfb"></div></div>`);
  };

  const resp = (j, btn) => {
    const k = teste.ordem[teste.i];
    const certo = j === k;
    if (certo) teste.pontos++;
    UI.som(certo ? 'ok' : 'no');
    document.querySelectorAll('.palops button').forEach(b => { b.disabled = true; });
    btn.classList.add(certo ? 'cert' : 'err');
    document.getElementById('palfb').innerHTML = `<p class="pcena" style="margin-top:10px">${certo ? '🎉' : '💡'} ${fmt(cenas[k][0])}</p>
      <button class="btn full" onclick="Palacio.seguir()">Próximo ➜</button>`;
  };

  const seguir = () => { teste.i++; perguntar(); };

  const final = () => {
    const n = cenas.length;
    Estado.ganharXP(teste.pontos * 2);
    if (teste.pontos === n) UI.confete(60);
    UI.modal(`<div style="text-align:center"><div style="font-size:54px">${teste.pontos === n ? '🏰' : '🚶'}</div><h2>${teste.pontos}/${n} cômodos lembrados</h2>
      <p class="mut">${teste.pontos === n ? 'Palácio construído! Volte amanhã e ande por ele de novo.' : 'Faça o passeio de novo, devagar, vendo cada cena.'}</p>
      <div class="row" style="margin-top:14px"><button class="btn gh sp" onclick="UI.fecharModal()">Sair</button><button class="btn sp" onclick="Palacio.passeio(0)">Passear de novo</button></div></div>`);
  };

  const ligar = () => {
    const casa = document.querySelector('.casa');
    if (casa) casa.onclick = e => { const c = e.target.closest('.comodo'); if (c) passeio(Number(c.dataset.i)); };
  };

  return { tela, passeio, ouvir, testar, resp, seguir, ligar, ROTA, get tema() { return tema; } };
})();
