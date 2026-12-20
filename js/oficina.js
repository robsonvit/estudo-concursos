/* Oficina de palavras (Português): mini-jogos para fixar regras.
   Acentue! (onde vai o acento), Monte a palavra (sílabas + tonicidade) e A ou À (crase). */
const Oficina = (() => {
  const { esc } = Visual;
  const RODADA = 8;

  // [sílabas com acento, índice da sílaba tônica, regra]
  const PALAVRAS = [
    [['ca', 'fé'], 1, 'Oxítona terminada em E → leva acento.'], [['so', 'fá'], 1, 'Oxítona terminada em A → leva acento.'],
    [['ci', 'pó'], 1, 'Oxítona terminada em O → leva acento.'], [['tam', 'bém'], 1, 'Oxítona terminada em EM → leva acento.'],
    [['pa', 'ra', 'béns'], 2, 'Oxítona terminada em ENS → leva acento.'], [['ca', 'ju'], 1, 'Oxítona terminada em U → SEM acento.'],
    [['a', 'zul'], 1, 'Oxítona terminada em L → SEM acento.'], [['fá', 'cil'], 0, 'Paroxítona terminada em L → leva acento.'],
    [['a', 'çú', 'car'], 1, 'Paroxítona terminada em R → leva acento.'], [['ca', 'rá', 'ter'], 1, 'Paroxítona terminada em R → leva acento.'],
    [['lá', 'pis'], 0, 'Paroxítona terminada em IS → leva acento.'], [['ví', 'rus'], 0, 'Paroxítona terminada em US → leva acento.'],
    [['ór', 'fão'], 0, 'Paroxítona terminada em ÃO → leva acento.'], [['his', 'tó', 'ria'], 1, 'Paroxítona terminada em ditongo → leva acento.'],
    [['me', 'sa'], 0, 'Paroxítona terminada em A → SEM acento (é a regra geral).'],
    [['i', 'dei', 'a'], 1, 'Ditongo aberto EI em paroxítona → SEM acento desde o Novo Acordo.'],
    [['he', 'roi', 'co'], 1, 'Ditongo aberto OI em paroxítona → SEM acento desde o Novo Acordo.'],
    [['vo', 'o'], 0, 'Hiato OO → perdeu o acento no Novo Acordo (voo, enjoo).'],
    [['lâm', 'pa', 'da'], 0, 'Proparoxítona → SEMPRE leva acento.'], [['mé', 'di', 'co'], 0, 'Proparoxítona → SEMPRE leva acento.'],
    [['ár', 'vo', 're'], 0, 'Proparoxítona → SEMPRE leva acento.'], [['sí', 'la', 'ba'], 0, 'Proparoxítona → SEMPRE leva acento.'],
    [['sa', 'ú', 'de'], 1, 'Hiato: U tônico sozinho na sílaba → leva acento.'], [['pa', 'ís'], 1, 'Hiato: I tônico (com S) → leva acento.'],
    [['ra', 'iz'], 1, 'Hiato com I seguido de Z na mesma sílaba → SEM acento (mas raízes tem).'],
    [['ju', 'iz'], 1, 'Hiato com I seguido de Z → SEM acento (mas juíza tem).'],
    [['pé'], 0, 'Monossílabo tônico terminado em E → leva acento.'], [['mar'], 0, 'Monossílabo terminado em R → SEM acento.'],
    [['pôr'], 0, 'Acento diferencial: pôr (verbo) × por (preposição).'], [['têm'], 0, 'Eles têm (plural) leva circunflexo; ele tem, não.']
  ];

  // [frase com ___, resposta, opções, regra]
  const CRASE = [
    ['Vou ___ praia no domingo.', 'à', ['a', 'à'], 'Quem vai, vai A + A praia = À.'],
    ['Fui ___ Roma nas férias.', 'a', ['a', 'à'], 'Volto DE Roma (sem "da") → sem crase.'],
    ['Vou ___ Bahia.', 'à', ['a', 'à'], 'Volto DA Bahia → crase.'],
    ['Começou ___ chover.', 'a', ['a', 'à'], 'Antes de verbo nunca há crase.'],
    ['Andou ___ cavalo.', 'a', ['a', 'à'], 'Antes de palavra masculina não há crase.'],
    ['Entreguei o livro ___ ela.', 'a', ['a', 'à'], 'Antes de pronome pessoal não há crase.'],
    ['Chegamos ___ duas horas.', 'às', ['as', 'às'], 'Hora exata → crase.'],
    ['Daqui ___ duas horas.', 'a', ['a', 'à', 'às'], 'Tempo futuro ("daqui a") → sem crase.'],
    ['Assisti ___ peça.', 'à', ['a', 'à'], 'Assistir (ver) pede A + A peça = À.'],
    ['Refiro-me ___ aquela aluna.', 'àquela', ['aquela', 'àquela'], 'A + aquela = àquela.'],
    ['Pagamento ___ vista.', 'à', ['a', 'à'], 'Locução feminina (à vista) → crase.'],
    ['Fiquei cara ___ cara com ele.', 'a', ['a', 'à'], 'Palavras repetidas → sem crase.'],
    ['Saiu ___ francesa.', 'à', ['a', 'à'], '"À moda" subentendida → crase.'],
    ['Dirigiu-se ___ Vossa Excelência.', 'a', ['a', 'à'], 'Pronome de tratamento → sem crase (exceto senhora, senhorita, dona).'],
    ['Obedeça ___ sinalização.', 'à', ['a', 'à'], 'Obedecer pede A + A sinalização = À.'],
    ['Fui ___ casa buscar o casaco.', 'a', ['a', 'à'], 'Casa (a própria, sem especificar) → sem crase.'],
    ['Voltei ___ casa dos meus pais.', 'à', ['a', 'à'], 'Casa especificada → crase.']
  ];

  const JOGOS_DO_TEMA = { acent: ['acento', 'silabas'], crase: ['crase'] };
  const NOMES = { acento: ['✍️ Acentue!', 'Toque na sílaba que leva acento (ou "sem acento").'], silabas: ['🧱 Monte a palavra', 'Junte as sílabas e diga se é oxítona, paroxítona ou proparoxítona.'], crase: ['🎯 A ou À?', 'Escolha: tem crase ou não?'] };

  const semAcento = s => s.normalize('NFD').replace(/[\u0301\u0302]/g, '').normalize('NFC');
  const temAcento = s => /[\u0301\u0302]/.test(s.normalize('NFD'));
  const tipoTonica = (sil, i) => (sil.length === 1 ? 'monossílaba' : ['oxítona', 'paroxítona', 'proparoxítona'][sil.length - 1 - i] || 'proparoxítona');

  let J = null;

  const temJogo = id => CURSO.disciplinas?.some(d => d.id === 'port' && d.temas.some(t => t.id === id)) && !!JOGOS_DO_TEMA[id];
  const botoes = id => (id ? JOGOS_DO_TEMA[id] : Object.keys(NOMES)).map(k =>
    `<button class="modo" style="--c:#0ea5e9" onclick="Oficina.iniciar('${k}')"><b>${NOMES[k][0]}</b><span>${NOMES[k][1]}</span></button>`).join('');

  const iniciar = tipo => {
    const base = tipo === 'crase' ? CRASE : PALAVRAS;
    J = { tipo, itens: UI.embaralhar(base).slice(0, RODADA), i: 0, pontos: 0, montadas: [] };
    passo();
  };

  const cabeca = () => `<div class="row"><b class="sp">${NOMES[J.tipo][0]}</b><span class="pill">${J.i + 1}/${J.itens.length} · ⭐ ${J.pontos}</span></div>`;

  const telas = {
    acento: ([sil]) => `<h3 class="ofq">Onde vai o acento?</h3><div class="ofsil">${sil.map((s, k) => `<button onclick="Oficina.acento(${k})">${esc(semAcento(s))}</button>`).join('<span>-</span>')}</div>
      <button class="btn gh full" onclick="Oficina.acento(-1)">Não leva acento</button>`,
    silabas: ([sil]) => {
      const ordem = J.montadas;
      const resto = J.embaralhadas.map((s, k) => [s, k]).filter(([, k]) => !ordem.includes(k));
      return `<h3 class="ofq">Monte a palavra</h3><div class="ofmontada">${ordem.map(k => esc(J.embaralhadas[k])).join('·') || '…'}</div>
        <div class="ofsil">${resto.map(([s, k]) => `<button onclick="Oficina.silaba(${k})">${esc(s)}</button>`).join('')}</div>
        ${ordem.length ? '<button class="btn gh full" onclick="Oficina.desfazer()">↩ Desfazer</button>' : ''}`;
    },
    crase: ([f, , ops]) => `<h3 class="ofq">${esc(f).replace('___', '<span class="lac">___</span>')}</h3><div class="ofsil">${ops.map(o => `<button onclick="Oficina.crase('${o}')">${esc(o)}</button>`).join('')}</div>`
  };

  const passo = () => {
    if (J.i >= J.itens.length) return fim();
    const it = J.itens[J.i];
    if (J.tipo === 'silabas') { J.montadas = []; J.embaralhadas = it[0].length > 1 ? UI.embaralhar(it[0]) : it[0]; }
    UI.modal(`<div class="oficina">${cabeca()}${telas[J.tipo](it)}<div id="offb"></div></div>`);
  };

  const mostrar = (certo, html) => {
    if (certo) { J.pontos++; UI.som('ok'); } else UI.som('no');
    document.querySelectorAll('.oficina .ofsil button, .oficina > .btn').forEach(b => { b.disabled = true; });
    document.getElementById('offb').innerHTML = `<div class="offb ${certo ? 'ok' : 'no'}">${certo ? '🎉 Acertou!' : '💡 Olha o certo:'} ${html}</div>
      <button class="btn full" onclick="Oficina.proximo()">Próximo ➜</button>`;
  };

  const palavraHtml = ([sil, ton, regra]) => `<div class="ofpal">${sil.join('')}</div><p class="small">${esc(sil.join('-'))} · ${tipoTonica(sil, ton)}</p><p>${esc(regra)}</p>`;

  const acento = k => {
    const it = J.itens[J.i];
    const certa = it[0].findIndex(temAcento);
    mostrar(k === certa, palavraHtml(it));
  };

  const silaba = k => {
    J.montadas = [...J.montadas, k];
    const it = J.itens[J.i];
    if (J.montadas.length < it[0].length) return passo2();
    const certo = J.montadas.map(m => J.embaralhadas[m]).join('') === it[0].join('');
    if (!certo) return mostrar(false, palavraHtml(it));
    document.getElementById('modal').querySelector('.oficina').innerHTML = `${cabeca()}<div class="ofpal">${it[0].join('')}</div><h3 class="ofq">Ela é…</h3>
      <div class="ofsil">${['oxítona', 'paroxítona', 'proparoxítona'].map(o => `<button onclick="Oficina.tonica('${o}')">${o}</button>`).join('')}</div><div id="offb"></div>`;
  };

  const tonica = o => {
    const it = J.itens[J.i];
    const real = tipoTonica(it[0], it[1]);
    mostrar(o === real || (real === 'monossílaba' && o === 'oxítona'), palavraHtml(it));
  };

  const desfazer = () => { J.montadas = J.montadas.slice(0, -1); passo2(); };
  const passo2 = () => UI.modal(`<div class="oficina">${cabeca()}${telas.silabas(J.itens[J.i])}<div id="offb"></div></div>`);

  const crase = o => {
    const [f, r, , regra] = J.itens[J.i];
    mostrar(o === r, `<p class="ofq">${esc(f).replace('___', `<b class="lac">${esc(r)}</b>`)}</p><p>${esc(regra)}</p>`);
  };

  const proximo = () => { J.i++; passo(); };

  const fim = () => {
    const pct = Math.round((100 * J.pontos) / J.itens.length);
    Estado.ganharXP(J.pontos * 3);
    if (pct >= 75) UI.confete(60);
    UI.modal(`<div class="oficina" style="text-align:center"><div style="font-size:54px">${pct >= 75 ? '🏆' : pct >= 50 ? '💪' : '📚'}</div>
      <h2>${J.pontos}/${J.itens.length} certas</h2><p class="mut">+${J.pontos * 3} XP</p>
      <div class="row" style="margin-top:14px"><button class="btn gh sp" onclick="UI.fecharModal()">Sair</button><button class="btn sp" onclick="Oficina.iniciar('${J.tipo}')">Jogar de novo</button></div></div>`);
  };

  return { temJogo, botoes, iniciar, acento, silaba, tonica, desfazer, crase, proximo };
})();
