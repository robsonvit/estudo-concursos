/* Desenhos de Português e SUS. Cada um devolve um SVG 320×200. */
(() => {
  const { C, TEMA, svg, t, tl, atr, ret, seta, caixa, chips, passos, escada, vs } = Desenho;
  const D = window.DG;

  /* ================= PORTUGUÊS ================= */
  D.alvo = () => svg(`
    <circle cx="105" cy="105" r="78" class="fc" opacity=".16"/><circle cx="105" cy="105" r="78" class="sc"/>
    ${t(105, 44, 'O TEXTO', 'b cc')}
    <path d="M105 105L170 62A78 78 0 0 1 183 105Z" style="fill:${C.Y}" class="a-pulse"/>
    <g class="a-pulse"><circle cx="92" cy="112" r="11" style="fill:${C.G}"/></g>${t(92, 145, '✓ conclusão', 'b')}
    ${t(258, 92, 'redução', 'b')}${t(258, 106, '(só um pedaço)', 's m')}
    <path d="M175 52 Q215 20 245 28" class="ar dash"/>
    <g class="a-float"><circle cx="262" cy="34" r="11" style="fill:${C.R}"/></g>${t(262, 60, 'extrapolação', 'b')}
    <g class="a-float" style="animation-delay:.8s"><circle cx="262" cy="150" r="11" style="fill:${C.P}"/>${t(262, 155, '≠', 'w b')}</g>${t(262, 180, 'contradição', 'b')}`, 'Alvo: a resposta certa fica dentro do texto');

  D.tipos = () => svg(chips([
    [['📖 Narrativo', 'fatos no tempo'], C.B], [['🖼️ Descritivo', 'características'], C.T],
    [['🗣️ Dissertativo', 'defende opinião'], C.P], [['📰 Expositivo', 'informa'], C.O],
    [['💊 Injuntivo', 'instrui: bula, receita'], C.R], [['🔙 anáfora / catáfora 🔜', 'retoma / antecipa'], C.N]]), 'Tipos de texto');

  D.figuras = () => svg(chips([
    [['Metáfora', '"Ele é um leão"'], C.P], [['Metonímia', '"Li Machado"'], C.B],
    [['Hipérbole', '"Morri de rir"'], C.R], [['Eufemismo', '"Ele partiu"'], C.T],
    [['Antítese', '"riso × choro"'], C.O], [['Prosopopeia', '"O sol sorriu"'], C.Pk]]), 'Figuras de linguagem');

  D.haver = () => svg(`
    ${caixa(20, 18, 220, 46, 'Havia muitos pacientes', TEMA, { i: 0 })}
    <g class="a-pulse"><circle cx="270" cy="41" r="20" style="fill:${C.Y}"/>${t(270, 47, '1', 'g')}</g>
    <g class="a-float">${t(130, 100, '⇅', 'g cc')}</g>${t(200, 97, 'troque por EXISTIR', 's m')}
    ${caixa(20, 120, 220, 46, 'Existiam muitos pacientes', C.N, { i: 1 })}
    <g class="a-pulse" style="animation-delay:.8s"><circle cx="270" cy="143" r="20" style="fill:${C.G}"/>${t(270, 149, '+', 'g w')}</g>
    ${t(160, 190, 'Faz dois anos · Deve haver vagas · Houve problemas', 's b')}`, 'Haver no sentido de existir fica no singular');

  D.meio = () => svg(vs(
    { t: 'MEIO', cor: C.B, l: ['= um pouco', 'NÃO varia', ['"meio cansada"'], ['Menos: nunca varia']] },
    { t: 'MEIA', cor: C.Pk, l: ['= metade', 'VARIA', ['"meia hora"'], ['Anexas, obrigada']] }), 'Meio e meia');

  D.crase = () => svg(`
    <g class="a-juntae">${t(70, 70, 'a', 'g cc')}</g>${t(70, 92, 'preposição', 's')}
    ${t(120, 70, '+', 'g')}
    <g class="a-juntad">${t(170, 70, 'a', 'g', 'middle')}</g>${t(170, 92, 'artigo', 's')}
    ${t(210, 70, '=', 'g')}<g class="a-pulse"><circle cx="262" cy="62" r="28" class="fc"/>${t(262, 72, 'à', 'g w')}</g>
    ${caixa(14, 120, 130, 40, 'à clínica', TEMA, { i: 1 })}
    <g class="a-float">${t(160, 146, '⇄', 'g')}</g>
    ${caixa(176, 120, 130, 40, 'ao consultório', C.N, { i: 2 })}
    ${t(160, 186, 'troque por masculino: deu AO, tem crase', 'b')}`, 'Crase: preposição a mais artigo a');

  D.semcrase = () => svg(`
    ${ret(18, 10, 64, 180, C.N, 18)}
    ${[[C.G, 45], [C.Y, 100], [C.R, 155]].map(([c, y], i) => `<circle cx="50" cy="${y}" r="22" style="fill:${c}" class="a-pisca" ${atr(i, 0.6)}/>`).join('')}
    ${tl(96, 38, ['OBRIGATÓRIA', 'às 8h · às vezes · à noite', 'à medida que · à milanesa'], 's', 'start')}
    ${tl(96, 93, ['FACULTATIVA', 'possessivo: à/a minha', 'nome de mulher · depois de até'], 's', 'start')}
    ${tl(96, 148, ['PROIBIDA', 'masculino · verbo · pronome', 'a + plural · cara a cara'], 's', 'start')}`, 'Semáforo da crase');

  D.cidade = () => svg(`
    ${caixa(10, 20, 300, 50, ['Volto DA Bahia', '→ Vou À Bahia ✓'], C.G, { i: 0 })}
    ${caixa(10, 84, 300, 50, ['Volto DE Lajinha', '→ Vou A Lajinha (sem crase)'], C.R, { i: 1 })}
    <g class="a-vai">${t(160, 168, '🚌', 'g')}</g>
    ${t(160, 192, 'Volto DA, crase HÁ · volto DE, crase pra quê?', 'b')}`, 'Crase com nomes de lugar');

  D.virgula = () => svg(`
    ${caixa(8, 40, 92, 44, 'SUJEITO', C.B, { i: 0 })}${caixa(114, 40, 92, 44, 'VERBO', C.P, { i: 1 })}${caixa(220, 40, 92, 44, 'COMPLEMENTO', C.T, { i: 2, fs: 's' })}
    ${t(107, 67, '❤', 'b')}${t(213, 67, '❤', 'b')}
    <g class="a-float">${t(107, 30, ',', 'g')}</g><g class="a-pulse"><circle cx="107" cy="22" r="15" fill="none" style="stroke:${C.R};stroke-width:3"/><path d="M96 33L118 11" style="stroke:${C.R};stroke-width:3"/></g>
    ${t(160, 112, 'vírgula NÃO separa sujeito de verbo', 'b')}
    ${caixa(40, 128, 240, 40, ['Doutor, entre.'], C.G, { i: 3 })}${t(160, 186, 'vocativo: vírgula SEMPRE ✓', 'b')}`, 'Sujeito e verbo não se separam por vírgula');

  D.restritiva = () => {
    const bonecos = (x, verdes) => [0, 1, 2, 3, 4].map(k => `<circle cx="${x + k * 24}" cy="120" r="9" style="fill:${k < verdes ? C.G : C.K}" class="a-pop" ${atr(k)}/>`).join('');
    return svg(`${caixa(8, 10, 146, 64, ['COM vírgula', 'explica: TODOS'], C.B, { i: 0 })}${caixa(166, 10, 146, 64, ['SEM vírgula', 'restringe: SÓ ALGUNS'], C.O, { i: 1 })}
      ${bonecos(33, 5)}${bonecos(191, 2)}
      ${tl(81, 158, ['"Os alunos, que', 'estudaram, passaram."'], 's')}${tl(239, 158, ['"Os alunos que', 'estudaram passaram."'], 's')}`, 'Oração explicativa e restritiva');
  };

  D.regencia = () => svg(`${[['ASSISTIR (ver)', 'ao filme'], ['ASPIRAR (desejar)', 'ao cargo'], ['VISAR (pretender)', 'ao sucesso']].map(([v, c], i) => `
    ${caixa(8, 14 + i * 62, 130, 44, v, TEMA, { i, fs: 's' })}<g class="a-pulse" ${atr(i)}><circle cx="168" cy="${36 + i * 62}" r="16" style="fill:${C.Y}"/>${t(168, 41 + i * 62, 'A', 'b')}</g>
    ${seta(186, 36 + i * 62, 204, 36 + i * 62)}${caixa(210, 14 + i * 62, 102, 44, c, C.N, { i: i + 0.5 })}`).join('')}`, 'Verbos que pedem a preposição A');

  D.preferir = () => svg(`
    ${caixa(8, 30, 100, 50, 'PREFIRO', TEMA, { i: 0 })}${caixa(118, 30, 60, 50, 'café', C.B, { i: 1 })}
    <g class="a-pulse"><circle cx="202" cy="55" r="18" style="fill:${C.Y}"/>${t(202, 61, 'a', 'g')}</g>${caixa(228, 30, 84, 50, 'chá', C.B, { i: 2 })}
    ${['mais', 'do que'].map((p, i) => `<g class="a-pop" ${atr(i + 3)}>${ret(40 + i * 130, 110, 110, 36, C.R)}${t(95 + i * 130, 133, p, 'w b')}<path d="M${46 + i * 130} 128H${144 + i * 130}" style="stroke:#fff;stroke-width:3"/></g>`).join('')}
    ${t(160, 180, 'Implicar = acarretar: "implica gastos" (sem EM)', 'b')}`, 'Preferir uma coisa a outra');

  D.conectivos = () => svg(chips([
    [['⛔ Oposição', 'mas, porém, contudo'], C.R], [['✅ Conclusão', 'logo, portanto'], C.G],
    [['💬 Explicação', 'porque, pois (antes)'], C.B], [['🤝 Concessão', 'embora, ainda que'], C.O],
    [['🔎 Causa', 'já que, visto que'], C.P], [['❓ Condição', 'se, caso, desde que'], C.T]]), 'Famílias de conectivos');

  D.pois = () => svg(`
    <g class="a-pulse"><circle cx="160" cy="62" r="34" class="fc"/>${t(160, 68, 'POIS', 'b w')}</g>
    ${seta(124, 62, 70, 62)}${seta(196, 62, 250, 62)}
    ${caixa(8, 92, 140, 60, ['ANTES do verbo', '= EXPLICA (porque)'], C.B, { i: 1, fs: 's' })}
    ${caixa(172, 92, 140, 60, ['DEPOIS do verbo', '= CONCLUI (portanto)'], C.G, { i: 2, fs: 's' })}
    ${t(160, 182, 'Embora + subjuntivo: "embora ESTEJA"', 'b')}`, 'Pois explicativo e conclusivo');

  D.silabas = () => {
    const linha = (y, sil, ton, rot, i) => sil.map((s, k) => `<g class="${k === ton ? 'a-pulse' : 'a-pop'}" ${atr(i + k * 0.3)}>${ret(10 + k * 52, y, 48, 40, k === ton ? 'var(--c)' : C.K, 8)}${t(34 + k * 52, y + 26, s, 'w b')}</g>`).join('') + tl(176, y + 15, rot, 's', 'start');
    return svg(`${linha(10, ['mé', 'di', 'co'], 0, ['PROPAROXÍTONA', 'sempre acentua'], 0)}
      ${linha(78, ['ca', 'rá', 'ter'], 1, ['PAROXÍTONA', 'termina em R, L, X...'], 1)}
      ${linha(146, ['so', 'fá'], 1, ['OXÍTONA', 'termina em A, E, O, EM'], 2)}`, 'Sílaba tônica');
  };

  D.acordo = () => svg(vs(
    { t: 'PERDERAM', cor: C.R, l: ['ideia · heroico', 'voo · enjoo', 'leem · creem', 'linguiça (sem trema)'] },
    { t: 'MANTIVERAM', cor: C.G, l: ['herói · papéis', 'pôde (passado)', 'pôr (verbo)', 'eles têm · vêm'] }), 'Acordo ortográfico');

  D.porques = () => svg(chips([
    [['Por que', '❓ pergunta / pelo qual'], C.B], [['Por quê', '⏹️ no fim da frase'], C.P],
    [['Porque', '💬 explicação'], C.G], [['Porquê', '📦 substantivo: "o porquê"'], C.O]]), 'Os quatro porquês');

  D.ima = () => svg(`
    <path d="M30 40 V110 A40 40 0 0 0 110 110 V40" fill="none" style="stroke:${C.R};stroke-width:22"/>
    ${ret(19, 30, 22, 18, C.K, 2)}${ret(99, 30, 22, 18, C.K, 2)}${t(70, 175, 'NÃO · QUE · QUEM', 'b')}
    ${t(70, 192, 'palavras-ímã', 's m')}
    <g class="a-puxa"><g>${ret(140, 60, 46, 34, C.P, 17)}${t(163, 82, 'me', 'w b')}</g></g>
    ${caixa(200, 56, 112, 42, 'entregaram', C.N, { cls: '' })}
    ${t(250, 130, 'Não me entregaram', 'b')}${t(250, 148, '= PRÓCLISE', 'b cc')}`, 'Palavra atrativa puxa o pronome');

  D.mesoclise = () => svg(chips([
    [['ÊNCLISE (depois)', 'início de frase: Entregaram-me'], C.B],
    [['MESÓCLISE (no meio)', 'futuro: Far-SE-á · Dir-TE-ia'], C.P],
    [['PRÓCLISE (antes)', 'com ímã: Não ME disseram'], C.G],
    [['PROIBIDO', '"Me ajuda" · particípio com ênclise'], C.R]], { cols: 1 }), 'Ênclise, mesóclise e próclise');

  /* ================= SUS ================= */
  D.pilares = () => svg(`
    <g class="a-pop"><path d="M10 52 L160 8 L310 52Z" class="fc"/>${tl(160, 32, ['Art. 196: direito de todos', 'e dever do Estado'], 'w s')}</g>
    ${[['D', ['Descentra-', 'lização'], C.B], ['I', ['Integrali-', 'dade'], C.G], ['P', ['Partici-', 'pação'], C.O]].map(([l, n, c], i) => `
      <g class="a-enche" ${atr(i + 1, 0.3)}>${ret(26 + i * 98, 60, 76, 104, c, 6)}${t(64 + i * 98, 104, l, 'g w')}${tl(64 + i * 98, 132, n, 'w s')}</g>`).join('')}
    ${ret(10, 168, 300, 26, C.N, 6)}${t(160, 186, 'rede regionalizada e hierarquizada', 'w s')}`, 'Pilares do SUS na Constituição');

  D.dip = () => svg(`${[['D', ['Descentralização', 'direção única', 'em cada esfera'], C.B], ['I', ['Atendimento integral', 'prevenção primeiro,', 'sem largar a assistência'], C.G], ['P', ['Participação', 'da comunidade'], C.O]].map(([l, n, c], i) => `
    <g class="a-pop" ${atr(i, 0.35)}><circle cx="${55 + i * 105}" cy="60" r="40" style="fill:${c}"/>${t(55 + i * 105, 72, l, 'g w')}</g>${tl(55 + i * 105, 128, n, 's')}`).join('')}`, 'Diretrizes do artigo 198: DIP');

  D.privado = () => svg(`
    ${caixa(10, 14, 180, 80, ['SUS', 'público'], TEMA, { i: 0, fs: 'b' })}
    ${caixa(200, 34, 110, 44, ['privado', 'COMPLEMENTAR'], C.N, { i: 1, cls: 'a-float', fs: 's' })}
    ${chips([['✓ preferência: filantrópicas', C.G], ['✗ subvenção a lucrativas', C.R], ['✗ comércio de órgãos e sangue', C.R]], { cols: 1, topo: 96 })}`, 'Setor privado no SUS');

  D.determinantes = () => {
    const itens = ['alimentação', 'moradia', 'saneamento', 'trabalho', 'renda', 'educação', 'transporte', 'lazer'];
    return svg(`${itens.map((s, i) => {
      const a = (i / itens.length) * Math.PI * 2 - Math.PI / 2, x = 160 + Math.cos(a) * 118, y = 100 + Math.sin(a) * 76;
      return `<path d="M160 100L${x.toFixed(0)} ${y.toFixed(0)}" class="ln dash"/><g class="a-pop" ${atr(i, 0.15)}>${ret(x - 38, y - 11, 76, 22, [C.B, C.G, C.T, C.O, C.Y, C.P, C.Pk, C.R][i], 11)}${t(x, y + 4, s, 'w s')}</g>`;
    }).join('')}<g class="a-pulse"><circle cx="160" cy="100" r="30" class="fc"/>${t(160, 105, 'SAÚDE', 'w b')}</g>`, 'Determinantes da saúde');
  };

  D.uie = () => svg(`
    <circle cx="82" cy="78" r="66" style="fill:${C.B}" opacity=".18"/><circle cx="238" cy="78" r="66" style="fill:${C.O}" opacity=".18"/>
    ${t(82, 26, 'Doutrinários', 'b')}${t(238, 26, 'Organizativos', 'b')}
    ${['U', 'I', 'E'].map((l, i) => `<g class="a-pop" ${atr(i)}><circle cx="${44 + i * 38}" cy="84" r="16" style="fill:${C.B}"/>${t(44 + i * 38, 90, l, 'w b')}</g>`).join('')}
    ${['D', 'R', 'H', 'P'].map((l, i) => `<g class="a-pop" ${atr(i + 3)}><circle cx="${187 + i * 34}" cy="84" r="15" style="fill:${C.O}"/>${t(187 + i * 34, 90, l, 'w b')}</g>`).join('')}
    ${tl(82, 166, ['"Uai, é!"', 'Universal · Integral · Equidade'], 's')}${tl(238, 166, ['"Doutor Reforma', 'Hospital Público"'], 's')}`, 'Princípios doutrinários e organizativos');

  D.vigilancias = () => svg(vs(
    { t: 'SANITÁRIA', cor: C.T, l: ['🏭 produtos', '💊 bens e serviços', 'riscos do', 'meio ambiente'] },
    { t: 'EPIDEMIOLÓGICA', cor: C.R, l: ['🦠 doenças', '📈 agravos', 'detectar mudanças', 'e recomendar controle'] }), 'Vigilância sanitária e epidemiológica');

  D.conferencia = () => svg(`
    ${ret(14, 14, 140, 150, C.P, 14)}${t(84, 38, 'CONFERÊNCIA', 'w b')}
    ${[0, 1, 2, 3].map(i => `<circle cx="${42 + i * 28}" cy="80" r="11" style="fill:${C.Y}" class="a-pop" ${atr(i, 0.4)}/>`).join('')}
    ${tl(84, 118, ['a cada 4 anos', 'avalia e PROPÕE'], 'w s')}
    ${ret(166, 14, 140, 150, C.N, 14)}${t(236, 38, 'CONSELHO', 'w b')}
    <g class="a-spin"><circle cx="236" cy="80" r="20" fill="none" style="stroke:${C.Y};stroke-width:4;stroke-dasharray:20 8"/></g>
    ${tl(236, 118, ['SEMPRE (permanente)', 'DELIBERA e fiscaliza'], 'w s')}
    ${t(160, 188, 'Con-FE-rência = 4 anos · Con-SE-lho = SEmpre', 'b')}`, 'Conferência e Conselho de Saúde');

  D.pizza = () => {
    const fatia = (cor, tam, ini, i) => `<circle cx="90" cy="100" r="50" fill="none" style="stroke:${cor};stroke-width:48;stroke-dasharray:${tam} 314;stroke-dashoffset:${-ini}" transform="rotate(-90 90 100)" class="a-pisca2" ${atr(i, 0.4)}/>`;
    return svg(`${fatia(C.G, 157, 0, 0)}${fatia(C.B, 78.5, 157, 1)}${fatia(C.O, 78.5, 235.5, 2)}
      ${[['50% usuários', C.G], ['25% trabalhadores', C.B], ['25% gestores e prestadores', C.O]].map(([s, c], i) => `<g class="a-pop" ${atr(i, 0.4)}>${ret(170, 50 + i * 36, 16, 16, c, 4)}${t(192, 63 + i * 36, s, 's', 'start')}</g>`).join('')}
      ${t(240, 172, 'metade usuário,', 'b')}${t(240, 188, 'metade o resto', 'b')}`, 'Composição do Conselho de Saúde');
  };

  D.fcprc = () => svg(`${['F', 'C', 'P', 'R', 'C'].map((l, i) => `<g class="a-pop" ${atr(i, 0.3)}><circle cx="${38 + i * 61}" cy="60" r="26" style="fill:${[C.B, C.G, C.P, C.O, C.T][i]}"/>${t(38 + i * 61, 68, l, 'g w')}</g>`).join('')}
    ${['Fundo', 'Conselho', 'Plano', 'Relatório', 'Contrapartida'].map((s, i) => t(38 + i * 61, 104, s, 's')).join('')}
    <g class="a-float">${t(160, 152, '💰 → município', 'g')}</g>${t(160, 186, 'sem os 5, o dinheiro não chega', 'b')}`, 'Requisitos para receber recursos');

  D.pupav = () => svg(chips([
    ['P · atenção Primária', C.B], ['U · Urgência e emergência', C.R], ['P · atenção Psicossocial', C.P],
    ['A · Ambulatorial especializada e hospitalar', C.O], ['V · Vigilância em saúde', C.G]], { cols: 1, titulo: 'Região de Saúde tem no mínimo: PUPA-V' }), 'Mínimo da Região de Saúde');

  D.portas = () => svg(`${[['🏡', 'Primária', C.G], ['🚑', 'Urgência', C.R], ['🧠', ['Psicos-', 'social'], C.P], ['🔓', ['Acesso', 'aberto'], C.B]].map(([ic, n, c], i) => `
    <g class="a-pop" ${atr(i, 0.3)}><path d="M${12 + i * 62} 150V48Q${40 + i * 62} 22 ${68 + i * 62} 48V150Z" style="fill:${c}"/>${t(40 + i * 62, 90, ic, 'g')}${tl(40 + i * 62, 122, Array.isArray(n) ? n : [n], 'w s')}</g>`).join('')}
    <g class="a-pulse"><path d="M262 150V48Q290 22 318 48V150Z" style="fill:${C.K}"/>${t(290, 90, '🏥', 'g')}${t(290, 122, 'Hospital', 'w s')}<path d="M262 48L318 150M318 48L262 150" style="stroke:${C.R};stroke-width:4"/></g>
    ${t(160, 182, 'Portas de Entrada (hospital NÃO é porta)', 'b')}`, 'Portas de entrada do SUS');

  D.piramide = () => svg(`
    ${[['CIT', 'União + estados + municípios', 300, C.R], ['CIB', 'estado + municípios', 230, C.O], ['CIR', 'região de saúde', 160, C.G]].map(([n, d, w, c], i) => `
      <g class="a-cresce" ${atr(i, 0.35)}>${ret(160 - w / 2, 12 + i * 60, w, 50, c, 10)}${t(160, 34 + i * 60, n, 'w b')}${t(160, 52 + i * 60, d, 'w s')}</g>`).join('')}
    ${t(160, 196, 'CIT = Tri (3 esferas) · CIB = Bi (2 esferas)', 's b')}`, 'Comissões Intergestores');

  D.ubs = () => svg(`
    <g class="a-pop"><path d="M90 80L160 30L230 80Z" class="fc"/><rect x="102" y="80" width="116" height="70" rx="4" style="fill:#fff;stroke:${C.K};stroke-width:2"/>
    ${ret(150, 92, 20, 44, C.R, 2)}${ret(138, 104, 44, 20, C.R, 2)}</g>
    ${[...Array(10)].map((_, i) => { const a = (i / 10) * Math.PI * 2, x = 160 + Math.cos(a) * 142, y = 100 + Math.sin(a) * 82; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="8" style="fill:${C.Y}" class="a-pop" ${atr(i, 0.12)}/>`; }).join('')}
    ${t(160, 170, 'eSF: 2.000 a 3.500 pessoas · ACS: até 750', 'b')}${t(160, 188, 'porta de entrada PREFERENCIAL', 's cc b')}`, 'Unidade de saúde da família');

  D.equipe = () => svg(chips([
    [['eSF', 'médico · enfermeiro · técnico · ACS'], C.G],
    [['eSB Modalidade I', 'CD + ASB ou TSB'], C.B],
    [['eSB Modalidade II', 'CD + TSB + ASB ou outro TSB'], C.P]], { cols: 1 }), 'Equipes da atenção básica');

  D.plic = () => svg(`${[['P', 'Primeiro contato', C.B], ['L', 'Longitudinalidade', C.G], ['I', 'Integralidade', C.O], ['C', 'Coordenação', C.P]].map(([l, n, c], i) => `
    <g class="a-pop" ${atr(i, 0.3)}>${ret(8 + (i % 2) * 156, 10 + Math.floor(i / 2) * 92, 148, 84, c, 16)}${t(32 + (i % 2) * 156, 64 + Math.floor(i / 2) * 92, l, 'g w')}${tl(96 + (i % 2) * 156, 50 + Math.floor(i / 2) * 92, n.split(' '), 'w s')}</g>`).join('')}`, 'Atributos da APS: PLIC');

  D.banheira = () => svg(`
    <path d="M20 20H70V34H58V44" fill="none" style="stroke:${C.K};stroke-width:8;stroke-linecap:round"/>
    ${[0, 1, 2].map(i => `<circle cx="58" cy="54" r="5" style="fill:${C.B}" class="a-gota" ${atr(i, 0.5)}/>`).join('')}
    ${tl(96, 24, ['torneira = INCIDÊNCIA', '(casos novos)'], 's', 'start')}
    <path d="M30 80V150Q30 170 50 170H230Q250 170 250 150V80" fill="none" style="stroke:${C.N};stroke-width:5"/>
    <g class="a-enche"><rect x="33" y="104" width="214" height="63" rx="6" style="fill:${C.B}" opacity=".55"/></g>
    ${t(140, 140, 'PREVALÊNCIA', 'b')}${t(140, 156, '(tudo o que está na banheira)', 's')}
    <path d="M250 160H280V176" fill="none" style="stroke:${C.K};stroke-width:6"/>
    ${[0, 1].map(i => `<circle cx="280" cy="182" r="4" style="fill:${C.B}" class="a-gota" ${atr(i, 0.7)}/>`).join('')}
    ${tl(296, 112, ['ralo:', 'cura ou', 'óbito'], 's b')}`, 'Banheira: incidência entra, prevalência acumula');

  D.epidemia = () => svg(chips([
    [['🏘️ Endemia', 'o esperado na região'], C.G], [['📈 Epidemia', 'acima do esperado'], C.O],
    [['📍 Surto', 'epidemia localizada'], C.R], [['🌍 Pandemia', 'vários continentes'], C.P]]), 'Endemia, epidemia, surto e pandemia');

  D.prevencao = () => svg(escada([
    ['1ª', 'promoção e proteção (flúor, selante)', C.G], ['2ª', 'diagnóstico e tratamento (restaurar)', C.Y],
    ['3ª', 'reabilitação: prótese', C.O], ['4ª', 'evitar excesso de intervenção', C.P]]), 'Níveis de prevenção');

  D.teste = () => svg(vs(
    { t: 'SENSIBILIDADE', cor: C.R, l: ['🤒 acerta os', 'DOENTES', 'poucos falsos', 'negativos'] },
    { t: 'ESPECIFICIDADE', cor: C.G, l: ['😊 acerta os', 'SADIOS', 'poucos falsos', 'positivos'] }), 'Sensibilidade e especificidade');
})();
