/* Desenhos de Caparaó, parte 1: Português, Raciocínio lógico e Informática. */
(() => {
  const { C, TEMA, svg, t, tl, atr, ret, seta, caixa, dente, chips, passos, vs } = Desenho;
  const D = window.DG;
  /* Linhas "etiqueta + texto". itens: [etiqueta, texto, cor] */
  const linhas = (itens, larg = 74) => {
    const h = Math.min(36, (184 - (itens.length - 1) * 7) / itens.length);
    return itens.map(([r, txt, cor], i) => {
      const y = 8 + i * (h + 7);
      return `${caixa(8, y, larg, h, r, cor, { i, fs: 's b' })}<g class="a-pop" ${atr(i)}>${t(larg + 18, y + h / 2 + 4, txt, 's b', 'start')}</g>`;
    }).join('');
  };
  Desenho.linhas = linhas;
  const circ = (x, y, r, cor, op = 0.35, i = 0) => `<g class="a-pop" ${atr(i)}><circle cx="${x}" cy="${y}" r="${r}" style="fill:${cor};fill-opacity:${op};stroke:${cor};stroke-width:2.5"/></g>`;
  const reta = (x1, y1, x2, y2, cor = C.K, w = 3) => `<path d="M${x1} ${y1}L${x2} ${y2}" style="stroke:${cor};stroke-width:${w};fill:none;stroke-linecap:round"/>`;

  /* ---------- Português ---------- */
  D.cpDiscursos = () => svg(linhas([['DIRETO', 'Ela disse: — Estou com dor.', C.B], ['INDIRETO', 'Ela disse que estava com dor.', C.T], ['LIVRE', 'Ela parou. Que dor! Não aguento.', C.P]])
    + caixa(8, 142, 304, 44, ['direto → indireto: verbo volta no tempo', 'estou → estava · hoje → naquele dia'], C.N, { i: 4, fs: 's' }), 'Os três discursos');
  D.cpTipoGenero = () => svg(vs({ t: '🧁 TIPO (molde)', cor: C.P, l: ['poucos', ['narrar, descrever'], ['dissertar, mandar'], 'é o jeito do texto'] }, { t: '🎂 GÊNERO (bolo)', cor: C.O, l: ['infinitos', 'carta, bula, notícia', 'ata, charge, post', 'é o texto pronto'] }), 'Tipo e gênero');
  D.cpVariacao = () => svg(chips([[['📍 LUGAR', 'diatópica · "trem"'], C.G], [['👥 GRUPO', 'diastrática · gíria'], C.B], [['🎩 SITUAÇÃO', 'diafásica · senhor/cê'], C.O], [['⏳ TEMPO', 'diacrônica · vosmecê'], C.P]]), 'As quatro variações da língua');
  D.cpClasses = () => svg(t(78, 20, '🔄 VARIAM (6)', 'b') + t(242, 20, '🔒 NÃO VARIAM (4)', 'b')
    + ['substantivo', 'adjetivo', 'artigo', 'numeral', 'pronome', 'verbo'].map((x, i) => caixa(8, 30 + i * 27, 140, 22, x, C.B, { i, fs: 's' })).join('')
    + ['advérbio', 'preposição', 'conjunção', 'interjeição'].map((x, i) => caixa(172, 30 + i * 27, 140, 22, x, C.O, { i: i + 6, fs: 's' })).join('')
    + tl(242, 158, ['não têm plural', 'nem feminino'], 's'), 'As dez classes de palavras');
  D.cpModos = () => svg(linhas([['INDICATIVO', 'CERTEZA: eu faço, eu fiz', C.G], ['SUBJUNTIVO', 'DÚVIDA: se eu fizesse', C.Y], ['IMPERATIVO', 'ORDEM: faça!', C.R]], 96)
    + caixa(8, 144, 148, 44, ['tivesse → faria'], C.P, { i: 4 }) + caixa(164, 144, 148, 44, ['tiver → farei'], C.T, { i: 5 }), 'Os três modos do verbo');
  D.cpVozes = () => svg(linhas([['ATIVA', 'O dentista tratou o dente.', C.B], ['PASSIVA', 'O dente foi tratado por ele.', C.P], ['PASSIVA SE', 'Trataram-se os dentes.', C.T], ['REFLEXIVA', 'Ele se cortou.', C.O]], 90), 'As vozes do verbo');

  /* ---------- Raciocínio lógico ---------- */
  D.cpNumeros = () => svg([['ℝ reais', C.P], ['ℚ racionais: frações', C.B], ['ℤ inteiros: −2, −1', C.T], ['ℕ naturais: 0, 1, 2', C.G]].map(([n, cor], i) =>
    `<g class="a-pop" ${atr(3 - i)}>${ret(8 + i * 14, 6 + i * 26, 220 - i * 28, 188 - i * 38, cor, 14)}${t(20 + i * 14, 24 + i * 26, n, 'w s b', 'start')}</g>`).join('')
    + caixa(236, 40, 76, 110, ['irracionais', '√2', 'π', 'só em ℝ'], C.O, { i: 5, fs: 's' }), 'Conjuntos numéricos dentro de conjuntos');
  D.cpFatores = () => svg([['360', '2'], ['180', '2'], ['90', '2'], ['45', '3'], ['15', '3'], ['5', '5'], ['1', '']].map(([a, b], i) =>
    `<g class="a-pop" ${atr(i)}>${t(70, 24 + i * 25, a, 'b', 'end')}${b ? t(92, 24 + i * 25, b, 'b', 'start') : ''}</g>`).join('') + reta(81, 10, 81, 180, C.R)
    + caixa(130, 24, 180, 44, '360 = 2³ × 3² × 5', C.B, { i: 7 }) + caixa(130, 82, 180, 58, ['divisores: some 1', '(3+1)×(2+1)×(1+1) = 24'], C.P, { i: 8, fs: 's' }), 'Fatoração do 360');
  D.cpMdcMmc = () => svg(vs({ t: '✂️ MDC', cor: C.B, l: ['cortar, repartir', 'kits iguais', 'só os COMUNS', 'MENOR expoente'] }, { t: '🚌 MMC', cor: C.O, l: ['encontrar de novo', 'ao mesmo tempo', 'TODOS os primos', 'MAIOR expoente'] }), 'MDC ou MMC');
  D.cpRegra3 = () => svg(vs({ t: '↗️↗️ DIRETA', cor: C.G, l: ['sobe um, sobe o outro', 'mais pão, mais farinha', 'multiplica em X'] }, { t: '↗️↘️ INVERSA', cor: C.R, l: ['sobe um, desce o outro', 'mais gente, menos dias', 'multiplica reto'] }), 'Regra de três direta e inversa');
  D.cpEquacao = () => svg(reta(60, 74, 260, 74, C.K, 5) + reta(160, 74, 160, 150, C.K, 6) + `<path d="M130 152h60l-14-14h-32z" style="fill:${C.K}"/>`
    + caixa(24, 34, 100, 34, '3x − 5', C.B) + caixa(196, 34, 100, 34, '16', C.O, { i: 1 }) + t(160, 26, '=', 'b')
    + caixa(8, 160, 96, 32, '3x − 5 = 16', C.N, { i: 2, fs: 's' }) + caixa(112, 160, 96, 32, '3x = 21', C.P, { i: 3, fs: 's' }) + caixa(216, 160, 96, 32, 'x = 7 ✅', C.G, { i: 4, fs: 's' }), 'Equação como balança');
  D.cpSistema = () => svg(caixa(8, 10, 148, 42, ['🚗 + 🏍️ = 30', 'c + m = 30'], C.B) + caixa(164, 10, 148, 42, ['rodas = 100', '4c + 2m = 100'], C.P, { i: 1 })
    + caixa(40, 72, 240, 32, 'dobre a 1ª: 2c + 2m = 60', C.T, { i: 2 }) + caixa(40, 114, 240, 32, 'subtraia: 2c = 40', C.O, { i: 3 }) + caixa(40, 156, 240, 34, '20 carros e 10 motos ✅', C.G, { i: 4 }), 'Sistema de equações');
  D.cpFuncao = () => svg(reta(40, 170, 300, 170) + reta(40, 170, 40, 14) + reta(40, 130, 280, 34, C.B, 5)
    + `<circle class="a-pulse" cx="40" cy="130" r="7" style="fill:${C.O}"/>` + tl(52, 146, ['b = bandeirada'], 's b', 'start') + tl(200, 104, ['a = preço do km', '(sobe a cada passo)'], 's b')
    + t(290, 188, 'km', 's') + t(18, 22, 'R$', 's') + caixa(60, 14, 130, 30, 'f(x) = a·x + b', C.P, { i: 2 }), 'Função do primeiro grau');
  D.cpDomino = () => svg([0, 1, 2].map(i => `<g class="a-pop" ${atr(i)}><rect x="${30 + i * 56}" y="12" width="26" height="62" rx="5" transform="rotate(${18 - i * 6} ${43 + i * 56} 74)" style="fill:${[C.B, C.P, C.T][i]}"/>${t(46 + i * 56, 48, 'ABC'[i], 'w b')}</g>`).join('')
    + tl(250, 36, ['caiu A,', 'cai tudo'], 's b')
    + chips([[['aconteceu p', '✅ conclui q'], C.G], [['não aconteceu q', '✅ conclui não p'], C.G], [['aconteceu q', '❌ nada'], C.R], [['não aconteceu p', '❌ nada'], C.R]], { topo: 82 }), 'Se p, então q');
  D.cpVenn = () => svg(circ(118, 84, 62, C.B) + circ(196, 84, 62, C.O, 0.35, 1) + t(90, 82, '1 · 2', 'b') + t(157, 88, '3', 'b') + t(224, 88, '4', 'b') + t(72, 22, 'A', 'b') + t(244, 22, 'B', 'b')
    + caixa(8, 156, 96, 36, ['união', '1 2 3 4'], C.P, { i: 2, fs: 's' }) + caixa(112, 156, 96, 36, ['interseção', '3'], C.G, { i: 3, fs: 's' }) + caixa(216, 156, 96, 36, ['A − B', '1 2'], C.B, { i: 4, fs: 's' }), 'Operações com conjuntos');
  D.cpPertence = () => svg(vs({ t: '∈ PERTENCE', cor: C.B, l: ['elemento → conjunto', '2 ∈ {1, 2, 3}', 'bala dentro do pote'] }, { t: '⊂ ESTÁ CONTIDO', cor: C.P, l: ['conjunto → conjunto', '{2} ⊂ {1, 2, 3}', 'pote dentro do pote'] }), 'Pertence e está contido');
  D.cpDiagramas = () => svg(circ(56, 70, 46, C.G) + circ(56, 82, 24, C.B, 0.7, 1) + t(56, 44, 'B', 'b') + t(56, 87, 'A', 'w b')
    + circ(142, 70, 34, C.B, 0.35, 2) + circ(180, 70, 34, C.O, 0.35, 3) + t(161, 75, '★', 'b') + circ(250, 48, 25, C.B, 0.5, 4) + circ(278, 102, 25, C.R, 0.5, 5)
    + caixa(8, 150, 96, 38, ['TODO A é B'], C.G, { i: 1, fs: 's' }) + caixa(112, 150, 96, 38, ['ALGUM A é B'], C.O, { i: 3, fs: 's' }) + caixa(216, 150, 96, 38, ['NENHUM A é B'], C.R, { i: 5, fs: 's' }), 'Todo, algum e nenhum');
  D.cpSequencia = () => svg(linhas([['PA', '3, 7, 11, 15 → soma 4', C.B], ['PG', '2, 6, 18, 54 → vezes 3', C.P], ['CRESCE', '2, 3, 5, 8, 12 → +1 +2 +3 +4', C.T], ['QUADRADO', '1, 4, 9, 16 → 1² 2² 3² 4²', C.O]], 82), 'Tipos de sequência');
  D.cpCiclo = () => svg('▲●■▲●■▲●'.split('').map((f, i) => `<g class="a-pop" ${atr(i)}>${ret(10 + i * 38, 14, 34, 40, [C.B, C.O, C.G][i % 3], 8)}${t(27 + i * 38, 40, f, 'w b')}</g>`).join('')
    + caixa(8, 76, 304, 40, '50ª figura: 50 = 3 × 16 + 2', C.P, { i: 8 }) + caixa(8, 126, 148, 60, ['resto 2', '→ 2ª figura: ●'], C.O, { i: 9 }) + caixa(164, 126, 148, 60, ['resto 0', '→ última: ■'], C.G, { i: 10 }), 'O resto diz a posição');
  D.cpMentira = () => svg([['Ana', '"Foi o Beto"', C.B], ['Beto', '"Não fui eu"', C.O], ['Carla', '"Não fui eu"', C.P]].map(([n, f, cor], i) => `<g class="a-pop" ${atr(i)}><circle cx="${58 + i * 102}" cy="34" r="22" style="fill:${cor}"/>${t(58 + i * 102, 39, n, 'w s b')}${t(58 + i * 102, 74, f, 's b')}</g>`).join('')
    + `<path d="M58 84V98H160V84" class="ar"/>` + caixa(8, 108, 204, 36, ['frases contrárias:', 'uma é verdade, a outra mentira'], C.N, { i: 3, fs: 's' }) + caixa(220, 108, 92, 36, 'Carla mentiu', C.R, { i: 4, fs: 's' }) + caixa(8, 154, 304, 36, 'só um disse a verdade → foi a Carla', C.G, { i: 5 }), 'Quem está mentindo');
  D.cpArvore = () => svg([0, 1, 2].map(i => {
    const y = 34 + i * 60; const f = [y - 14, y + 14];
    return `${reta(40, 94, 104, y)}${f.map(z => reta(132, y, 196, z)).join('')}${caixa(98, y - 13, 38, 26, '👕', [C.B, C.P, C.T][i], { i })}${f.map(z => caixa(192, z - 11, 34, 22, '👖', C.O, { i: i + 3 })).join('')}`;
  }).join('') + `<circle cx="34" cy="94" r="12" style="fill:${C.Y}"/>` + tl(274, 80, ['3 × 2 = 6', 'caminhos', '× 2 sapatos', '= 12'], 's b'), 'Árvore de possibilidades');
  D.cpDado = () => svg([1, 2, 3, 4, 5, 6].map((n, i) => caixa(10 + i * 51, 14, 44, 44, String(n), n % 2 ? C.K : C.G, { i })).join('')
    + caixa(30, 78, 120, 40, ['o que eu quero', '3 pares'], C.G, { i: 6, fs: 's' }) + reta(30, 126, 150, 126, C.N, 4) + caixa(30, 134, 120, 40, ['tudo que pode', '6 faces'], C.K, { i: 7, fs: 's' })
    + t(178, 132, '=', 'b') + caixa(200, 96, 104, 60, ['3/6 = 1/2', '50%'], C.P, { i: 8 }), 'Probabilidade no dado');

  /* ---------- Informática ---------- */
  D.cpPastas = () => svg(linhas([['💻 C:', 'o armário (unidade)', C.N], ['📁 Pacientes', 'a gaveta (pasta)', C.B], ['📁 Ana', 'gaveta dentro da gaveta (subpasta)', C.T], ['📄 ficha.docx', 'o papel: nome + extensão', C.O]], 100), 'Pastas e arquivos');
  D.cpArrastar = () => svg(caixa(8, 14, 148, 70, ['📁 C: → 📁 C:', 'mesma unidade', 'MOVE'], C.B) + caixa(164, 14, 148, 70, ['📁 C: → 🔌 E:', 'outra unidade', 'COPIA'], C.O, { i: 1 })
    + chips([[['CTRL', 'sempre copia'], C.G], [['SHIFT', 'sempre move'], C.P], [['DELETE', 'vai para a Lixeira'], C.K], [['SHIFT + DELETE', 'apaga de vez'], C.R]], { topo: 86 }), 'Arrastar arquivos');
  D.cpPares = () => svg(linhas([['Word', 'Google Documentos', C.B], ['Excel', 'Google Planilhas', C.G], ['PowerPoint', 'Google Apresentações', C.O], ['Teams', 'Google Meet e Chat', C.P], ['OneDrive', 'Google Drive', C.T]], 96), 'Pares da Microsoft e do Google');
  D.cpExcel = () => svg([0, 1, 2, 3].map(l => [0, 1, 2].map(c => {
    const v = [['', 'A', 'B'], ['1', '10', '5'], ['2', '20', '5'], ['3', '30', '']][l][c], topo = !l || !c;
    return `<g>${ret(10 + c * 50, 12 + l * 34, 48, 32, topo ? C.K : (l === 3 && c === 1 ? C.G : C.B), 4)}${t(34 + c * 50, 33 + l * 34, v, 'w b')}</g>`;
  }).join('')).join('') + caixa(172, 14, 140, 34, '=SOMA(A1:A2)', C.G, { i: 1 }) + caixa(172, 58, 140, 36, [': = ATÉ', 'A1:A9'], C.P, { i: 2, fs: 's' }) + caixa(172, 104, 140, 36, ['; = E', 'A1;A9'], C.O, { i: 3, fs: 's' })
    + caixa(10, 158, 302, 32, 'toda fórmula começa com =', C.N, { i: 4 }), 'Excel');
  D.cpCifrao = () => svg(linhas([['A1', 'tudo anda ao copiar', C.K], ['$A1', '🔒 coluna presa, linha anda', C.B], ['A$1', '🔒 linha presa, coluna anda', C.O], ['$A$1', '🔒🔒 nada anda', C.R]], 74), 'O cifrão do Excel');
  D.cpCozinha = () => svg(chips([[['👨‍🍳 CPU', 'o cozinheiro'], C.R], [['🥣 RAM', 'bancada: some ao desligar'], C.B], [['🧊 SSD / HD', 'a despensa: guarda'], C.T], [['🍽️ Placa-mãe', 'a cozinha que liga tudo'], C.P], [['⌨️ Entrada', 'teclado, mouse, scanner'], C.O], [['🖨️ Saída', 'monitor, impressora'], C.G]].map(([l, c]) => [l, c]), { cols: 2 }).replace(/tx w "/g, 'tx w s"'), 'O computador é uma cozinha');
  D.cpNuvem = () => svg(`<path class="a-pulse" d="M96 84a30 30 0 0 1 8-58 44 44 0 0 1 84-6 34 34 0 0 1 34 64z" style="fill:${C.B}"/>${tl(160, 52, ['☁️ computador', 'dos outros'], 'w b')}`
    + [['💻', 50], ['📱', 160], ['🖥️', 270]].map(([e, x], i) => `${seta(x, 122, 160 + (x - 160) * 0.4, 92)}${t(x, 142, e, 'b')}`).join('')
    + caixa(8, 156, 96, 36, ['IaaS', 'infraestrutura'], C.T, { i: 1, fs: 's' }) + caixa(112, 156, 96, 36, ['PaaS', 'plataforma'], C.P, { i: 2, fs: 's' }) + caixa(216, 156, 96, 36, ['SaaS', 'programa pronto'], C.O, { i: 3, fs: 's' }), 'Computação em nuvem');
  D.cpIA = () => svg(passos([['📚', 'muitos', 'exemplos'], ['🧠', 'aprende', 'o padrão'], ['💬', 'você', 'pede'], ['🎲', 'responde o', 'provável']], C.P) + caixa(8, 10, 304, 40, 'IA não "sabe": ela calcula o mais provável', C.N) + t(160, 184, '⚠️ pode inventar: sempre confira', 's b'), 'Como a IA funciona');
  D.cpBanco = () => svg(['CPF 🔑', 'Nome', 'Cidade'].map((x, c) => caixa(10 + c * 68, 12, 64, 26, x, C.P, { i: c, fs: 's' })).join('')
    + [['111', 'Ana', 'Caparaó'], ['222', 'Beto', 'Lajinha'], ['333', 'Carla', 'Ibatiba']].map((l, i) => l.map((x, c) => caixa(10 + c * 68, 44 + i * 30, 64, 26, x, i === 1 ? C.O : C.B, { i: i + 3, fs: 's' })).join('')).join('')
    + tl(264, 26, ['← CAMPO', '(coluna)'], 's b') + tl(264, 88, ['← REGISTRO', '(linha)'], 's b') + caixa(8, 144, 304, 44, ['🔑 chave primária: não repete', 'SQL é a língua para perguntar ao banco'], C.N, { i: 7, fs: 's' }), 'Tabela de um banco de dados');
})();
