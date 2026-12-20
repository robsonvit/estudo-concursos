/* Desenhos do concurso PCMG (Investigador). Cada um devolve um SVG 320×200. Nomes com prefixo "pc". */
(() => {
  const { C, TEMA, svg, t, tl, atr, ret, seta, caixa, dente, chips, passos, escada, barras, vs } = Desenho;
  const D = window.DG;

  /* ================= PORTUGUÊS ================= */
  D.pcVossa = () => svg(vs({ t: '🗣️ VOSSA', cor: C.P, l: [['falo COM', 'a autoridade'], ['"Vossa Excelência', 'decidiu..."'], ['verbo na', '3ª pessoa']] },
    { t: '👉 SUA', cor: C.B, l: [['falo SOBRE', 'a autoridade'], ['"Sua Excelência,', 'o Governador..."'], ['também', '3ª pessoa']] }), 'Vossa e Sua');

  D.pcFecho = () => svg(`
    ${caixa(10, 14, 140, 44, ['Para o CHEFE', '(superior)'], C.P, { i: 0 })}
    <g class="a-pulse">${caixa(170, 14, 140, 44, 'Respeitosamente', C.R, { i: 1 })}</g>
    ${seta(152, 36, 166, 36)}
    ${caixa(10, 80, 140, 44, ['Para COLEGA ou', 'subordinado'], C.B, { i: 2 })}
    <g class="a-pulse" style="animation-delay:.6s">${caixa(170, 80, 140, 44, 'Atenciosamente', C.T, { i: 3 })}</g>
    ${seta(152, 102, 166, 102)}
    <g class="a-pop" ${atr(4)}>${ret(10, 146, 300, 44, C.N)}${t(160, 166, '🚫 Ilustríssimo e Digníssimo', 'w b')}${t(160, 182, 'foram abolidos', 'w s')}</g>`, 'Fechos da redação oficial');

  D.pcAtributos = () => svg(chips([
    [['Clareza', 'e precisão'], C.P], [['Objetividade', 'vai ao ponto'], C.B], [['Concisão', 'sem palavras inúteis'], C.T],
    [['Impessoalidade', 'fala o órgão'], C.O], [['Formalidade', 'e padronização'], C.R], [['Norma padrão', 'sem gírias'], C.G]]), 'Atributos da redação oficial');

  D.pcParonimos = () => svg(chips([
    [['Mandado ≠ Mandato', 'ordem do juiz / eleito'], C.P], [['Ratificar ≠ Retificar', 'confirmar / corrigir'], C.B],
    [['Iminente ≠ Eminente', 'vai ocorrer / ilustre'], C.R], [['Infligir ≠ Infringir', 'aplicar / violar'], C.O],
    [['Flagrante ≠ Fragrante', 'evidente / perfumado'], C.T], [['Descriminar', '= deixar de ser crime'], C.Pk]]), 'Parônimos que mais caem');

  D.pcErros = () => svg(chips([
    [['🎈 Extrapolação', 'vai além do texto'], C.R], [['✂️ Redução', 'pega só um pedaço'], C.O],
    [['🔄 Contradição', 'diz o oposto'], C.P], [['✅ Resposta certa', 'está DENTRO do texto'], C.G]]), 'Os erros que a banca planta');

  D.pcCoesao = () => svg(vs({ t: '🔗 Coesão', cor: C.B, l: [['ligação entre', 'as partes'], ['pronomes,', 'conjunções'], ['anáfora e', 'catáfora']] },
    { t: '🧠 Coerência', cor: C.P, l: [['sentido lógico', 'do todo'], ['sem', 'contradição'], ['pode faltar mesmo', 'com coesão']] }), 'Coesão e coerência');

  /* ================= INFORMÁTICA ================= */
  D.pcChmod = () => svg(`
    ${t(160, 20, 'chmod 755 = dono · grupo · outros', 'b')}
    ${[['7', 'rwx', 'dono', C.G], ['5', 'r-x', 'grupo', C.B], ['5', 'r-x', 'outros', C.O]].map(([n, p, r, c], i) => `
      <g class="a-pop" ${atr(i, 0.3)}>${ret(16 + i * 100, 34, 88, 88, c, 14)}${t(60 + i * 100, 78, n, 'w g')}${t(60 + i * 100, 104, p, 'w b')}</g>${t(60 + i * 100, 140, r, 'b')}`).join('')}
    ${[['r = 4', 'ler'], ['w = 2', 'gravar'], ['x = 1', 'executar']].map(([a, b], i) => `<g class="a-float" style="animation-delay:${i * 0.4}s">${ret(16 + i * 100, 156, 88, 34, C.N, 8)}${t(60 + i * 100, 171, a, 'w b')}${t(60 + i * 100, 184, b, 'w s')}</g>`).join('')}`, 'Permissões chmod');

  D.pcAtalhos = () => svg(chips([
    [['Shift + Delete', 'exclui sem Lixeira'], C.R], [['Win + L', 'bloqueia a tela'], C.B],
    [['Ctrl+Shift+Esc', 'Gerenciador de Tarefas'], C.P], [['Win + E', 'Explorador de Arquivos'], C.T],
    [['Word: Ctrl + B', 'SALVA (português)'], C.O], [['Writer: Ctrl + B', 'NEGRITO'], C.G]]), 'Atalhos que caem');

  D.pcDns = () => svg(`
    ${caixa(8, 70, 92, 56, ['policiacivil', '.mg.gov.br'], C.B, { i: 0, fs: 's' })}
    ${seta(102, 98, 122, 98)}
    <g class="a-pulse">${caixa(126, 62, 70, 72, ['DNS', 'agenda'], C.P, { i: 1 })}</g>
    ${seta(198, 98, 218, 98)}
    ${caixa(222, 70, 92, 56, ['200.198.', '41.234'], C.G, { i: 2, fs: 's' })}
    ${t(160, 30, 'DNS: nome → número IP', 'b')}${t(160, 170, 'DHCP: entrega o IP automaticamente', 's m')}`, 'Como o DNS funciona');

  D.pcEmail = () => svg(passos([['Você', 'escreve'], ['SMTP', 'envia'], ['Servidor', 'guarda'], ['POP3', 'baixa'], ['IMAP', 'sincron.']], C.B), 'Caminho do e-mail');

  D.pcRede = () => svg(chips([
    [['🔁 Hub', 'manda p/ todas portas'], C.K], [['🎯 Switch', 'só p/ o destino'], C.B],
    [['🌐 Roteador', 'liga redes diferentes'], C.P], [['📶 Repetidor', 'aumenta o alcance'], C.T]]), 'Equipamentos de rede');

  D.pcMalware = () => svg(chips([
    [['🦠 Vírus', 'precisa de hospedeiro'], C.R], [['🐛 Worm', 'anda sozinho na rede'], C.O],
    [['🐴 Troia', 'disfarçado de útil'], C.P], [['🔒 Ransomware', 'criptografa e cobra'], C.N],
    [['🎣 Phishing', 'isca falsa'], C.B], [['🌾 Pharming', 'DNS envenenado'], C.T]]), 'Tipos de ameaça');

  D.pcChaves = () => svg(vs({ t: '🔒 SIGILO', cor: C.B, l: [['cifra com a PÚBLICA', 'do destinatário'], ['abre com a PRIVADA', 'do destinatário'], ['confidencialidade']] },
    { t: '✍️ ASSINATURA', cor: C.P, l: [['assina com a PRIVADA', 'do remetente'], ['confere com a PÚBLICA', 'do remetente'], ['autoria e integridade']] }), 'Chaves da criptografia');

  D.pcBackup = () => svg(escada([['C', 'Completo: copia tudo', C.B], ['D', 'Diferencial: desde o último COMPLETO', C.P], ['I', 'Incremental: desde o último backup', C.O]]), 'Tipos de backup');

  /* ================= RACIOCÍNIO LÓGICO ================= */
  D.pcConectivos = () => svg(chips([
    [['p ∧ q  (E)', 'F se UMA for F'], C.B], [['p ∨ q  (OU)', 'F só se as 2 forem F'], C.G],
    [['p → q  (SE…ENTÃO)', 'F só em V → F'], C.R], [['p ↔ q  (SE E SÓ SE)', 'F com valores diferentes'], C.P]]), 'Quando o conectivo é falso');

  D.pcNegacao = () => svg(`
    ${caixa(20, 20, 280, 44, 'SE chove ENTÃO molha', C.B, { i: 0 })}
    <g class="a-float">${t(160, 92, '⬇ negar', 'b cc')}</g>
    ${caixa(20, 104, 280, 44, 'Chove E NÃO molha', C.R, { i: 1 })}
    ${t(160, 178, 'MANÉ: MAntém a 1ª E Nega a 2ª', 'b')}`, 'Negação do se-então');

  D.pcQuant = () => svg(chips([
    [['TODO A é B', '≠ algum A não é B'], C.B], [['NENHUM A é B', '≠ algum A é B'], C.P],
    [['ALGUM A é B', '≠ nenhum A é B'], C.O], [['ALGUM A não é B', '≠ todo A é B'], C.T]]), 'Negação de quantificadores');

  D.pcPorcento = () => svg(barras([['+10%', 110, '× 1,10', C.G], ['+10% +10%', 121, '× 1,21 (não 1,20!)', C.B], ['−10%', 90, '× 0,90', C.R], ['+10% −10%', 99, '× 0,99', C.O]], 125), 'Multiplicadores');

  D.pcContagem = () => svg(vs({ t: '🔢 ORDEM IMPORTA', cor: C.O, l: [['permutação', 'e arranjo'], ['senhas, filas,', 'pódio'], ['n! = n·(n−1)…']] },
    { t: '👥 NÃO IMPORTA', cor: C.T, l: [['combinação'], ['equipes,', 'comissões'], ['C(6,2) = 15']] }), 'Contagem');

  /* ================= LEI ORGÂNICA ================= */
  D.pcOrganograma = () => svg(`
    <g class="a-pop">${ret(110, 6, 100, 30, C.N, 8)}${t(160, 25, 'Governador', 'w b')}</g>
    ${seta(160, 37, 160, 50)}
    <g class="a-pulse">${caixa(90, 52, 140, 34, 'Chefe da PCMG', C.R, { i: 1 })}</g>
    <path d="M160 88V100M40 100H280M40 100V110M120 100V110M200 100V110M280 100V110" class="ar dash" style="marker-end:none"/>
    ${caixa(4, 112, 72, 46, ['Chefia', 'Adjunta'], C.O, { i: 2, fs: 's' })}
    ${caixa(84, 112, 72, 46, ['Conselho', 'Superior'], C.P, { i: 3, fs: 's' })}
    ${caixa(164, 112, 72, 46, ['Correge-', 'doria'], C.B, { i: 4, fs: 's' })}
    ${caixa(244, 112, 72, 46, ['Acadepol,', 'Detran…'], C.K, { i: 5, fs: 's' })}
    ${t(120, 180, 'administração superior', 's m')}${t(280, 180, 'administração', 's m')}`, 'Estrutura da PCMG');

  D.pcChefe = () => svg(chips([
    [['👮 Delegado', 'em atividade'], C.R], [['🔝 Nível final', 'da carreira'], C.O],
    [['⏳ 20 anos', 'de serviço policial'], C.P], [['✍️ Nomeado', 'pelo Governador'], C.B],
    [['💼 Status de', 'Secretário de Estado'], C.T], [['🏛️ Preside', 'o Conselho Superior'], C.N]]), 'Chefe da PCMG');

  D.pcIn = () => svg(chips([
    [['INdeclinabilidade', 'dever de apurar'], C.R], [['INdelegabilidade', 'da atribuição'], C.O],
    [['INdivisibilidade', 'da investigação'], C.P], [['INevitabilidade', 'da atuação'], C.B],
    [['INafastabilidade', 'do serviço'], C.T], [['INdisponibilidade', 'do interesse público'], C.N]]), 'Princípios com IN');

  D.pcCarreiras = () => svg(chips([
    [['🕴️ Delegado', 'Direito'], C.R], [['📝 Escrivão', 'conforme edital'], C.B], [['🕵️ Investigador', 'conforme edital'], C.G],
    [['🩺 Médico-Legista', 'Medicina'], C.T], [['🔬 Perito Criminal', 'conforme edital'], C.P], [['📌 Total', '5 carreiras (art. 76)'], C.N]], { cols: 2 }), 'Carreiras policiais');

  D.pcJornada = () => svg(barras([['Semana', 40, '40 horas', C.B], ['Por dia', 8, 'máx. 8 h', C.G], ['Plantão', 12, 'até 12 h seguidas', C.O], ['Descanso', 12, '12 h após plantão', C.P]], 40), 'Jornada do policial civil');

  D.pcIngresso = () => svg(passos([['Provas e', 'títulos'], ['Psico-', 'técnico'], ['Exames', 'físicos'], ['Investig.', 'social'], ['Estágio', '3 anos']], C.R), 'Do concurso à estabilidade');

  D.pcPenas = () => svg(escada([['1', 'Repreensão (escrita)', C.G], ['2', 'Multa', C.T], ['3', 'Suspensão (até 90 dias)', C.Y], ['4', 'Demissão', C.O], ['5', 'Demissão a bem do serviço público', C.R], ['6', 'Cassação de aposentadoria/disponibilidade', C.N]]), 'Penas da Lei 5.406');

  D.pcCompetencia = () => svg(barras([['Teto', 90, 'suspensão até 90 dias', C.R], ['Órgão disc.', 60, 'aplica até 60 dias', C.O], ['Delegados', 10, 'até 10 dias', C.B]], 90), 'Quem aplica a suspensão');

  D.pcLmg = () => svg(`
    ${[['LEVE', C.G], ['MÉDIA', C.Y], ['GRAVE', C.R]].map(([r, c], i) => `<g class="a-cresce" ${atr(i, 0.3)}>${ret(20 + i * 100, 150 - (i + 1) * 40, 80, (i + 1) * 40, c, 8)}</g>${t(60 + i * 100, 170, r, 'b')}`).join('')}
    ${t(160, 24, 'Transgressões (art. 151)', 'b')}${t(160, 192, 'pela intensidade do dolo ou grau da culpa', 's m')}`, 'Classificação das transgressões');

  /* ================= ADMINISTRATIVO ================= */
  D.pcLimpe = () => svg(`
    ${[['L', 'Legali-|dade', C.R], ['I', 'Impesso-|alidade', C.O], ['M', 'Morali-|dade', C.Y], ['P', 'Publici-|dade', C.G], ['E', 'Eficiên-|cia', C.B]].map(([l, n, c], i) => `
      <g class="a-pop" ${atr(i, 0.25)}>${ret(8 + i * 62, 40, 56, 70, c, 12)}${t(36 + i * 62, 88, l, 'w g')}</g>
      ${tl(36 + i * 62, 130, n.split('|'), 's b')}`).join('')}
    ${t(160, 24, 'Art. 37 da Constituição', 'b')}`, 'Princípios LIMPE');

  D.pcPoderes = () => svg(chips([
    [['🪜 Hierárquico', 'ordena, delega, avoca'], C.B], [['🔨 Disciplinar', 'pune servidor'], C.R],
    [['📜 Regulamentar', 'decreto da lei'], C.P], [['🚧 De polícia', 'limita o particular'], C.O]]), 'Poderes administrativos');

  D.pcDescentral = () => svg(vs({ t: 'DESCONCENTRA', cor: C.B, l: [['mesma pessoa', 'jurídica'], ['cria ÓRGÃOS'], ['há hierarquia']] },
    { t: 'DESCENTRALIZA', cor: C.T, l: [['outra pessoa', 'jurídica'], ['autarquia, empresa', 'pública…'], ['só controle', '(tutela)']] }), 'Desconcentração e descentralização');

  D.pcComfifor = () => svg(chips([
    [['COMpetência', 'vinculado'], C.B], [['FInalidade', 'vinculado'], C.B], [['FORma', 'vinculado'], C.B],
    [['Motivo', 'pode ser discricionário'], C.O], [['OBjeto', 'pode ser discricionário'], C.O], [['Mérito', '= motivo + objeto'], C.N]]), 'Elementos do ato');

  D.pcAnulRev = () => svg(vs({ t: '❌ ANULAÇÃO', cor: C.R, l: [['ato ILEGAL'], ['Administração', 'ou Judiciário'], ['ex tunc', '(volta no tempo)']] },
    { t: '🔁 REVOGAÇÃO', cor: C.B, l: [['ato legal, mas', 'inconveniente'], ['só a', 'Administração'], ['ex nunc', '(daqui pra frente)']] }), 'Anulação e revogação');

  D.pcResp = () => svg(passos([['Agente', 'age'], ['Dano', 'à vítima'], ['Nexo', 'causal'], ['Estado', 'paga'], ['Cobra', 'agente', '(dolo/', 'culpa)']], C.T), 'Responsabilidade do Estado');

  D.pcImprob = () => svg(escada([['11', 'Art. 11 — Princípios (multa)', C.Y], ['10', 'Art. 10 — Lesão ao erário (até 12 anos)', C.O], ['9', 'Art. 9º — Enriquecimento (até 14 anos)', C.R]]), 'Tipos de improbidade');

  D.pcImprobNum = () => svg(barras([['Art. 9º', 14, '14 anos', C.R], ['Art. 10', 12, '12 anos', C.O], ['Prescrição', 8, '8 anos', C.B]], 14), 'Números da improbidade');

  /* ================= CONSTITUCIONAL ================= */
  D.pcCasa = () => svg(`
    <g class="a-pop"><path d="M40 90L110 40L180 90V170H40Z" style="fill:${C.Y}"/><rect x="95" y="120" width="30" height="50" style="fill:${C.N}"/></g>
    ${t(110, 190, 'casa = asilo inviolável', 's b')}
    ${[['🚨 Flagrante', C.R], ['🌊 Desastre', C.B], ['🚑 Socorro', C.G]].map(([r, c], i) => caixa(196, 20 + i * 40, 118, 32, r, c, { i: i + 1, fs: 's' })).join('')}
    ${t(255, 145, '↑ a qualquer hora', 's b')}
    <g class="a-pulse">${caixa(196, 154, 118, 36, ['⚖️ Ordem judicial', 'só de DIA'], C.P, { i: 4, fs: 's' })}</g>`, 'Inviolabilidade do domicílio');

  D.pcRemedios = () => svg(chips([
    [['Habeas corpus', 'liberdade de ir e vir'], C.R], [['Mandado de segurança', 'direito líquido e certo'], C.B],
    [['Habeas data', 'meus dados'], C.P], [['Mandado de injunção', 'falta de norma'], C.O],
    [['Ação popular', 'só o CIDADÃO'], C.G], [['HC é gratuito', 'qualquer pessoa impetra'], C.N]]), 'Remédios constitucionais');

  D.pcRaga = () => svg(vs({ t: 'IMPRESCRITÍVEIS', cor: C.P, l: [['RAcismo'], ['Grupos Armados', 'contra a ordem'], ['também', 'inafiançáveis']] },
    { t: 'SEM GRAÇA', cor: C.R, l: [['Tortura, Tráfico,', 'Terrorismo'], ['e Hediondos', '(3TH)'], ['inafiançáveis,', 'mas prescrevem']] }), 'Crimes na Constituição');

  D.pc144 = () => svg(chips([
    [['🦅 Polícia Federal', ''], C.B], [['🛣️ PRF', ''], C.Y], [['🚂 Pol. Ferroviária', ''], C.K],
    [['🕵️ Polícias Civis', 'judiciária, exceto militar'], C.R], [['👮 PM e Bombeiros', 'ostensivo e defesa civil'], C.O], [['🔐 Polícias Penais', 'EC 104/2019'], C.N]].map(([[a, b], c]) => [b ? [a, b] : a, c])), 'Órgãos do art. 144');

  D.pcDefesaSitio = () => svg(vs({ t: 'EST. DE DEFESA', cor: C.O, l: [['Presidente', 'DECRETA'], ['Congresso', 'aprecia DEPOIS'], ['até 30 dias', '+1 prorrogação']] },
    { t: 'EST. DE SÍTIO', cor: C.R, l: [['Presidente', 'SOLICITA antes'], ['Congresso', 'AUTORIZA'], ['30 dias por vez', '(guerra: enquanto durar)']] }), 'Estado de defesa e de sítio');

  /* ================= PENAL ================= */
  D.pcIter = () => svg(passos([['Cogitação', '(livre)'], ['Prepara-', 'ção'], ['Execução', '(tentativa)'], ['Consu-', 'mação'], ['Exauri-', 'mento']], C.R), 'Iter criminis');

  D.pcLuta = () => svg(`
    ${caixa(16, 30, 136, 120, ['LUGAR', '=', 'Ubiquidade', '(ação OU resultado)'], C.B, { i: 0 })}
    ${caixa(168, 30, 136, 120, ['TEMPO', '=', 'Atividade', '(momento da ação)'], C.R, { i: 1 })}
    <g class="a-pulse">${t(160, 182, 'L.U.T.A.', 'g cc')}</g>`, 'Teoria LUTA');

  D.pcExcludentes = () => svg(chips([
    [['Estado de', 'necessidade'], C.O], [['Legítima', 'defesa'], C.R],
    [['Estrito cumprimento', 'do dever legal'], C.B], [['Exercício regular', 'de direito'], C.G]], { titulo: 'Excluem a ILICITUDE (art. 23)' }), 'Excludentes de ilicitude');

  D.pcPatrimonio = () => svg(chips([
    [['🤫 Furto', 'subtrai SEM violência'], C.B], [['🔫 Roubo', 'violência/ameaça'], C.R],
    [['📞 Extorsão', 'obriga a FAZER'], C.O], [['🎭 Estelionato', 'engana (fraude)'], C.P]]), 'Crimes contra o patrimônio');

  D.pcConcussao = () => svg(vs({ t: '😠 CONCUSSÃO', cor: C.R, l: [['funcionário', 'EXIGE'], ['vantagem', 'indevida'], ['art. 316']] },
    { t: '🤝 CORRUPÇÃO', cor: C.O, l: [['SOLICITA, RECEBE', 'ou ACEITA promessa'], ['quem oferece:', 'corrupção ativa'], ['art. 317']] }), 'Concussão e corrupção');

  D.pcPeculato = () => svg(`
    ${caixa(10, 20, 300, 40, 'Peculato CULPOSO: reparou o dano?', C.N, { i: 0 })}
    ${seta(90, 62, 90, 90)}${seta(230, 62, 230, 90)}
    ${caixa(10, 94, 150, 60, ['ANTES da sentença', 'irrecorrível'], C.G, { i: 1 })}
    ${caixa(170, 94, 140, 60, ['DEPOIS da', 'sentença'], C.O, { i: 2 })}
    ${t(85, 180, '✅ extingue a punibilidade', 's b')}${t(240, 180, '½ reduz a pena', 's b')}`, 'Peculato culposo');

  /* ================= PROCESSO PENAL ================= */
  D.pcPrazosIP = () => svg(barras([['Preso', 10, '10 dias (CPP)', C.R], ['Solto', 30, '30 dias (CPP)', C.B], ['Drogas preso', 30, '30 dias', C.O], ['Drogas solto', 90, '90 dias', C.P]], 90), 'Prazos do inquérito');

  D.pcIPcarac = () => svg(chips([
    [['✍️ Escrito', ''], C.B], [['🤫 Sigiloso', ''], C.P], [['🚀 Oficioso', 'de ofício'], C.O],
    [['🧩 Dispensável', 'MP pode dispensar'], C.T], [['🔎 Inquisitivo', 'sem contraditório'], C.R], [['🔒 Indisponível', 'delegado NÃO arquiva'], C.N]].map(([[a, b], c]) => [b ? [a, b] : a, c])), 'Características do inquérito');

  D.pcFlagrante = () => svg(`
    <line x1="20" y1="60" x2="300" y2="60" class="sc"/>
    ${[['Acaba de', 'cometer', 'PRÓPRIO', C.R], ['Perseguido', 'logo APÓS', 'IMPRÓPRIO', C.O], ['Encontrado', 'logo DEPOIS', 'PRESUMIDO', C.B]].map(([a, b, r, c], i) => `
      <g class="a-pop" ${atr(i, 0.35)}><circle cx="${50 + i * 110}" cy="60" r="12" style="fill:${c}"/></g>
      ${caixa(8 + i * 106, 86, 96, 50, [a, b], c, { i, fs: 's' })}${t(56 + i * 106, 158, r, 'b')}`).join('')}
    <circle r="6" style="fill:${C.Y}"><animateMotion dur="3s" repeatCount="indefinite" path="M20 60 H300"/></circle>
    ${t(160, 28, 'Tipos de flagrante (art. 302)', 'b')}${t(160, 186, 'quanto mais longe do crime, mais "presumido"', 's m')}`, 'Tipos de flagrante');

  D.pcFlagTipos = () => svg(chips([
    [['❌ Preparado', 'crime impossível'], C.R], [['✅ Esperado', 'válido: só aguarda'], C.G],
    [['🚫 Forjado', 'prova plantada'], C.N], [['⏸️ Diferido', 'ação controlada'], C.B]]), 'Flagrante preparado, esperado, forjado');

  D.pcCustodia = () => svg(`
    ${['Reconh.', 'Isolar', 'Fixar', 'Coletar', 'Acondic.', 'Transp.', 'Receber', 'Process.', 'Armazen.', 'Descarte'].map((r, i) => {
      const x = 8 + (i % 5) * 62, y = i < 5 ? 30 : 118;
      return caixa(x, y, 56, 56, [String(i + 1), r], i < 5 ? C.B : C.P, { i, fs: 's' });
    }).join('')}
    ${t(160, 18, 'Cadeia de custódia (art. 158-B)', 'b')}${t(160, 106, '⬇ local do crime → laboratório ⬇', 's m')}`, 'Cadeia de custódia');

  D.pcCustodiaAud = () => svg(passos([['Prisão', ''], ['Avisa', 'juiz e', 'família'], ['Nota de', 'culpa', '24 h'], ['Auto ao', 'juiz', '24 h'], ['Custódia', '24 h']].map(l => l.filter(Boolean)), C.O), 'Depois do flagrante');

  /* ================= LEGISLAÇÃO EXTRAVAGANTE ================= */
  D.pcPosse = () => svg(vs({ t: '🏠 POSSE (art. 12)', cor: C.B, l: [['arma em casa', 'ou no trabalho'], ['detenção', '1 a 3 anos'], ['menos grave']] },
    { t: '🚶 PORTE (art. 14)', cor: C.R, l: [['arma fora', '(rua, carro)'], ['reclusão', '2 a 4 anos'], ['mais grave']] }), 'Posse e porte');

  D.pcProgressao = () => svg(barras([['Primário', 40, '40%', C.G], ['Prim. + morte', 50, '50%', C.Y], ['Reincidente', 60, '60%', C.O], ['Reinc. + morte', 70, '70%', C.R]], 70), 'Progressão em hediondos');

  D.pcAgif = () => svg(`
    ${t(160, 24, 'Hediondos são insuscetíveis de:', 'b')}
    ${[['A', 'nistia'], ['G', 'raça'], ['I', 'ndulto'], ['F', 'iança']].map(([l, r], i) => `<g class="a-pop" ${atr(i, 0.3)}>${ret(14 + i * 76, 44, 64, 64, [C.R, C.O, C.P, C.N][i], 14)}${t(46 + i * 76, 88, l, 'w g')}</g>${t(46 + i * 76, 128, l + r, 'b')}`).join('')}
    ${t(160, 162, 'Tráfico privilegiado NÃO é hediondo', 's b')}${t(160, 182, 'Equiparados: tráfico, tortura, terrorismo', 's m')}`, 'Hediondos AGIF');

  D.pcViolencias = () => svg(chips([
    [['👊 Física', ''], C.R], [['🧠 Psicológica', ''], C.P], [['🚫 Sexual', ''], C.Pk],
    [['💳 Patrimonial', ''], C.O], [['🗯️ Moral', 'ofensa à honra'], C.B], [['🏠 Sem coabitação', 'a lei se aplica'], C.N]].map(([[a, b], c]) => [b ? [a, b] : a, c])), 'Formas de violência');

  D.pcGrupos = () => svg(barras([['Assoc. tráfico', 2, '2 ou mais', C.O], ['Assoc. crimin.', 3, '3 ou mais', C.P], ['ORCRIM', 4, '4 ou mais', C.R]], 4), 'Quantas pessoas?');

  D.pcIntercepta = () => svg(chips([
    [['⚖️ Ordem do JUIZ', ''], C.P], [['🔒 Só crime com', 'RECLUSÃO'], C.R],
    [['⏱️ 15 dias', 'renováveis'], C.B], [['🕵️ Pedido', 'delegado ou MP'], C.G]].map(([[a, b], c]) => [b ? [a, b] : a, c])), 'Interceptação telefônica');

  /* ================= MEDICINA LEGAL ================= */
  D.pcInstrumentos = () => svg(chips([
    [['📌 Perfurante', '→ punctória'], C.B], [['🔪 Cortante', '→ incisa'], C.R], [['🔨 Contundente', '→ contusa'], C.K],
    [['🗡️ Perfurocortante', '→ perfuroincisa'], C.P], [['🔫 Perfurocontundente', '→ perfurocontusa'], C.N], [['🪓 Cortocontundente', '→ cortocontusa'], C.O]]), 'Instrumento e lesão');

  D.pcTiro = () => svg(`
    <rect x="130" y="20" width="60" height="150" rx="8" style="fill:#fcd9b6"/>
    <g class="a-pulse"><circle cx="130" cy="95" r="22" style="fill:${C.K}" opacity=".45"/><circle cx="130" cy="95" r="14" style="fill:${C.N}" opacity=".5"/></g>
    <circle cx="130" cy="95" r="6" style="fill:${C.R}"/>
    <path d="M196 95l14 -8M196 95l16 2M196 95l12 12M196 95l-2 -14" style="stroke:${C.R};stroke-width:3"/>
    <circle r="4" style="fill:${C.N}"><animateMotion dur="2.4s" repeatCount="indefinite" path="M20 95 H230"/></circle>
    ${tl(62, 40, ['ENTRADA', 'menor, bordas', 'para dentro'], 's b')}${tl(62, 140, ['curta distância:', 'tatuagem +', 'esfumaçamento'], 's m')}
    ${tl(262, 60, ['SAÍDA', 'maior, bordas', 'para fora,', 'sem orlas'], 's b')}`, 'Entrada e saída de projétil');

  D.pcLesao = () => svg(vs({ t: '🟠 GRAVE', cor: C.O, l: [['incapacidade', '> 30 dias'], ['perigo de vida'], ['DEBILIDADE', 'permanente']] },
    { t: '🔴 GRAVÍSSIMA', cor: C.R, l: [['incapacidade', 'PERMANENTE'], ['PERDA de membro,', 'sentido ou função'], ['deformidade', 'permanente; aborto']] }), 'Lesão grave e gravíssima');

  D.pcCronologia = () => svg(barras([['Rigidez', 2, 'começa 1–2 h', C.B], ['Livores', 3, 'surgem 2–3 h', C.P], ['Fixação', 12, 'livores fixos 8–12 h', C.O], ['Mancha verde', 24, '18–24 h (FID)', C.G], ['Rigidez some', 36, '24–36 h', C.K]], 36), 'Relógio do cadáver');

  D.pcSulco = () => svg(`
    ${[[60, 'Enforcar', C.R, 'M30 120 Q60 96 90 84', 'oblíquo'], [160, 'Estrangular', C.B, 'M130 118 H190', 'horizontal'], [260, 'Esganar', C.P, '', 'mãos, unhas']].map(([x, r, c, d, s], i) => `
      <g class="a-pop" ${atr(i, 0.3)}><ellipse cx="${x}" cy="110" rx="36" ry="46" style="fill:#fcd9b6"/>
      ${d ? `<path d="${d}" style="stroke:${c};stroke-width:5;fill:none"/>` : `<circle cx="${x - 14}" cy="108" r="5" style="fill:${c}"/><circle cx="${x + 2}" cy="114" r="5" style="fill:${c}"/><circle cx="${x + 16}" cy="106" r="5" style="fill:${c}"/>`}</g>
      ${t(x, 40, r, 'b')}${t(x, 182, s, 's m')}`).join('')}`, 'Sulcos no pescoço');

  D.pcPutrefacao = () => svg(passos([['Colora-', 'ção', '(verde)'], ['Gasosa', '(incha)'], ['Coliqua-', 'tiva', '(desfaz)'], ['Esquele-', 'tização']], C.G), 'Fases da putrefação');

  D.pcVucetich = () => svg(`
    ${[['ARCO', 'A / 1', 'sem delta', C.B, 0], ['PRES. INTERNA', 'I / 2', 'delta dir.', C.O, 1], ['PRES. EXTERNA', 'E / 3', 'delta esq.', C.P, 2], ['VERTICILO', 'V / 4', 'dois deltas', C.R, 3]].map(([r, l, d, c, k], i) => {
      const x = 8 + i * 78, cx = x + 35;
      const deltas = k === 0 ? '' : k === 1 ? `<path d="M${cx + 18} 92l6 10h-12z" style="fill:${C.Y}"/>` : k === 2 ? `<path d="M${cx - 18} 92l6 10h-12z" style="fill:${C.Y}"/>` : `<path d="M${cx + 20} 92l6 10h-12zM${cx - 20} 92l6 10h-12z" style="fill:${C.Y}"/>`;
      return `<g class="a-pop" ${atr(i, 0.3)}>${ret(x, 40, 70, 90, c, 12)}
        ${k === 3 ? `<circle cx="${cx}" cy="78" r="8" class="sc" style="stroke:#fff"/><circle cx="${cx}" cy="78" r="16" class="sc" style="stroke:#fff"/>` : k === 0 ? `<path d="M${cx - 22} 90Q${cx} 60 ${cx + 22} 90M${cx - 22} 80Q${cx} 52 ${cx + 22} 80" class="sc" style="stroke:#fff"/>` : `<path d="M${cx - 14} 96V72Q${cx} 56 ${cx + 14} 72V96" class="sc" style="stroke:#fff"/>`}
        ${deltas}${t(cx, 122, l, 'w b')}</g>${t(cx, 148, r.split(' ')[0], 's b')}${t(cx, 162, r.split(' ')[1] || '', 's b')}${t(cx, 182, d, 's m')}`;
    }).join('')}
    ${t(160, 22, 'Vucetich: conte os deltas (▲)', 'b')}`, 'Datiloscopia');

  D.pcOdontoLegal = () => svg(`
    ${[0, 1, 2, 3, 4, 5, 6].map(i => dente(22 + i * 40, 40, 0.8, { tipo: i < 2 || i > 4 ? 'molar' : 'incisivo', cor: i === 2 ? C.Y : i === 5 ? '#cbd5e1' : '#fff' })).join('')}
    <g class="a-pulse"><circle cx="102" cy="58" r="20" class="sc"/></g>
    ${t(160, 120, 'Arcada dentária: resiste ao fogo e ao tempo', 'b')}
    ${t(160, 142, 'compara com prontuário e radiografias', 's m')}
    ${t(160, 166, 'também: marcas de mordida e idade estimada', 's m')}`, 'Odontologia legal');

  D.pcLaudo = () => svg(passos([['Preâm-', 'bulo'], ['Histó-', 'rico'], ['DESCRI-', 'ÇÃO ⭐'], ['Discus-', 'são'], ['Conclu-', 'são']], C.T), 'Partes do laudo');

  /* ================= CRIMINOLOGIA ================= */
  D.pcObjetos = () => svg(`
    <g class="a-pulse">${caixa(110, 76, 100, 48, 'CRIMINOLOGIA', C.N, { i: 0, fs: 's' })}</g>
    ${[['Delito', 20, 20, C.R], ['Delinquente', 200, 20, C.O], ['Vítima', 20, 140, C.B], ['Controle social', 200, 140, C.P]].map(([r, x, y, c], i) => caixa(x, y, 100, 40, r, c, { i: i + 1, fs: 's' })).join('')}
    ${seta(120, 74, 100, 62)}${seta(200, 74, 220, 62)}${seta(120, 126, 100, 138)}${seta(200, 126, 220, 138)}`, 'Objetos da criminologia');

  D.pcVitimizacao = () => svg(escada([['1ª', 'Primária — o dano do próprio crime', C.R], ['2ª', 'Secundária — polícia, perícia, justiça (sistema)', C.O], ['3ª', 'Terciária — família e comunidade', C.P]]), 'Vitimização');

  D.pcPrevencao = () => svg(chips([
    [['1ª Primária', 'educação, emprego'], C.G], [['2ª Secundária', 'onde o crime aparece'], C.B],
    [['3ª Terciária', 'o preso'], C.P], [['Cifra negra', 'crimes não registrados'], C.N]]), 'Prevenção e cifras');

  D.pcEscolas = () => svg(escada([['⚖️', 'Clássica — Beccaria: livre-arbítrio', C.B], ['🧬', 'Positiva — Lombroso: criminoso nato', C.O], ['🏙️', 'Chicago — ecologia urbana', C.T], ['🤝', 'Sutherland — o crime se aprende', C.G], ['🏷️', 'Labelling — o rótulo cria o desviante', C.P], ['✊', 'Crítica — sistema e classes sociais', C.R]]), 'Escolas criminológicas');

  D.pcMerton = () => svg(chips([
    [['Conformidade', 'meta ✓ meio ✓'], C.G], [['INOVAÇÃO', 'meta ✓ meio ✗ (crime)'], C.R],
    [['Ritualismo', 'meta ✗ meio ✓'], C.B], [['Retraimento', 'meta ✗ meio ✗'], C.K],
    [['Rebelião', 'troca metas e meios'], C.P], [['Anomia', 'metas × meios legítimos'], C.N]]), 'Adaptações de Merton');

  D.pcConsenso = () => svg(vs({ t: '🤝 CONSENSO', cor: C.B, l: [['Escola de', 'Chicago'], ['Associação', 'diferencial'], ['Anomia e', 'subculturas']] },
    { t: '⚡ CONFLITO', cor: C.R, l: [['Labelling', 'approach'], ['Criminologia', 'crítica'], ['(marxista,', 'Baratta)']] }), 'Consenso e conflito');

  /* ================= DIREITOS HUMANOS ================= */
  D.pcGeracoes = () => svg(`
    ${[['1ª', 'LIBERDADE', 'civis e políticos', C.B], ['2ª', 'IGUALDADE', 'saúde, educação', C.R], ['3ª', 'FRATERNIDADE', 'paz, ambiente', C.G]].map(([n, r, d, c], i) => `
      <g class="a-cresce" ${atr(i, 0.35)}>${ret(12 + i * 102, 140 - (i + 1) * 36, 92, (i + 1) * 36 + 10, c, 10)}${t(58 + i * 102, 140 - (i + 1) * 36 + 26, n, 'w g')}</g>
      ${t(58 + i * 102, 172, r, 'b')}${t(58 + i * 102, 188, d, 's m')}`).join('')}
    ${t(160, 18, 'O lema da Revolução Francesa', 's m')}`, 'Gerações dos direitos humanos');

  D.pcMarcos = () => svg(passos([['1215', 'Magna', 'Carta'], ['1789', 'Declar.', 'francesa'], ['1948', 'DUDH', '(ONU)'], ['1966', 'Pactos', 'ONU'], ['1969', 'San José']], C.B), 'Marcos históricos');

  D.pcForca = () => svg(chips([
    [['⚖️ Legalidade', 'base na lei'], C.B], [['❗ Necessidade', 'só se preciso'], C.O],
    [['📏 Proporcionalidade', 'na medida certa'], C.P], [['🔫 Arma de fogo', 'último recurso'], C.R]]), 'Uso da força (ONU, 1990)');

  D.pcComissaoCorte = () => svg(`
    ${caixa(8, 76, 80, 50, ['👤 Vítima', 'ou ONG'], C.K, { i: 0, fs: 's' })}${seta(90, 101, 110, 101)}
    ${caixa(114, 64, 92, 74, ['📨 COMISSÃO', 'Washington', 'investiga'], C.B, { i: 1, fs: 's' })}${seta(208, 101, 228, 101)}
    <g class="a-pulse">${caixa(232, 64, 80, 74, ['⚖️ CORTE', 'San José', 'condena'], C.P, { i: 2, fs: 's' })}</g>
    ${t(160, 30, 'Sistema interamericano (OEA)', 'b')}${t(160, 170, 'A pessoa NÃO vai direto à Corte', 's b')}${t(160, 186, 'Brasil aceita a Corte desde 1998', 's m')}`, 'Comissão e Corte');

  D.pcTratados = () => svg(`
    <g class="a-pop"><path d="M160 14L250 74H70Z" style="fill:${C.R}"/></g>${t(160, 62, 'CF + emendas', 'w s')}
    <g class="a-pop" ${atr(1)}><path d="M70 80H250L280 120H40Z" style="fill:${C.P}"/></g>${t(160, 106, 'SUPRALEGAL', 'w b')}
    <g class="a-pop" ${atr(2)}><path d="M40 126H280L310 166H10Z" style="fill:${C.B}"/></g>${t(160, 152, 'Leis ordinárias', 'w b')}
    ${t(160, 186, 'DH com 3/5 e 2 turnos = emenda · sem o rito = supralegal', 's m')}`, 'Hierarquia dos tratados');

  D.pcIdc = () => svg(passos([['Grave', 'violação', 'de DH'], ['PGR', 'pede'], ['STJ', 'decide'], ['Justiça', 'Federal']], C.P), 'Federalização (IDC)');
})();
