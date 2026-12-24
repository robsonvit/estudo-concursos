/* Editais: mini resumo que abre com um toque, prazos e lista por tipo de cargo. Dados em dados/editais.js. */
const Editais = (() => {
  const { esc } = Visual;
  const DIA_MS = 864e5;
  const PRAZO_CURTO = 7; // dias: a partir daqui o prazo fica vermelho
  const GRUPOS = [['todos', '📋 Todos'], ['dentista', '🦷 Dentista'], ['superior', '🎓 Nível superior'], ['policial', '🚔 Policial'], ['militar', '⚓ Militar']];
  const ORDEM = { aberta: 0, breve: 1, previsto: 2, fechada: 3 };
  const FONTES = { edital: '✅ Conferido no edital.', lista: '⚠️ Dados de site que resume editais. Confirme no edital antes de pagar.', noticia: '📰 Dados de notícia. Mudam quando o edital sair.' };

  const lista = () => window.EDITAIS?.lista || [];
  const achar = id => lista().find(e => e.id === id);
  const doCurso = () => lista().find(e => e.curso === CURSO.id);
  /* Serve para quem estuda este concurso: usa este conteúdo ou é outro concurso do app para o mesmo cargo. */
  const serve = e => e.estudo === CURSO.id || (!!e.curso && e.grupo === doCurso()?.grupo);
  const temNoApp = e => !!e.curso && e.curso !== CURSO.id && Conteudo.lista.some(c => c.id === e.curso);
  const data = iso => iso.split('-').reverse().join('/');
  const diasAte = iso => Math.round((new Date(`${iso}T12:00`) - new Date(`${Estado.hoje()}T12:00`)) / DIA_MS);
  const emDias = n => (n === 0 ? 'hoje' : n === 1 ? 'amanhã' : `em ${n} dias`);

  const situacao = e => {
    if (!e.insc) return { k: 'previsto', t: '⏳ Sem edital aberto', n: Infinity };
    const [abre, fecha] = e.insc.map(diasAte);
    if (fecha < 0) return { k: 'fechada', t: '🔒 Inscrição encerrada', n: Infinity };
    if (abre > 0) return { k: 'breve', t: `📅 Abre ${emDias(abre)}`, n: abre };
    return { k: 'aberta', t: `✍️ Fecha ${emDias(fecha)}`, n: fecha };
  };
  const ordenar = l => [...l].sort((a, b) => {
    const x = situacao(a), y = situacao(b);
    return ORDEM[x.k] - ORDEM[y.k] || (x.n === y.n ? 0 : x.n - y.n);
  });
  const abertos = () => ordenar(lista()).filter(e => situacao(e).k === 'aberta');

  /* ---------- resumo de um edital ---------- */
  const linha = (ic, nome, valor) => (valor ? `<div class="ed-l"><span>${ic}</span><div><small>${nome}</small><b>${valor}</b></div></div>` : '');
  const provas = m => `<div class="ed-mat">${m.map(([nome, n, peso]) => `<div><b>${n}</b><span>${esc(nome)}</span><small>peso ${peso}</small></div>`).join('')}</div>`;
  const outros = l => `<p class="small" style="margin-top:14px"><b>Outros cargos que você pode fazer:</b></p>${l.map(([nome, sal, obs]) => `<div class="ed-l"><span>📄</span><div><b>${esc(nome)}: ${esc(sal)}</b><small>${esc(obs)}</small></div></div>`).join('')}`;
  const link = (url, texto) => (url ? `<a class="btn gh" target="_blank" rel="noopener" href="${esc(url)}">${texto}</a>` : '');

  const botaoData = e => {
    if (temNoApp(e)) return `<button class="btn full" style="margin-top:12px" onclick="Conteudo.trocar('${e.curso}')">🎯 Estudar para este concurso</button>`;
    if (!e.prova || e.estudo !== CURSO.id || diasAte(e.prova) < 0) return '';
    if (Estado.get().dataProva === e.prova) return '<p class="small done" style="margin-top:12px">✔ A contagem do app usa esta data</p>';
    return `<button class="btn full" style="margin-top:12px" onclick="Editais.usarData('${e.id}')">📅 Contar os dias até esta prova</button>`;
  };

  const corpo = e => `<div class="ed-corpo">
    ${e.previsto ? `<div class="tip"><span>⏳</span><div>${esc(e.previsto)}</div></div>` : ''}
    ${linha('✍️', 'Inscrição', e.insc && `${data(e.insc[0])} a ${data(e.insc[1])}${e.hora ? `<small>${esc(e.hora)}</small>` : ''}`)}
    ${linha('💳', 'Taxa', e.taxa ? `${esc(e.taxa)}${e.pagar ? `<small>pagar até ${data(e.pagar)}</small>` : ''}` : e.insc && 'Ver no edital')}
    ${linha('🙋', 'Pedir isenção da taxa', e.isencao && esc(e.isencao))}
    ${linha('📅', 'Prova', e.prova ? `${data(e.prova)}${e.turno ? `<small>${esc(e.turno)}</small>` : ''}` : e.insc && 'Data ainda não informada')}
    ${linha('📍', 'Local da prova', e.local ? esc(e.local) : e.insc && 'A banca divulga antes da prova')}
    ${linha('💰', 'Salário', e.sal ? `${esc(e.sal)}${e.extra ? `<small>${esc(e.extra)}</small>` : ''}` : e.insc && 'Ver no edital')}
    ${linha('🪑', 'Vagas', [e.vagas, e.jornada && `${e.jornada} por semana`].filter(Boolean).map(esc).join(' · '))}
    ${linha('🎓', 'Exige', e.req && esc(e.req))}
    ${linha('🏛️', 'Banca', e.banca && esc(e.banca))}
    ${e.materias ? `<p class="small" style="margin-top:14px"><b>O que cai (questões):</b></p>${provas(e.materias)}` : ''}
    ${e.regra ? `<p class="small mut" style="margin-top:10px">${esc(e.regra)}</p>` : ''}
    ${e.outros ? outros(e.outros) : ''}
    ${(e.dicas || []).map(d => `<div class="tip mac"><span>💡</span><div>${esc(d)}</div></div>`).join('')}
    ${botaoData(e)}
    <div class="ed-links">${link(e.edital, '📄 Edital')}${link(e.site, '✍️ Site da banca')}${link(e.fonte, '🔎 Fonte')}</div>
    <p class="small mut" style="margin-top:10px">${FONTES[e.conf]} Visto em ${data(window.EDITAIS.atualizado)}.</p></div>`;

  const cartao = (e, aberto = false) => {
    const s = situacao(e), curto = s.k === 'aberta' && s.n <= PRAZO_CURTO;
    return `<details class="card edital ${s.k}" id="ed-${e.id}" ${aberto ? 'open' : ''}><summary>
      <div class="sp"><h3>${esc(e.orgao)}</h3><div class="small mut">${esc(e.cargo)}${e.km ? ` · ~${e.km} km` : ''}</div>
      <div class="causas"><span class="pill ed-s ${curto ? 'curto' : ''}">${s.t}</span>${e.sal ? `<span class="pill">💰 ${esc(e.sal)}</span>` : ''}</div></div><i>›</i></summary>${corpo(e)}</details>`;
  };

  /* ---------- tela com todos ---------- */
  const tela = ({ grupo = 'todos', abrir = null } = {}) => {
    const l = ordenar(lista().filter(e => grupo === 'todos' || e.grupo === grupo));
    return `<div class="top"><button class="back" onclick="Nav.voltar()" aria-label="Voltar">←</button><h1>📋 Editais para você</h1></div>
      <div class="stack"><div class="card"><p class="small">Só cargos em que você se enquadra. Toque para abrir o resumo. Quem fecha antes aparece primeiro.</p>
        <p class="small mut" style="margin-top:6px">Atualizado em ${data(window.EDITAIS.atualizado)}. Distância em linha reta desde Lajinha. Para atualizar, peça ao Claude.</p></div>
      <div class="tabs">${GRUPOS.map(([k, t]) => `<button class="${k === grupo ? 'on' : ''}" onclick="Nav.ir('editais',{grupo:'${k}'},false)">${t}</button>`).join('')}</div>
      ${l.map(e => cartao(e, e.id === abrir)).join('')}</div>`;
  };
  const depois = ({ abrir } = {}) => { if (abrir) document.getElementById(`ed-${abrir}`)?.scrollIntoView({ block: 'start' }); };

  /* ---------- pedaços usados em Hoje e Perfil ---------- */
  const doPerfil = () => {
    const atual = doCurso(), destaque = lista().find(e => e.destaque && e.id !== atual?.id && serve(e) && situacao(e).k !== 'fechada');
    return `<p class="small" style="margin:14px 0 8px"><b>📋 Resumo do edital</b> <span class="mut">(toque para abrir)</span></p>
      ${atual ? cartao(atual) : ''}${destaque ? cartao(destaque) : ''}
      <button class="btn full" style="margin-top:12px" onclick="Nav.ir('editais')">📋 Ver todos os editais (${lista().length})</button>`;
  };
  const doHoje = () => {
    const l = abertos(), [e] = l;
    const frase = e ? `${l.length} com inscrição aberta. Próximo prazo: ${esc(e.orgao.replace(/^(Prefeitura|Câmara) de /, ''))}, ${data(e.insc[1]).slice(0, 5)}` : 'Datas, taxa, salário e local de prova';
    return `<button class="item" onclick="Nav.ir('editais')"><div class="ic">📋</div><div class="sp"><h3>Editais para você</h3><div class="small mut">${frase}</div></div>${e && situacao(e).n <= PRAZO_CURTO ? '<span class="pill ed-s curto">⏰</span>' : '›'}</button>`;
  };
  /* A contagem aponta para outro concurso? Diz qual é (só quando a data bate com um único edital). */
  const nomeDaData = iso => {
    const l = lista().filter(e => e.prova === iso && serve(e));
    return l.length === 1 ? l[0].orgao.replace(/^Prefeitura de /, '') : '';
  };
  const usarData = id => {
    const e = achar(id);
    if (!e?.prova) return;
    Estado.set({ dataProva: e.prova, dataProvaT: Date.now() });
    UI.toast(`📅 Contando até ${data(e.prova)}`);
    Nav.recarregar();
  };

  return { tela, depois, doPerfil, doHoje, nomeDaData, usarData, situacao, ordenar, abertos, lista };
})();
