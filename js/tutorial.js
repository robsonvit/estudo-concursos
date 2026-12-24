/* Tutorial: ensina cada estratégia e tela do app, com um desenho da tela e um botão que leva direto ao lugar.
   Conteúdo em dados/tutorial.js. */
const Tutorial = (() => {
  const { fmt, esc } = Visual;
  const NAV = [['🏠', 'Hoje'], ['📝', 'Provas'], ['📚', 'Matérias'], ['🔁', 'Revisão'], ['⏱️', 'Simul.'], ['👤', 'Perfil']];
  const TEMPO_BRILHO = 3500; // ms que o lugar fica piscando depois de abrir
  const DIA = [
    ['📝', '40 a 60 min', 'Meta de provas, corrigindo cada questão', 'provas'],
    ['🎨', '15 min', 'Aula do tema que você mais errou', 'aula'],
    ['🔁', '10 min', 'Revisão do que venceu hoje', 'revisao'],
    ['🎲', '5 min', 'Um jogo, como prêmio', 'jogos']
  ];
  const licoes = () => window.TUTORIAL.flatMap(g => g.l.map(l => ({ ...l, cor: g.cor })));
  const licao = id => licoes().find(l => l.id === id);

  /* ---------- desenho da tela ---------- */
  const DEDO = '<em class="dedo">👆</em>';
  const varios = (classe, textos, alvo) => `<div class="mt-v ${classe}">${textos.map((t, i) => `<span class="${i === alvo ? 'alvo' : ''}">${esc(t)}${i === alvo ? DEDO : ''}</span>`).join('')}</div>`;
  const bloco = ([tipo, texto, alvo]) => (Array.isArray(texto) ? varios(tipo, texto, alvo) : `<div class="mt-b ${tipo} ${alvo ? 'alvo' : ''}">${esc(texto)}${alvo ? DEDO : ''}</div>`);
  const desenho = m => `<div class="mini-tela" role="img" aria-label="Desenho da tela ${esc(m.topo)}"><div class="mt-topo">${esc(m.topo)}</div>
    <div class="mt-corpo">${m.b.map(bloco).join('')}</div>
    <div class="mt-nav">${NAV.map(([ic, t], i) => `<span class="${i === m.nav ? 'on' : ''}"><i>${ic}</i>${t}</span>`).join('')}</div></div>`;

  /* ---------- tela ---------- */
  const cartao = (l, aberto) => `<details class="card licao-t" id="tut-${l.id}" style="--c:${l.cor}" ${aberto ? 'open' : ''}><summary><div class="ic">${l.ic}</div><div class="sp"><h3>${esc(l.t)}</h3><div class="small mut">${esc(l.para)}</div></div><i>›</i></summary>
    <div class="lt-corpo">${desenho(l.mini)}<div class="sp"><ol>${l.passos.map(p => `<li>${fmt(p)}</li>`).join('')}</ol>
      <p class="small mut" style="margin-top:10px">📍 ${esc(l.onde)}</p>
      <button class="btn full" style="margin-top:12px;background:var(--c)" onclick="Tutorial.abrir('${l.id}')">Abrir agora ➜</button></div></div></details>`;

  const tela = ({ abrir = null } = {}) => `<div class="top"><button class="back" onclick="Nav.raizAba('perfil')" aria-label="Voltar">←</button><h1>🎓 Tutorial</h1></div>
    <div class="stack"><div class="card hero"><h2>Seu dia de estudo</h2><p class="small" style="margin:6px 0 12px">Nesta ordem. Só tem 1 hora? Faça só o passo 1.</p>
        <div class="passos-dia">${DIA.map(([ic, tempo, t, id], i) => `<button onclick="Tutorial.mostrar('${id}')"><span>${ic}</span><b>${i + 1}. ${tempo}</b><small>${t}</small></button>`).join('')}</div>
        <p class="small" style="margin-top:12px">Sábado: simulado. Domingo: caderno de erros.</p></div>
      <p class="small mut">Toque numa parte para ver o desenho e os passos. O botão <b>Abrir agora</b> leva direto ao lugar.</p>
      ${window.TUTORIAL.map((g, i) => `<h3 class="secao">${g.g}</h3>${g.l.map((l, j) => cartao({ ...l, cor: g.cor }, abrir ? l.id === abrir : !i && !j)).join('')}`).join('')}</div>`;
  const depois = ({ abrir } = {}) => {
    tirarVolta();
    if (abrir) document.getElementById(`tut-${abrir}`)?.scrollIntoView({ block: 'start' });
  };
  const mostrar = id => {
    const el = document.getElementById(`tut-${id}`);
    if (!el) return;
    el.open = true;
    el.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  /* ---------- ir direto ao lugar ---------- */
  const temaBase = () => Telas.temaDoDia() || CAT.temas[0];
  const navegar = ([tela_, aba]) => {
    if (tela_ === 'tema') { Nav.ir('tema', { id: temaBase().id, aba }); return; }
    if (tela_ === 'disciplina') { Nav.ir('disciplina', { id: temaBase().disc.id }); return; }
    Nav.ir(tela_);
  };

  const acharLugar = texto => {
    const marca = [...UI.raiz().querySelectorAll('h3, .missao .pill, .modo b, .sono-tit b, .card > .small.mut')].find(x => x.textContent.includes(texto));
    if (!marca) return null;
    return marca.matches('.secao') ? marca.nextElementSibling : marca.closest('.modo, .item, .card') || marca;
  };
  const brilhar = texto => {
    const el = acharLugar(texto);
    if (!el) { console.warn('Tutorial: lugar não achado:', texto); return; }
    el.scrollIntoView({ block: 'center' });
    el.classList.add('achei');
    setTimeout(() => el.classList.remove('achei'), TEMPO_BRILHO);
  };

  const tirarVolta = () => document.getElementById('volta-tut')?.remove();
  const porVolta = id => {
    tirarVolta();
    const b = document.createElement('button');
    b.id = 'volta-tut';
    b.className = 'volta-tut';
    b.textContent = '🎓 Voltar ao tutorial';
    b.onclick = () => Nav.ir('tutorial', { abrir: id });
    document.body.appendChild(b);
  };
  /* Tocou na barra de baixo? O aluno seguiu outro caminho: some o botão de voltar. */
  document.addEventListener('click', e => { if (e.target.closest('#nav')) tirarVolta(); });

  const abrir = id => {
    const l = licao(id);
    if (!l) return;
    navegar(l.ir);
    porVolta(id);
    if (l.alvo) brilhar(l.alvo);
  };

  const convite = () => `<button class="item convite-tut" onclick="Nav.ir('tutorial')"><div class="ic">🎓</div><div class="sp"><h3>Tutorial: como usar o app</h3><div class="small mut">As estratégias e cada aba, com desenhos e links diretos</div></div>›</button>`;

  return { tela, depois, mostrar, abrir, convite, licoes, navegar, acharLugar };
})();
