/* Desenhos de Odontologia. Cada um devolve um SVG 320×200. */
(() => {
  const { C, TEMA, svg, t, tl, atr, ret, seta, caixa, dente, chips, passos, escada, barras, vs } = Desenho;
  const D = window.DG;

  // Dente grande em corte (para polpa, lima, sonda, abscesso). dx desloca na horizontal.
  const denteCorte = (dx = 0, { polpa = '#fda4af', canal = false } = {}) => `<g transform="translate(${dx} 0)">
    <path d="M70 30Q110 5 150 30L146 90Q140 140 115 182Q110 188 105 182Q80 140 74 90Z" style="fill:#fffdf5;stroke:${C.K};stroke-width:2"/>
    <path d="M70 30Q110 5 150 30L148 58Q110 46 72 58Z" style="fill:#e0f2fe"/>
    <path d="M98 50Q110 40 122 50L118 100Q114 150 110 172Q106 150 102 100Z" style="fill:${canal ? '#fde68a' : polpa}"/></g>`;
  // Ponteiro que gira em volta de (cx, cy).
  const giro = (cx, cy, cls, dentro) => `<g class="${cls}" style="transform-box:view-box;transform-origin:${cx}px ${cy}px">${dentro}</g>`;

  D.tubete = () => svg(`
    <rect x="30" y="30" width="230" height="54" rx="12" style="fill:#f1f5f9;stroke:${C.K};stroke-width:2"/>
    <g class="a-cresce"><rect x="52" y="35" width="196" height="44" rx="8" class="fc" opacity=".7"/></g>
    ${ret(34, 34, 22, 46, C.N, 6)}${ret(258, 40, 26, 34, C.K, 6)}
    ${t(150, 64, '1,8 mL', 'b w')}
    ${t(160, 112, '% × 18 = mg no tubete', 'b')}
    ${[['2% → 36 mg', C.B], ['3% → 54 mg', C.P], ['4% → 72 mg', C.R]].map(([s, c], i) => caixa(8 + i * 104, 128, 96, 40, s, c, { i: i + 1, fs: 's' })).join('')}
    ${t(160, 192, '70 kg · lido 2%: 300 mg ÷ 36 = 8,3 tubetes', 's b')}`, 'Tubete anestésico de 1,8 mL');

  D.doses = () => svg(barras([
    ['Lidocaína', 300, '4,4 mg/kg · 300', C.B], ['Mepivacaína', 300, '4,4 mg/kg · 300', C.T],
    ['Articaína', 500, '7 mg/kg · 500', C.P], ['Prilocaína', 400, '6 mg/kg · 400', C.O], ['Bupivacaína', 90, '1,3 · 90', C.R]], 500), 'Doses máximas dos anestésicos');

  D.coracao = () => svg(`
    <g class="a-bate"><path d="M80 60C80 30 40 30 40 60C40 88 80 108 80 124C80 108 120 88 120 60C120 30 80 30 80 60Z" style="fill:${C.R}"/></g>
    ${tl(80, 150, ['CARDIOPATA', 'máx. 0,04 mg de epi', '≈ 2 tubetes 1:100.000'], 's b')}
    <g class="a-float">${t(240, 80, '🤰', 'g')}</g>
    ${tl(240, 120, ['GESTANTE', 'lidocaína 2%', '+ epi 1:100.000', 'evitar prilocaína', '+ felipressina'], 's b')}`, 'Anestesia no cardiopata e na gestante');

  D.keyes = () => svg(`
    <circle cx="125" cy="80" r="52" style="fill:${C.B}" opacity=".35"/><circle cx="195" cy="80" r="52" style="fill:${C.G}" opacity=".35"/><circle cx="160" cy="135" r="52" style="fill:${C.O}" opacity=".35"/>
    ${t(105, 62, 'hospedeiro', 's b')}${t(215, 62, 'microbiota', 's b')}${t(160, 170, 'dieta (açúcar)', 's b')}
    <g class="a-pulse">${t(160, 104, 'CÁRIE', 'b')}</g>
    ${giro(160, 100, 'a-spin', `<circle cx="160" cy="100" r="96" fill="none" style="stroke:${C.P};stroke-width:3;stroke-dasharray:10 10"/>`)}
    ${t(286, 22, '+ TEMPO', 'b')}${t(286, 36, '(Newbrun)', 's m')}`, 'Tríade de Keyes mais o tempo');

  D.stephan = () => svg(`
    <rect x="40" y="100" width="265" height="60" style="fill:${C.R}" opacity=".12"/>
    <path d="M40 20V160H305" class="ln"/>${t(26, 44, '7', 's')}${t(22, 104, '5,5', 's b')}${t(26, 164, '4', 's')}
    <path d="M40 100H305" style="stroke:${C.R};stroke-width:2;stroke-dasharray:6 5"/>${t(300, 116, 'pH crítico do esmalte', 's b', 'end')}
    <path id="cst" d="M40 40C60 40 70 132 92 132S180 60 260 42L305 40" class="sc"/>
    <circle r="7" style="fill:${C.Y};stroke:${C.N};stroke-width:2"><animateMotion dur="4s" repeatCount="indefinite" path="M40 40C60 40 70 132 92 132S180 60 260 42L305 40"/></circle>
    ${t(58, 30, '🍭 açúcar', 's b', 'start')}${t(120, 152, 'desmineraliza', 's b')}${t(196, 60, 'saliva volta o pH', 's')}${t(170, 186, 'tempo (30 a 60 min) →', 's m')}`, 'Curva de Stephan');

  D.pasta = () => {
    const escova = (x, r, rot, sub, i) => `<g class="a-pop" ${atr(i, 0.4)}>${ret(x, 70, 110, 14, C.K, 7)}${ret(x + 100, 56, 46, 26, C.B, 6)}<circle cx="${x + 123}" cy="${50 - r / 2}" r="${r}" style="fill:#fff;stroke:${C.T};stroke-width:2"/></g>${tl(x + 70, 112, [rot, sub], 's b')}`;
    return svg(`${escova(6, 4, 'grão de arroz', '< 3 anos', 0)}${escova(160, 9, 'grão de ervilha', '3 a 6 anos', 1)}
      ${chips([['1.000–1.500 ppm', C.T], ['DPT 5 mg F/kg', C.R], ['água 0,7 mg F/L', C.B]], { cols: 3, topo: 136 })}`, 'Quantidade de creme dental');
  };

  D.black = () => {
    const celula = (i, rot, tipo, mancha) => {
      const x = 14 + (i % 3) * 104, y = 2 + Math.floor(i / 3) * 100;
      return `<g class="a-pop" ${atr(i, 0.3)}>${dente(x + 20, y, 1.2, { tipo, dentro: `<g class="a-pisca">${mancha}</g>` })}${t(x + 46, y + 78, rot, 's b')}</g>`;
    };
    const R = C.R;
    return svg([
      celula(0, 'I · fissuras', 'molar', `<ellipse cx="20" cy="6" rx="9" ry="3" style="fill:${R}"/>`),
      celula(1, 'II · proximal post.', 'molar', `<rect x="31" y="5" width="6" height="14" rx="2" style="fill:${R}"/>`),
      celula(2, 'V · cervical', 'molar', `<ellipse cx="20" cy="25" rx="12" ry="3" style="fill:${R}"/>`),
      celula(3, 'III · proximal ant.', 'inc', `<rect x="27" y="11" width="5" height="10" rx="2" style="fill:${R}"/>`),
      celula(4, 'IV · com ângulo', 'inc', `<path d="M24 3L32 4L31 18L24 16Z" style="fill:${R}"/>`),
      celula(5, 'VI · borda/cúspide', 'inc', `<rect x="10" y="1" width="20" height="4" rx="2" style="fill:${R}"/>`)].join(''), 'Classes de Black');
  };

  D.civresina = () => svg(vs(
    { t: 'IONÔMERO', cor: C.T, l: ['adesão QUÍMICA', 'LIBERA flúor', 'material do ART', 'expansão ≈ dente'] },
    { t: 'RESINA', cor: C.P, l: ['micromecânica', 'CONTRAI', 'incrementos', 'de até 2 mm'] }), 'Ionômero de vidro e resina');

  D.condic = () => {
    const relogio = (cx, seg, rot, cor, i) => `<circle cx="${cx}" cy="80" r="46" style="fill:var(--pan);stroke:${C.K};stroke-width:3"/>
      <path d="M${cx} 80L${cx} 34A46 46 0 ${seg === 30 ? '1 1' : '0 1'} ${seg === 30 ? cx - 0.1 : cx} ${seg === 30 ? 34 : 126}Z" style="fill:${cor}" opacity=".55" class="a-pop" ${atr(i)}/>
      ${giro(cx, 80, 'a-spin', `<path d="M${cx} 80V40" style="stroke:${C.N};stroke-width:4;stroke-linecap:round"/>`)}${t(cx, 150, rot, 'b')}`;
    return svg(`${relogio(80, 30, 'ESMALTE: 30 s', C.B, 0)}${relogio(240, 15, 'DENTINA: 15 s', C.O, 1)}${t(160, 186, 'ácido fosfórico 37%', 'b cc')}`, 'Tempo de condicionamento ácido');
  };

  D.estagios = () => svg(`${escada([['I', '1–2 mm', C.G], ['II', '3–4 mm', C.Y], ['III', '≥ 5 mm · até 4 dentes perdidos', C.O], ['IV', '≥ 5 mm · 5+ dentes perdidos', C.R]], 160)}
    ${t(160, 190, 'GRAU (velocidade): A 🐌 · B 🚗 · C 🚀', 'b')}`, 'Estágios e graus da periodontite');

  D.sonda = () => svg(`
    <rect x="0" y="120" width="320" height="80" style="fill:#fcd9b6"/>${t(40, 190, 'osso', 's b')}
    ${denteCorte(-20)}
    <path d="M150 70Q190 64 320 66V120H150Z" style="fill:#f9a8b8"/>${t(270, 96, 'gengiva', 's b')}
    <g class="a-desce"><rect x="140" y="10" width="6" height="96" rx="3" style="fill:${C.N}"/>${[0, 1, 2, 3].map(k => `<rect x="138" y="${66 + k * 9}" width="10" height="2" style="fill:#fff"/>`).join('')}</g>
    ${tl(232, 22, ['NIC =', 'sondagem + recessão'], 's b')}${tl(232, 150, ['saúde: sangra', 'em < 10% dos sítios'], 's')}`, 'Sondagem periodontal');

  D.gracey = () => svg(`${chips([[['5-6', 'anteriores'], C.G], [['7-8', 'faces livres post.'], C.T], [['11-12', 'MESIAL post.'], C.B], [['13-14', 'DISTAL post.'], C.P]], { cols: 2 }).replace(/<\/svg>/, '')}`, 'Curetas Gracey');

  D.polpa = () => svg(`${denteCorte(50)}
    <g class="a-pisca"><path d="M162 60L150 95H162L154 130L174 88H162L170 60Z" style="fill:${C.Y};stroke:${C.N};stroke-width:1.5"/></g>
    <g class="a-float">${t(40, 40, '❄️🍬', 'g')}</g>${tl(40, 74, ['PROVOCADA', 'curta, passa', '= REVERSÍVEL'], 's b')}
    <g class="a-float" style="animation-delay:1s">${t(280, 40, '⚡🌙', 'g')}</g>${tl(280, 74, ['ESPONTÂNEA', 'longa, à noite', '= IRREVERSÍVEL'], 's b')}
    ${tl(40, 150, ['sem resposta', 'ao frio = necrose'], 's')}`, 'Pulpite reversível e irreversível');

  D.abscesso = () => svg(`${denteCorte(-40, { polpa: '#9ca3af' })}
    <g class="a-pulse"><circle cx="70" cy="182" r="14" style="fill:${C.Y}" opacity=".85"/></g>
    <path d="M80 176Q120 150 132 120" fill="none" style="stroke:${C.Y};stroke-width:4;stroke-dasharray:4 4" class="a-flow"/>
    <g class="a-float"><circle cx="134" cy="116" r="6" style="fill:${C.Y}"/></g>
    ${caixa(150, 8, 162, 56, ['🔨 dói à percussão', 'periodontite apical'], C.O, { i: 0, fs: 's' })}${caixa(150, 72, 162, 56, ['🎈 edema, sem fístula', 'abscesso AGUDO'], C.R, { i: 1, fs: 's' })}${caixa(150, 136, 162, 56, ['🕳️ com fístula', 'abscesso CRÔNICO'], C.G, { i: 2, fs: 's' })}`, 'Periápice: percussão, abscesso e fístula');

  D.irrigantes = () => svg(`${[['Hipoclorito', 'DISSOLVE', C.Y], ['EDTA 17%', 'smear layer', C.B], ['CHX 2%', 'GRUDA', C.P]].map(([n, f, c], i) => `
    <g class="a-pop" ${atr(i, 0.3)}>${ret(34 + i * 98, 30, 30, 18, C.K, 4)}<rect x="${22 + i * 98}" y="46" width="54" height="96" rx="10" style="fill:#f8fafc;stroke:${C.K};stroke-width:2"/>
    <g class="a-enche" ${atr(i, 0.4)}><rect x="${26 + i * 98}" y="70" width="46" height="68" rx="7" style="fill:${c}"/></g></g>
    ${t(49 + i * 98, 162, n, 'b')}${t(49 + i * 98, 178, f, 's')}`).join('')}`, 'Irrigantes em endodontia');

  D.lima = () => svg(`${denteCorte(-30, { canal: true })}
    <g class="a-desce2"><rect x="76" y="0" width="8" height="22" rx="3" style="fill:${C.R}"/><rect x="78.5" y="22" width="3" height="128" style="fill:${C.K}"/></g>
    <path d="M100 164H112M100 172H112M106 164V172" style="stroke:${C.R};stroke-width:2"/>
    ${tl(210, 60, ['comprimento de trabalho', '≈ 1 mm AQUÉM', 'do ápice radiográfico'], 's b')}
    ${tl(210, 130, ['entre sessões:', 'hidróxido de cálcio'], 's')}`, 'Odontometria: 1 mm aquém do ápice');

  D.forceps = () => svg(chips([[['150', '☁️ superiores (anteriores e pré)'], C.B], [['151', '⬇️ inferiores'], C.T], [['18R / 18L', 'molares superiores'], C.P], [['16 e 17', 'molares inferiores (16: chifre de vaca)'], C.O], [['69', 'raízes'], C.N]], { cols: 1 }), 'Fórceps');

  D.winter = () => svg(`${[['vertical', 0, C.K], ['mesioangular', 40, C.G], ['distoangular', -40, C.R], ['horizontal', 90, C.B]].map(([n, a, c], i) => `
    <g class="a-pop" ${atr(i, 0.3)}><g transform="translate(${22 + i * 76} 40) rotate(${a} 20 25)"><path d="M4 10Q4 0 12 2Q20 5 28 2Q36 0 36 10Q37 22 32 26L30 46Q28 50 25 46L21 30L19 30L15 46Q12 50 10 46L8 26Q3 22 4 10Z" style="fill:#fff;stroke:${c};stroke-width:3"/></g></g>
    ${t(42 + i * 76, 124, n, 's b')}`).join('')}
    <g class="a-pulse">${caixa(92, 140, 60, 26, 'comum', C.G, { cls: '' })}</g><g class="a-pulse" style="animation-delay:.8s">${caixa(166, 140, 64, 26, 'difícil', C.R, { cls: '' })}</g>
    ${t(160, 190, 'Winter: posição do 3º molar inferior', 's m')}`, 'Classificação de Winter');

  D.alveolite = () => {
    const dor = [1, 1, 4, 5, 4, 2, 1];
    return svg(`<path d="M30 150H300" class="ln"/>${dor.map((v, i) => `<g class="a-enche" ${atr(i, 0.15)}>${ret(40 + i * 38, 150 - v * 24, 26, v * 24, i >= 2 && i <= 4 ? C.R : C.K, 5)}</g>${t(53 + i * 38, 166, `${i}º`, 's')}`).join('')}
      ${t(160, 184, 'dia após a extração → dor forte do 2º ao 4º', 's b')}${tl(250, 24, ['alvéolo vazio', 'cheiro ruim'], 's')}`, 'Alveolite seca');
  };

  D.relogio = () => svg(`
    <circle cx="80" cy="96" r="62" style="fill:var(--pan);stroke:${C.N};stroke-width:4"/>
    <path d="M80 96L80 34A62 62 0 0 0 80 158Z" style="fill:${C.P}" opacity=".3"/>
    ${[...Array(12)].map((_, i) => { const a = (i / 12) * Math.PI * 2; return `<circle cx="${(80 + Math.sin(a) * 52).toFixed(1)}" cy="${(96 - Math.cos(a) * 52).toFixed(1)}" r="2.5" style="fill:${C.N}"/>`; }).join('')}
    ${giro(80, 96, 'a-spin', `<path d="M80 96V44" style="stroke:${C.R};stroke-width:4;stroke-linecap:round"/>`)}
    ${tl(232, 50, ['AMOXICILINA 2 g VO', '30 a 60 min antes', 'criança: 50 mg/kg'], 's b')}
    ${tl(232, 124, ['alérgico:', 'azitro ou claritro 500 mg'], 's')}`, 'Profilaxia de endocardite');

  D.gestante = () => svg(chips([['✅ Paracetamol', C.G], ['✅ Penicilinas', C.G], ['✅ Lidocaína + epi', C.G], ['❌ Tetraciclina (mancha)', C.R], ['❌ AINE no 3º trimestre', C.R], ['❌ Prilo + felipressina', C.R]]), 'Medicamentos na gestante');

  D.rcp = () => svg(`
    <g class="a-bate a-rapido"><path d="M80 60C80 30 40 30 40 60C40 88 80 108 80 124C80 108 120 88 120 60C120 30 80 30 80 60Z" style="fill:${C.R}"/></g>
    ${tl(80, 150, ['100–120/min', '5–6 cm · 30:2'], 'b')}
    ${caixa(170, 26, 140, 60, ['ANAFILAXIA', 'adrenalina IM 0,3–0,5 mg', 'na coxa'], C.O, { i: 1, fs: 's' })}
    ${caixa(170, 100, 140, 60, ['SÍNCOPE', 'deitar e elevar', 'as pernas'], C.B, { i: 2, fs: 's' })}`, 'RCP e emergências');

  D.risco = () => svg(`
    <path d="M50 150A110 110 0 0 1 123 46" fill="none" style="stroke:${C.G};stroke-width:24"/>
    <path d="M123 46A110 110 0 0 1 197 46" fill="none" style="stroke:${C.Y};stroke-width:24"/>
    <path d="M197 46A110 110 0 0 1 270 150" fill="none" style="stroke:${C.R};stroke-width:24"/>
    ${giro(160, 150, 'a-ponteiro', `<path d="M160 150L156 70L160 62L164 70Z" style="fill:${C.N}"/>`)}<circle cx="160" cy="150" r="10" style="fill:${C.N}"/>
    ${tl(40, 176, ['candidíase', '(sai na raspagem)'], 's')}${tl(160, 176, ['LEUCOPLASIA', 'a mais comum'], 's b')}${tl(280, 176, ['ERITROPLASIA', 'maior risco'], 's b')}`, 'Risco de malignização das lesões');

  D.lingua = () => svg(`
    <path d="M96 30Q160 14 224 30Q246 110 160 180Q74 110 96 30Z" style="fill:#f9a8b8;stroke:#e11d48;stroke-width:2"/>
    <path d="M160 40V150" style="stroke:#e11d48;stroke-width:1.5;stroke-dasharray:4 4"/>
    <g class="a-pulse"><path d="M98 50Q104 110 140 152" fill="none" style="stroke:${C.R};stroke-width:7;stroke-linecap:round"/><path d="M222 50Q216 110 180 152" fill="none" style="stroke:${C.R};stroke-width:7;stroke-linecap:round"/></g>
    ${tl(44, 70, ['BORDA', 'LATERAL'], 'b')}${tl(276, 70, ['+ assoalho', 'da boca'], 's b')}
    ${tl(52, 150, ['CEC ≈ 90%'], 'b')}${tl(270, 150, ['lábio: o', 'INFERIOR (sol)'], 's')}`, 'Locais do câncer de boca');

  D.aftaherpes = () => svg(vs(
    { t: 'AFTA', cor: C.Y, l: ['mucosa SOLTA', '(não queratinizada)', 'lábio, bochecha,', 'ventre da língua'] },
    { t: 'HERPES', cor: C.R, l: ['mucosa PRESA', '(queratinizada)', 'palato duro,', 'gengiva inserida'] }), 'Afta e herpes recorrente');

  D.cistos = () => svg(chips([[['RADICULAR', 'o mais comum · dente sem vida'], C.B], [['DENTÍGERO', 'envolve a coroa do dente incluso'], C.T], [['CERATOCISTO', 'Continua voltando (recidiva)'], C.O], [['AMELOBLASTOMA', 'bolhas de sabão · benigno agressivo'], C.R]], { cols: 1 }), 'Cistos e tumores');

  D.spaulding = () => svg(`${[['🦴', 'CRÍTICO', 'penetra tecido', 'ESTERILIZAR', C.R], ['👄', 'SEMICRÍTICO', 'toca mucosa', 'esterilizar ou alto nível', C.Y], ['✋', 'NÃO CRÍTICO', 'pele íntegra', 'desinfecção baixo/inter.', C.G]].map(([ic, n, d, a, c], i) => `
    <g class="a-pop" ${atr(i, 0.35)}>${ret(8, 10 + i * 62, 150, 54, c, 12)}${t(30, 44 + i * 62, ic, 'b')}${t(96, 34 + i * 62, n, 'w b')}${t(96, 52 + i * 62, d, 'w s')}</g>
    ${seta(162, 37 + i * 62, 180, 37 + i * 62)}${t(248, 41 + i * 62, a, 's b')}`).join('')}`, 'Classificação de Spaulding');

  D.autoclave = () => svg(`
    <rect x="40" y="16" width="26" height="140" rx="13" style="fill:#f8fafc;stroke:${C.K};stroke-width:2"/><circle cx="53" cy="164" r="22" style="fill:${C.R}"/>
    <g class="a-enche"><rect x="46" y="40" width="14" height="124" rx="7" style="fill:${C.R}"/></g>
    ${t(80, 44, '134 °C · 3–10 min', 'b', 'start')}${t(80, 84, '121 °C · 15–30 min', 'b', 'start')}
    ${chips([['fita zebrada: só "passou"', C.K], ['biológico (Geobacillus): semanal', C.G], ['Bowie-Dick: diário', C.B]], { cols: 1, topo: 96 }).replace(/x="8"/g, 'x="96"').replace(/width="304"/g, 'width="216"').replace(/x="160"/g, 'x="204"')}`, 'Autoclave e indicadores');

  D.residuos = () => svg(`${[['A', 'biológico', C.Y], ['B', 'químico', C.O], ['C', 'radioativo', C.P], ['D', 'comum', C.K], ['E', 'espeta', C.R]].map(([l, n, c], i) => `
    <g class="a-pop" ${atr(i, 0.25)}>${ret(10 + i * 62, 40, 52, 10, C.N, 3)}<path d="M${14 + i * 62} 52H${58 + i * 62}L${54 + i * 62} 140H${18 + i * 62}Z" style="fill:${c}"/>${t(36 + i * 62, 104, l, 'g w')}</g>${t(36 + i * 62, 162, n, 's b')}`).join('')}
    ${t(160, 190, 'caixa de perfurocortante: trocar com 3/4', 's b')}`, 'Grupos de resíduos');

  D.pep = () => svg(`
    <g class="a-cresce">${ret(20, 70, 60, 30, C.G, 6)}${ret(80, 70, 120, 30, C.Y, 0)}${ret(200, 70, 100, 30, C.P, 6)}</g>
    ${[['0 h', 20], ['2 h', 80], ['72 h', 200]].map(([s, x]) => `<path d="M${x} 62V108" class="ln"/>${t(x, 54, s, 'b')}`).join('')}
    ${t(50, 124, 'IDEAL', 's b')}${t(140, 124, 'ainda dá', 's b')}${t(250, 124, '28 dias de remédio', 's b')}
    ${tl(160, 154, ['lavar com água e sabão, sem espremer', 'notificar (CAT e SINAN) · hepatite B: anti-HBs ≥ 10'], 's')}`, 'Profilaxia pós-exposição');

  D.ceo = () => svg(`${[['Tipo I', 3], ['Tipo II', 5, '4 a 6'], ['Tipo III', 7, '7 ou +']].map(([n, q, s], i) => `
    ${t(40, 46 + i * 60, n, 'b')}${[...Array(q)].map((_, k) => `<g class="a-pop" ${atr(i * 2 + k * 0.3, 0.2)}>${t(90 + k * 30, 50 + i * 60, '💺', 'g')}</g>`).join('')}${t(310, 46 + i * 60, s || '3', 's b', 'end')}`).join('')}
    ${t(160, 194, 'CEO: diagnóstico, perio, cirurgia, endo, especiais', 's b')}`, 'Tipos de CEO');

  D.cpod = () => svg(`${[['C', 'cariados', C.R], ['P', 'perdidos', C.K], ['O', 'obturados', C.B], ['D', 'dentes', C.N]].map(([l, n, c], i) => `
    <g class="a-pop" ${atr(i, 0.25)}>${ret(10 + i * 76, 12, 68, 62, c, 12)}${t(44 + i * 76, 52, l, 'g w')}</g>${t(44 + i * 76, 92, n, 's b')}`).join('')}
    ${caixa(10, 110, 300, 40, ['ceo-d (decíduos): o "e" = EXTRAÇÃO INDICADA'], C.O, { i: 4, fs: 's' })}
    ${t(160, 182, 'idade-índice: 12 anos · SB Brasil 2010: 2,07', 'b')}`, 'Índice CPO-D');

  D.pode = () => svg(chips([['✅ prescrever (uso odontológico)', C.G], ['✅ anestesia local e troncular', C.G], ['✅ atestar, inclusive falta ao trabalho', C.G], ['✅ analgesia e hipnose (habilitado)', C.G]], { cols: 1, titulo: 'Lei 5.081/1966: o CD pode' }), 'O que o cirurgião-dentista pode fazer');

  D.etica = () => svg(`
    <g class="a-pulse"><circle cx="70" cy="84" r="56" class="fc"/>${tl(70, 78, ['CFO-118', '2012'], 'w b', 'middle', 18)}</g>
    ${caixa(150, 20, 162, 60, ['OBRIGATÓRIO', 'nome + nº do CRO'], C.G, { i: 1, fs: 's' })}
    ${caixa(150, 92, 162, 60, ['VEDADO', 'preço, grátis, promoção'], C.R, { i: 2, fs: 's' })}
    ${t(160, 186, 'Código de Ética: "118 em 2012"', 'b')}`, 'Código de Ética e publicidade');

  D.prontuario = () => svg(`
    <g class="a-float"><path d="M20 40H60L70 52H120V150H20Z" style="fill:${C.Y}"/>${t(70, 104, '📋', 'g')}</g>
    ${tl(70, 172, ['é do PACIENTE,', 'o CD guarda'], 's b')}
    <path d="M150 70H300" class="ln"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${150 + k * 37.5}" cy="70" r="6" style="fill:${k === 4 ? C.R : C.B}" class="a-pop" ${atr(k, 0.3)}/>`).join('')}
    ${t(225, 56, 'papel: eliminar após 20 anos', 's b')}
    ${caixa(150, 100, 160, 56, ['🔒 SIGILO quebra só com', 'justa causa ou dever legal'], C.N, { i: 2, fs: 's' })}`, 'Prontuário e sigilo');

  D.arcada = () => {
    const nomes = ['E', 'D', 'C', 'B', 'A', 'A', 'B', 'C', 'D', 'E'], ordem = { A: 1, B: 2, D: 3, C: 4, E: 5 };
    const cores = { 1: C.G, 2: C.T, 3: C.B, 4: C.P, 5: C.R };
    return svg(`${nomes.map((n, i) => {
      const a = ((162 - i * 16) * Math.PI) / 180, x = 160 + Math.cos(a) * 128, y = 52 + Math.sin(a) * 110, o = ordem[n];
      return `<g class="a-pop" style="animation-delay:${(o * 0.6).toFixed(1)}s"><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="15" style="fill:${cores[o]}"/>${t(x.toFixed(0), (y + 5).toFixed(0), n, 'w b')}</g>`;
    }).join('')}${t(160, 26, 'A → B → D → C → E', 'g')}${t(160, 46, 'o molar fura a fila do canino', 's b')}${t(160, 196, '1º: incisivo central inferior (~6 meses)', 's')}`, 'Ordem de erupção dos decíduos');
  };

  D.permanentes = () => {
    const linha = (y, nums, destaque, rot) => t(30, y + 5, rot, 'b', 'start') + nums.map((n, k) => `<g class="${n === destaque ? 'a-pulse' : 'a-pop'}" ${atr(k, 0.2)}><circle cx="${126 + k * 28}" cy="${y}" r="12" style="fill:${n === destaque ? C.R : 'var(--c)'}"/>${t(126 + k * 28, y + 5, n, 'w b')}</g>`).join('');
    return svg(`${linha(50, [6, 1, 2, 3, 4, 5, 7], 0, 'Inferior')}${linha(110, [6, 1, 2, 4, 5, 3, 7], 3, 'Superior')}
      ${t(160, 160, 'o canino de CIMA chega atrasado', 'b')}${t(160, 180, '1º permanente: 1º molar (~6 anos)', 's')}`, 'Ordem de erupção dos permanentes');
  };

  D.leite = () => svg(`
    ${caixa(90, 6, 140, 34, 'dente avulsionado', C.N, { i: 0 })}${seta(130, 42, 80, 64)}${seta(190, 42, 240, 64)}
    ${caixa(8, 68, 148, 70, ['PERMANENTE', 'reimplantar JÁ', 'ou 🥛 leite, soro, saliva'], C.G, { i: 1, fs: 's' })}
    ${caixa(164, 68, 148, 70, ['DECÍDUO', 'NÃO reimplantar', '(protege o germe)'], C.R, { i: 2, fs: 's' })}
    ${t(160, 166, 'nunca seco e nunca em água', 'b')}${t(160, 186, 'contenção flexível por 2 semanas', 's')}`, 'Avulsão dentária');

  D.slob = () => svg(`
    <g class="a-vai">${ret(130, 8, 60, 28, C.N, 6)}${t(160, 27, 'TUBO', 'w s b')}</g>
    <path d="M30 70H290" class="ln dash"/>${t(30, 64, 'vestibular', 's', 'start')}
    <g class="a-vem"><circle cx="160" cy="92" r="14" style="fill:${C.O}"/>${t(160, 97, 'B', 'w b')}</g>
    <path d="M30 120H290" class="ln dash"/>${t(30, 114, 'lingual', 's', 'start')}
    <g class="a-vai"><circle cx="160" cy="142" r="14" style="fill:${C.B}"/>${t(160, 147, 'L', 'w b')}</g>
    ${t(160, 184, 'Same Lingual · Opposite Buccal', 'b')}`, 'Técnica de Clark: regra SLOB');

  D.paralelismo = () => svg(`
    ${t(80, 18, 'PARALELISMO', 'b')}${t(240, 18, 'BISSETRIZ', 'b')}
    ${dente(50, 50, 1.6, { tipo: 'inc' })}${ret(108, 46, 8, 90, C.K, 2)}<g class="a-vai2">${seta(8, 90, 44, 90)}</g>
    ${t(80, 168, 'menos distorção ✓', 's b')}
    <g transform="rotate(-18 230 95)">${dente(204, 50, 1.6, { tipo: 'inc' })}</g>${ret(276, 46, 8, 90, C.K, 2)}
    <path d="M236 150L296 40" style="stroke:${C.P};stroke-width:2;stroke-dasharray:5 4"/><g class="a-vai2">${seta(186, 120, 224, 100)}</g>
    ${t(240, 168, 'Cieszynski', 's b')}`, 'Paralelismo e bissetriz');

  D.revelacao = () => svg(`${passos(['Revela', 'Lava', 'Fixa', 'Lava', 'Seca'])}${t(160, 40, 'Re-La-Fi-La', 'g')}${t(160, 186, 'bite-wing: cárie proximal · ALARA: menor dose', 's b')}`, 'Processamento radiográfico');

  D.kennedy = () => {
    const arco = (cx, cy, falta, rot, i) => [...Array(14)].map((_, k) => {
      const a = ((180 - k * (180 / 13)) * Math.PI) / 180, x = cx + Math.cos(a) * 52, y = cy + Math.sin(a) * 56;
      return falta.includes(k) ? `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="6" fill="none" style="stroke:${C.R};stroke-width:2;stroke-dasharray:3 2" class="a-pisca"/>` : `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="6" style="fill:var(--c)"/>`;
    }).join('') + t(cx, cy + 76, rot, 's b');
    return svg(`${arco(80, 6, [0, 1, 2, 11, 12, 13], 'I · 2 lados livres', 0)}${arco(240, 6, [0, 1, 2], 'II · 1 lado livre', 1)}
      ${arco(80, 98, [3, 4], 'III · intercalado', 2)}${arco(240, 98, [5, 6, 7, 8], 'IV · anterior', 3)}`, 'Classes de Kennedy', 200);
  };

  D.angle = () => {
    const par = (x, dx, rot, i) => `<g class="a-pop" ${atr(i, 0.3)}>${ret(x, 40, 70, 34, C.B, 8)}<path d="M${x + 22} 74L${x + 28} 86L${x + 34} 74Z" style="fill:${C.B}"/>
      <g class="${dx ? 'a-pulse' : ''}">${ret(x + dx, 92, 70, 34, C.O, 8)}<path d="M${x + 22 + dx} 92L${x + 28 + dx} 104L${x + 34 + dx} 92Z" style="fill:#fff"/></g></g>${tl(x + 35, 150, rot, 's b')}`;
    return svg(`${par(16, 0, ['CLASSE I', 'encaixa'], 0)}${par(124, -14, ['CLASSE II', 'inferior p/ distal'], 1)}${par(232, 14, ['CLASSE III', 'inferior p/ mesial'], 2)}
      ${t(160, 20, 'cúspide MV do 1º molar superior × sulco do inferior', 's b')}`, 'Classes de Angle');
  };

  D.camper = () => svg(`
    <path d="M60 30Q120 10 150 60L170 80L150 90Q150 130 120 160Q90 180 60 170Z" style="fill:#fde7c8;stroke:${C.K};stroke-width:2"/>
    <circle cx="80" cy="90" r="9" style="fill:#fbcfa0;stroke:${C.K}"/>
    <path d="M80 92L160 86" style="stroke:${C.R};stroke-width:2.5;stroke-dasharray:5 4" class="a-flow"/>
    <path d="M90 120L160 114" style="stroke:${C.B};stroke-width:4"/>
    ${tl(250, 70, ['linha de Camper', 'asa do nariz → trago'], 's b')}${tl(250, 120, ['plano oclusal', 'PARALELO a ela'], 's b')}
    ${caixa(180, 150, 132, 40, ['EFL = DVR − DVO', '≈ 2 a 4 mm'], TEMA, { i: 1, fs: 's' })}`, 'Linha de Camper e espaço funcional livre');

  D.semaforo = () => svg(`
    ${ret(14, 10, 60, 180, C.N, 16)}
    ${[[C.R, 45, ['PA ≥ 180/110', 'adiar o eletivo e encaminhar']], [C.Y, 100, ['DIABÉTICO', 'de manhã, após café e remédio']], [C.G, 155, ['INR ≤ 3,5', 'exodontia simples + medidas locais']]].map(([c, y, l], i) => `
      <circle cx="44" cy="${y}" r="20" style="fill:${c}" class="a-pisca" ${atr(i, 0.6)}/>${tl(88, y - 3, l, 's', 'start', 15)}`).join('')}`, 'Semáforo do paciente sistêmico');

  D.inr = () => svg(`
    <rect x="30" y="50" width="182" height="26" rx="6" style="fill:${C.G}"/><rect x="212" y="50" width="78" height="26" rx="6" style="fill:${C.R}"/>
    ${[1, 2, 3, 4, 5].map(v => `${t(30 + (v - 1) * 65, 96, v, 's')}`).join('')}
    <g class="a-float">${t(212, 40, '▼ 3,5', 'b')}</g>
    ${t(120, 120, 'INR até 3,5: ainda passa', 's b')}${t(120, 136, 'não suspender a varfarina sem o médico', 's')}
    ${caixa(30, 150, 260, 40, ['bisfosfonato venoso → osteonecrose'], C.P, { i: 1, fs: 's' })}`, 'INR e bisfosfonatos');

  D.trimestres = () => svg(`
    ${[['1º', 'formação', C.Y], ['2º', 'MELHOR ✓', C.G], ['3º', 'desconforto', C.O]].map(([n, s, c], i) => `
      <g class="${i === 1 ? 'a-pulse' : 'a-pop'}" ${atr(i, 0.3)}>${ret(8 + i * 104, 20, 96, 70, c, 12)}${t(56 + i * 104, 50, n, 'g w')}${t(56 + i * 104, 74, s, 'w s b')}</g>`).join('')}
    ${t(160, 112, 'fim da gestação: cadeira inclinada para a ESQUERDA', 's b')}
    ${caixa(8, 128, 304, 54, ['RADIOTERAPIA: extrair ANTES (2 a 3 semanas)', 'depois: flúor diário · risco de osteorradionecrose'], C.N, { i: 3, fs: 's' })}`, 'Gestante e radioterapia');
})();
