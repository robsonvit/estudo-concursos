/* Jogos de Odontologia. Formato igual ao de jogos-port.js. */
window.JOGOS = window.JOGOS || {};
(() => {
  const J = (window.JOGOS['odonto-conceicao-ipanema'] = window.JOGOS['odonto-conceicao-ipanema'] || {});

  J.anest = {
    cor: '#e11d48', dg: 'tubete',
    aula: [['O tubete e a conta', 'tubete', [0, 2]], ['Doses máximas', 'doses', [1]], ['Vasoconstritor, cardiopata e gestante', 'coracao', [3, 4]], ['Bloqueio e complicações', null, [5, 6, 7]]],
    ordem: { h: 'Passo a passo do cálculo de tubetes', i: ['Peso × dose por kg', 'Limitar ao máximo absoluto', 'Achar mg por tubete (% × 18)', 'Dividir mg total por mg do tubete', 'Resultado = número de tubetes'] },
    pares: [['Lidocaína', '4,4 mg/kg · máx. 300 mg'], ['Articaína', '7 mg/kg · máx. 500 mg'], ['Prilocaína', '6 mg/kg · máx. 400 mg'], ['Bupivacaína', '1,3 mg/kg · máx. 90 mg'], ['Tubete 2%', '36 mg'], ['Tubete 4%', '72 mg']],
    vf: [['Um tubete tem 1,8 mL.', true, 'Base de todas as contas.'],
      ['Lidocaína 2% tem 20 mg por tubete.', false, '2% = 20 mg/mL × 1,8 = 36 mg.'],
      ['Para gestante, a escolha é lidocaína 2% com epinefrina 1:100.000.', true, 'Evitar prilocaína com felipressina.'],
      ['No cardiopata, o máximo de epinefrina é 0,04 mg.', true, 'Cerca de 2 tubetes 1:100.000.'],
      ['A bupivacaína é anestésico de curta duração.', false, 'É de longa duração.'],
      ['Paralisia facial transitória ocorre por anestésico na parótida.', true, 'Agulha posicionada muito para trás no bloqueio.']],
    lac: [['Lidocaína 2% = ___ mg por tubete.', '36', ['20', '54', '72']], ['70 kg de lidocaína 2%: 300 mg ÷ 36 = ___ tubetes.', '8,3', ['10', '6', '12,5']], ['Anestesia do vestibular dos molares inferiores: nervo ___.', 'bucal', ['lingual', 'mentual', 'incisivo']]]
  };

  J.carie = {
    cor: '#f59e0b', dg: 'stephan',
    aula: [['Doença biofilme-açúcar dependente', 'keyes', [0, 1]], ['pH crítico e curva de Stephan', 'stephan', [2]], ['Flúor: como usar', 'pasta', [3, 4, 5, 6]], ['Fluorose e ICDAS', null, [7, 8]]],
    ordem: { h: 'Monte a curva de Stephan', i: ['Ingestão de açúcar', 'Bactérias fermentam', 'pH cai abaixo de 5,5', 'Esmalte desmineraliza', 'Saliva tampona e o pH volta (30–60 min)'] },
    pares: [['S. mutans', 'Início da lesão'], ['Lactobacillus', 'Progressão em dentina'], ['pH 5,5', 'Crítico do esmalte'], ['5 mg F/kg', 'Dose provavelmente tóxica'], ['Grão de arroz', 'Menores de 3 anos'], ['0,7 mg F/L', 'Água fluoretada']],
    vf: [['A ação principal do flúor é sistêmica.', false, 'É tópica: diminui a desmineralização e aumenta a remineralização.'],
      ['Dentifrício de 1.000 a 1.500 ppm serve para todas as idades.', true, 'O que muda é a quantidade.'],
      ['Newbrun acrescentou o tempo à tríade de Keyes.', true, 'Hospedeiro, microbiota, dieta + tempo.'],
      ['ICDAS 3 é microcavidade em esmalte.', true, '4 = sombra de dentina.'],
      ['A fluorapatita tem pH crítico mais alto que a hidroxiapatita.', false, 'É mais baixo (~4,5): mais resistente.'],
      ['Fluoretação da água é obrigatória no Brasil.', true, 'Lei 6.050/1974.']],
    lac: [['pH crítico do esmalte: ___.', '5,5', ['4,5', '6,5', '7,0']], ['De 3 a 6 anos: pasta do tamanho de um grão de ___.', 'ervilha', ['arroz', 'feijão', 'milho']], ['Dose provavelmente tóxica: ___ mg F/kg.', '5', ['1', '10', '0,5']]]
  };

  J.dent = {
    cor: '#0ea5e9', dg: 'black',
    aula: [['Classes de Black', 'black', [0]], ['Ionômero × resina', 'civresina', [1, 2, 3]], ['Adesão e proteção pulpar', 'condic', [4, 5, 6]]],
    ordem: { h: 'Sequência da restauração adesiva (condicionamento total)', i: ['Condicionar com ácido fosfórico 37%', 'Lavar e secar sem desidratar a dentina', 'Aplicar o sistema adesivo', 'Fotopolimerizar', 'Inserir resina em incrementos de até 2 mm'] },
    pares: [['Classe I', 'Fóssulas e fissuras'], ['Classe II', 'Proximal de posteriores'], ['Classe III', 'Proximal de anteriores sem ângulo'], ['Classe IV', 'Proximal de anteriores com ângulo'], ['Classe V', 'Terço cervical'], ['Classe VI', 'Bordas incisais e cúspides']],
    vf: [['O ionômero de vidro tem adesão química e libera flúor.', true, 'Por isso é o material do ART.'],
      ['A resina composta não sofre contração de polimerização.', false, 'Contrai: por isso os incrementos de até 2 mm.'],
      ['A Classe I tem o maior fator C.', true, 'Fator C = 5: mais estresse.'],
      ['A dentina é condicionada por 30 segundos.', false, 'Esmalte 30 s, dentina 15 s.'],
      ['A camada híbrida foi descrita por Nakabayashi.', true, 'Resina infiltrada no colágeno.'],
      ['MTA pode ser usado em capeamento pulpar direto.', true, 'Assim como o hidróxido de cálcio.']],
    lac: [['Fator C = superfícies aderidas ÷ superfícies ___.', 'livres', ['totais', 'proximais', 'oclusais']], ['Incrementos de resina de até ___ mm.', '2', ['4', '1', '5']], ['Ácido fosfórico a ___%.', '37', ['10', '17', '50']]]
  };

  J.perio = {
    cor: '#ec4899', dg: 'sonda',
    aula: [['Estágios e graus (2017)', 'estagios', [0, 1, 2]], ['Saúde, gengivite e NIC', 'sonda', [3, 4]], ['CPI e curetas Gracey', 'gracey', [5, 6]], ['Doenças necrosantes', null, [7]]],
    ordem: { h: 'Coloque os estágios da periodontite em ordem', i: ['Estágio I: 1–2 mm', 'Estágio II: 3–4 mm', 'Estágio III: ≥ 5 mm, até 4 dentes perdidos', 'Estágio IV: ≥ 5 mm, 5 ou mais dentes perdidos'] },
    pares: [['Gracey 5-6', 'Anteriores'], ['Gracey 7-8', 'Faces livres de posteriores'], ['Gracey 11-12', 'Mesial de posteriores'], ['Gracey 13-14', 'Distal de posteriores'], ['Grau C', 'Progressão rápida'], ['CPI 4', 'Bolsa ≥ 6 mm']],
    vf: [['Estágio indica a velocidade de progressão.', false, 'Estágio = gravidade/extensão. Grau = velocidade.'],
      ['Fumar 10 ou mais cigarros por dia leva ao Grau C.', true, 'Menos de 10 → B.'],
      ['Gengivite tem perda de inserção.', false, 'Gengivite: sangramento ≥ 10% sem perda de inserção.'],
      ['NIC = profundidade de sondagem + recessão.', true, 'Mede a perda de inserção real.'],
      ['A cureta Gracey corta com uma borda só.', true, 'A universal corta com as duas.'],
      ['HbA1c ≥ 7% leva ao Grau C.', true, 'Menor que 7% → B.']],
    lac: [['Saúde gengival: sangramento em menos de ___% dos sítios.', '10', ['20', '5', '30']], ['Gracey para distal de posteriores: ___.', '13-14', ['11-12', '7-8', '5-6']], ['CPI 3 = bolsa de ___ mm.', '4–5', ['≥ 6', '2–3', '1']]]
  };

  J.endo = {
    cor: '#dc2626', dg: 'polpa',
    aula: [['Reversível × irreversível', 'polpa', [0, 1, 2]], ['Periápice: dor, abscesso e fístula', 'abscesso', [3, 4, 5]], ['Irrigantes', 'irrigantes', [6]], ['Odontometria e medicação', 'lima', [7, 8, 9]]],
    ordem: { h: 'Coloque em ordem a evolução da doença pulpar', i: ['Pulpite reversível', 'Pulpite irreversível', 'Necrose pulpar', 'Periodontite apical', 'Abscesso apical'] },
    pares: [['Hipoclorito', 'Dissolve tecido orgânico'], ['EDTA 17%', 'Remove smear layer'], ['Clorexidina 2%', 'Substantividade'], ['Dor espontânea', 'Pulpite irreversível'], ['Fístula', 'Abscesso crônico'], ['Dor à percussão', 'Periodontite apical']],
    vf: [['Dor provocada e curta indica pulpite reversível.', true, 'Some ao remover o estímulo.'],
      ['Abscesso agudo sempre exige antibiótico.', false, 'Só com sinais sistêmicos ou disseminação. O principal é drenar.'],
      ['A clorexidina dissolve tecido orgânico.', false, 'Quem dissolve é o hipoclorito.'],
      ['Comprimento de trabalho ≈ 1 mm aquém do ápice radiográfico.', true, 'O localizador apical ajuda.'],
      ['Hidróxido de cálcio é medicação intracanal clássica.', true, 'pH alto e antimicrobiano.'],
      ['No acidente com hipoclorito, a compressa inicial é quente.', false, 'Fria nas primeiras horas.']],
    lac: [['Pulpite irreversível: tratamento = ___.', 'pulpectomia', ['restauração', 'exodontia sempre', 'pulpotomia em adulto']], ['Abscesso com fístula = abscesso ___.', 'crônico', ['agudo', 'fênix', 'lateral']], ['EDTA a ___%.', '17', ['2', '5,25', '37']]]
  };

  J.cirur = {
    cor: '#64748b', dg: 'winter',
    aula: [['Fórceps', 'forceps', [0]], ['Terceiros molares', 'winter', [1, 2]], ['Alveolite e hemostasia', 'alveolite', [3, 4]], ['Seio maxilar e retalhos', null, [5, 6]]],
    ordem: { h: 'Etapas de uma exodontia simples', i: ['Anestesia', 'Sindesmotomia', 'Luxação (alavanca ou fórceps)', 'Remoção do dente', 'Curetagem e compressão com gaze'] },
    pares: [['150', 'Superiores (anteriores e pré)'], ['151', 'Inferiores'], ['18R / 18L', 'Molares superiores'], ['17 e 16', 'Molares inferiores'], ['69', 'Raízes'], ['Distoangular inferior', 'O mais difícil']],
    vf: [['O terceiro molar inferior mais comum é o mesioangular.', true, 'E o distoangular é o mais difícil.'],
      ['Alveolite aparece no mesmo dia da extração.', false, 'Aparece de 2 a 4 dias depois.'],
      ['O fórceps 16 é conhecido como "chifre de vaca".', true, 'Para molares inferiores.'],
      ['Comunicação buco-sinusal menor que 2 mm costuma fechar sozinha.', true, 'O coágulo fecha. Maior exige retalho.'],
      ['A base do retalho deve ser mais estreita que a ponta.', false, 'Base mais larga para boa irrigação.'],
      ['Pell e Gregory classificam pela relação com o ramo e pela profundidade.', true, 'Classes I-III e posições A-C.']],
    lac: [['Fórceps para molares superiores: ___.', '18R/18L', ['151', '69', '17']], ['Alveolite: dor ___ dias após a extração.', '2 a 4', ['10 a 15', '1 hora', '30']], ['Teste para comunicação buco-sinusal: manobra de ___.', 'Valsalva', ['Heimlich', 'Trendelenburg', 'Schiller']]]
  };

  J.farm = {
    cor: '#8b5cf6', dg: 'relogio',
    aula: [['Profilaxia de endocardite', 'relogio', [0, 1]], ['Antibióticos e analgésicos', null, [2, 3, 4]], ['Gestante', 'gestante', [5]], ['Emergências e RCP', 'rcp', [6, 7]]],
    ordem: { h: 'Conduta na síncope', i: ['Parar o procedimento', 'Deitar com as pernas elevadas', 'Afrouxar as roupas', 'Oferecer oxigênio', 'Monitorar os sinais vitais'] },
    pares: [['Endocardite', 'Amoxicilina 2 g, 30–60 min antes'], ['Anafilaxia', 'Adrenalina IM 0,3–0,5 mg'], ['Asma', 'Salbutamol inalatório'], ['Angina', 'Nitrato sublingual'], ['Hipoglicemia consciente', 'Açúcar oral'], ['Gestante com dor', 'Paracetamol']],
    vf: [['A síncope é a emergência mais comum no consultório.', true, 'Conduta: deitar e elevar as pernas.'],
      ['Na anafilaxia, a adrenalina é subcutânea.', false, 'É intramuscular, na coxa.'],
      ['Tetraciclina é segura na gestação.', false, 'Mancha os dentes do bebê.'],
      ['Na RCP: 100 a 120 compressões por minuto.', true, 'Profundidade de 5 a 6 cm.'],
      ['Alérgico à penicilina: azitromicina 500 mg na profilaxia.', true, 'Ou claritromicina 500 mg.'],
      ['Paracetamol pode passar de 4 g por dia sem risco.', false, 'Máximo 4 g/dia: risco ao fígado.']],
    lac: [['Profilaxia: amoxicilina ___ VO.', '2 g', ['500 mg', '1 g', '3 g']], ['RCP sem via aérea avançada: ___.', '30:2', ['15:2', '5:1', '30:5']], ['Criança na profilaxia: ___ mg/kg de amoxicilina.', '50', ['10', '25', '100']]]
  };

  J.estomato = {
    cor: '#f43f5e', dg: 'risco',
    aula: [['Lesões potencialmente malignas', 'risco', [0, 1]], ['Câncer bucal', 'lingua', [2]], ['Brancas e ulceradas', 'aftaherpes', [3, 4, 5]], ['Cistos e tumores', 'cistos', [6, 7]], ['Glândulas e biópsia', null, [8, 9]]],
    ordem: { h: 'Passos da biópsia', i: ['Avaliar a lesão', 'Escolher incisional ou excisional', 'Remover o fragmento', 'Fixar em formol 10%', 'Enviar ao patologista com a ficha'] },
    pares: [['Leucoplasia', 'Branca, não sai na raspagem'], ['Eritroplasia', 'Maior risco de malignizar'], ['Candidíase', 'Branca que sai na raspagem'], ['Líquen plano', 'Estrias de Wickham'], ['Ceratocisto', 'Recidiva alta'], ['Mucocele', 'Lábio inferior']],
    vf: [['A leucoplasia é a lesão potencialmente maligna mais comum.', true, 'Mas a eritroplasia é a mais perigosa.'],
      ['O CEC é cerca de 90% dos cânceres de boca.', true, 'Carcinoma espinocelular.'],
      ['Afta aparece na mucosa queratinizada.', false, 'Afta = mucosa solta. Herpes recorrente = mucosa presa (palato duro, gengiva).'],
      ['O cisto radicular é o mais comum e o dente não tem vitalidade.', true, 'Ligado à necrose pulpar.'],
      ['Ameloblastoma é maligno.', false, 'É benigno, mas agressivo ("bolhas de sabão").'],
      ['Biópsia incisional é para lesão grande ou suspeita de câncer.', true, 'Excisional é para lesão pequena.']],
    lac: [['Local mais comum do câncer de boca: borda lateral da ___.', 'língua', ['gengiva', 'bochecha', 'úvula']], ['Fixar a biópsia em formol a ___%.', '10', ['37', '2', '50']], ['Cisto que envolve a coroa de dente incluso: ___.', 'dentígero', ['radicular', 'ceratocisto', 'rânula']]]
  };

  J.bio = {
    cor: '#059669', dg: 'spaulding',
    aula: [['Classificação de Spaulding', 'spaulding', [0]], ['Autoclave e indicadores', 'autoclave', [1, 2]], ['Resíduos (RDC 222)', 'residuos', [3]], ['Acidente e vacina', 'pep', [4, 5]], ['Precaução padrão', null, [6, 7]]],
    ordem: { h: 'Processamento do instrumental', i: ['Limpeza', 'Secagem e inspeção', 'Embalagem', 'Esterilização em autoclave', 'Armazenamento'] },
    pares: [['Crítico', 'Esterilização'], ['Semicrítico', 'Esterilização ou desinfecção alto nível'], ['Não crítico', 'Desinfecção baixo/intermediário'], ['Grupo E', 'Perfurocortante'], ['Grupo B', 'Químico (amálgama)'], ['Geobacillus', 'Indicador biológico da autoclave']],
    vf: [['A estufa ainda é o método recomendado de esterilização.', false, 'O método de escolha é a autoclave.'],
      ['A fita zebrada prova que o material está estéril.', false, 'Só mostra que passou pelo processo. Quem testa é o indicador biológico.'],
      ['A caixa de perfurocortante é trocada com 3/4 da capacidade.', true, 'Não encher até a boca.'],
      ['Após acidente, deve-se espremer o local.', false, 'Lavar com água e sabão, sem espremer.'],
      ['PEP para HIV: ideal em até 2 horas.', true, 'Máximo 72 h, por 28 dias.'],
      ['Anti-HBs ≥ 10 mUI/mL indica proteção contra hepatite B.', true, 'Após as 3 doses.']],
    lac: [['Autoclave: ___ °C por 15 a 30 min.', '121', ['100', '160', '180']], ['Resíduo radioativo: grupo ___.', 'C', ['A', 'B', 'E']], ['Teste Bowie-Dick: frequência ___.', 'diária', ['mensal', 'anual', 'semestral']]]
  };

  J.coletiva = {
    cor: '#0284c7', dg: 'ceo',
    aula: [['Brasil Sorridente e CEO', 'ceo', [0, 1, 2, 3]], ['CPO-D e ceo-d', 'cpod', [4, 5, 6]], ['Índices e fluoretação', null, [7, 8]]],
    ordem: { h: 'Idades-índice da OMS, da menor para a maior', i: ['5 anos', '12 anos', '15 a 19 anos', '35 a 44 anos', '65 a 74 anos'] },
    pares: [['CEO Tipo I', '3 cadeiras'], ['CEO Tipo II', '4 a 6 cadeiras'], ['CEO Tipo III', '7 ou mais'], ['IHO-S', 'Placa e cálculo'], ['Dean', 'Fluorose'], ['LRPD', 'Laboratório de prótese']],
    vf: [['O Brasil Sorridente é de 2004.', true, 'Virou lei em 2023 (Lei 14.572).'],
      ['No ceo-d, o "e" significa "extraído".', false, 'Significa extração indicada.'],
      ['A idade-índice do CPO-D é 12 anos.', true, 'Comparação internacional.'],
      ['Ortodontia é serviço mínimo do CEO.', false, 'Mínimos: diagnóstico (câncer), periodontia, cirurgia, endodontia e pacientes especiais.'],
      ['Heterocontrole é feito por quem fluoreta a água.', false, 'É feito por um órgão diferente.'],
      ['CPO-D 2,07 aos 12 anos é baixa prevalência para a OMS.', true, 'SB Brasil 2010.']],
    lac: [['CEO com 4 a 6 cadeiras é do Tipo ___.', 'II', ['I', 'III', 'IV']], ['CPO-D aos 12 anos no SB Brasil 2010: ___.', '2,07', ['4,5', '1,0', '6,7']], ['O Brasil Sorridente virou a Lei ___/2023.', '14.572', ['8.080', '6.050', '11.889']]]
  };

  J.etica = {
    cor: '#475569', dg: 'etica',
    aula: [['O que o CD pode fazer', 'pode', [0]], ['Código de Ética e publicidade', 'etica', [1, 2]], ['Sigilo e prontuário', 'prontuario', [3, 4]], ['TSB, ASB e consentimento', null, [5, 6]]],
    ordem: { h: 'Coloque as normas em ordem cronológica', i: ['Lei 5.081/1966: exercício da odontologia', 'Lei 11.889/2008: TSB e ASB', 'Código de Ética (CFO-118/2012)', 'Lei 13.787/2018: prontuário'] },
    pares: [['Lei 5.081/1966', 'Regula a odontologia'], ['CFO-118/2012', 'Código de Ética'], ['Lei 11.889/2008', 'TSB e ASB'], ['Prontuário em papel', '20 anos'], ['Sigilo', 'Justa causa ou dever legal'], ['TSB', 'Remove cálculo supragengival']],
    vf: [['O CD pode aplicar anestesia local e troncular.', true, 'Lei 5.081.'],
      ['O CD pode anunciar preços e promoções.', false, 'É vedado anunciar preços, gratuidade e formas de pagamento.'],
      ['O CD pode dar atestado para justificar falta ao trabalho.', true, 'Lei 5.081.'],
      ['O ASB pode fazer procedimento clínico sozinho.', false, 'O ASB só auxilia.'],
      ['O prontuário pertence ao paciente; o profissional guarda.', true, 'E é obrigatório.'],
      ['Notificação compulsória é motivo para quebrar o sigilo.', true, 'É dever legal.']],
    lac: [['Código de Ética Odontológica: Resolução CFO-___/2012.', '118', ['42', '63', '200']], ['Prontuário em papel pode ser eliminado após ___ anos.', '20', ['5', '10', '50']], ['Na publicidade é obrigatório o número de inscrição no ___.', 'CRO', ['CRM', 'CNES', 'CPF']]]
  };

  J.pedi = {
    cor: '#f97316', dg: 'arcada',
    aula: [['Erupção dos decíduos', 'arcada', [0]], ['Erupção dos permanentes', 'permanentes', [1, 2]], ['Avulsão', 'leite', [3, 4]], ['Cárie precoce, manejo e flúor', null, [5, 6, 7, 8]]],
    ordem: { h: 'Ordem de erupção dos decíduos', i: ['Incisivo central (A)', 'Incisivo lateral (B)', '1º molar (D)', 'Canino (C)', '2º molar (E)'] },
    pares: [['Decíduos', '20 dentes'], ['1º permanente', '1º molar (~6 anos)'], ['Avulsão de decíduo', 'Não reimplantar'], ['Transporte do dente', 'Leite, soro ou saliva'], ['Verniz NaF 5%', '22.600 ppm F'], ['Contenção', 'Flexível por 2 semanas']],
    vf: [['O primeiro decíduo a erupcionar é o incisivo central inferior.', true, 'Por volta dos 6 meses.'],
      ['Dente permanente avulsionado deve ser transportado em água.', false, 'Leite, soro ou saliva. Nunca água ou seco.'],
      ['O canino superior permanente erupciona depois dos pré-molares.', true, 'Superior: 6-1-2-4-5-3-7.'],
      ['Decíduo avulsionado deve ser reimplantado.', false, 'Risco ao germe do permanente.'],
      ['Cárie precoce da infância é em criança menor de 6 anos.', true, 'Qualquer cárie, perda ou restauração em decíduo.'],
      ['A primeira consulta deve ser até o 1º ano de vida.', true, 'Ou na erupção do primeiro dente.']],
    lac: [['Ordem dos decíduos: A-B-___-C-E.', 'D', ['E', 'C', 'B']], ['Ordem dos permanentes superiores: 6-1-2-4-5-___-7.', '3', ['8', '6', '1']], ['Verniz fluoretado: ___ ppm F.', '22.600', ['1.500', '5.000', '12.300']]]
  };

  J.radio = {
    cor: '#6366f1', dg: 'slob',
    aula: [['Paralelismo × bissetriz', 'paralelismo', [0, 1, 2]], ['Técnica de Clark (SLOB)', 'slob', [3]], ['Radiolúcido, proteção e processamento', 'revelacao', [4, 5, 6]], ['Panorâmica', null, [7]]],
    ordem: { h: 'Processamento manual da radiografia', i: ['Revelador', 'Lavagem', 'Fixador', 'Lavagem final', 'Secagem'] },
    pares: [['Paralelismo', 'Menos distorção'], ['Bissetriz', 'Cieszynski'], ['Bite-wing', 'Cárie proximal'], ['Radiolúcido', 'Escuro (cárie, cisto)'], ['Radiopaco', 'Claro (esmalte, metal)'], ['ALARA', 'Dose tão baixa quanto possível']],
    vf: [['Na regra SLOB, o objeto que acompanha o tubo está para lingual.', true, 'Same Lingual, Opposite Buccal.'],
      ['A bissetriz tem menos distorção que o paralelismo.', false, 'O paralelismo distorce menos.'],
      ['Cárie aparece radiopaca.', false, 'Cárie é radiolúcida (escura).'],
      ['Protetor de tireoide faz parte da proteção.', true, 'Junto com avental de chumbo e colimação.'],
      ['Na panorâmica, cabeça para frente estreita os anteriores.', true, 'Para trás, alarga.'],
      ['Revelador vem depois do fixador.', false, 'Revelador → lavagem → fixador → lavagem → secagem.']],
    lac: [['Objeto que se move no sentido oposto ao tubo está para ___.', 'vestibular', ['lingual', 'distal', 'apical']], ['Para cárie proximal, a melhor é a ___.', 'interproximal', ['panorâmica', 'oclusal', 'periapical por bissetriz']], ['Princípio da menor dose possível: ___.', 'ALARA', ['SLOB', 'ICDAS', 'CPO-D']]]
  };

  J.protese = {
    cor: '#a16207', dg: 'kennedy',
    aula: [['Classes de Kennedy', 'kennedy', [0, 1]], ['Classes de Angle', 'angle', [2]], ['Dimensão vertical e plano oclusal', 'camper', [3, 4]], ['Moldagem', null, [5]]],
    ordem: { h: 'Coloque as Classes de Kennedy em ordem', i: ['Classe I: extremo livre bilateral', 'Classe II: extremo livre unilateral', 'Classe III: intercalado', 'Classe IV: anterior cruzando a linha média'] },
    pares: [['Kennedy I', 'Extremo livre dos dois lados'], ['Kennedy II', 'Extremo livre de um lado'], ['Kennedy III', 'Espaço com dente atrás'], ['Kennedy IV', 'Anterior, cruza a linha média'], ['Angle II', 'Molar inferior para distal'], ['Angle III', 'Molar inferior para mesial']],
    vf: [['A Classe IV de Kennedy não tem modificação.', true, 'Regra de Applegate.'],
      ['A área mais anterior define a classe de Kennedy.', false, 'A área mais posterior define.'],
      ['Espaço funcional livre ≈ 2 a 4 mm.', true, 'DVR − DVO.'],
      ['O alginato pode esperar horas para ser vazado.', false, 'Vazar logo: sinérese e embebição.'],
      ['O plano oclusal da prótese total é paralelo à linha de Camper.', true, 'Asa do nariz ao trago.'],
      ['Silicone de adição é mais estável que o alginato.', true, 'Pode ser vazado depois.']],
    lac: [['Espaço funcional livre = DVR − ___.', 'DVO', ['DVR', 'EFL', 'RC']], ['Linha de Camper: asa do nariz ao ___.', 'trago', ['mento', 'olho', 'násio']], ['Mandíbula à frente = Classe ___ de Angle.', 'III', ['I', 'II', 'IV']]]
  };

  J.especiais = {
    cor: '#0d9488', dg: 'semaforo',
    aula: [['Hipertenso e diabético', 'semaforo', [0, 1]], ['Anticoagulado e bisfosfonato', 'inr', [2, 3]], ['Radioterapia e gestante', 'trimestres', [4, 5]], ['Renal e hemofílico', null, [6, 7]]],
    ordem: { h: 'Paciente que vai fazer radioterapia de cabeça e pescoço', i: ['Avaliação odontológica', 'Extrações necessárias', 'Esperar 2 a 3 semanas de cicatrização', 'Iniciar a radioterapia', 'Flúor diário e acompanhamento'] },
    pares: [['PA ≥ 180/110', 'Adiar o eletivo'], ['INR até 3,5', 'Exodontia simples com medidas locais'], ['Zoledronato', 'Risco de osteonecrose'], ['Gestante', '2º trimestre'], ['Hemodiálise', 'Atender no dia seguinte'], ['Diabético', 'De manhã, após café e remédio']],
    vf: [['Com PA de 185/115 mmHg, pode fazer tratamento eletivo.', false, '≥ 180/110: adiar e encaminhar.'],
      ['O AAS geralmente não é suspenso para exodontia.', true, 'Medidas locais controlam o sangramento.'],
      ['Extrações devem ser feitas depois da radioterapia.', false, 'Antes, idealmente 2 a 3 semanas.'],
      ['No fim da gestação, inclinar a cadeira para a esquerda evita hipotensão supina.', true, 'Tira o peso da veia cava.'],
      ['O paciente em hemodiálise deve ser atendido no mesmo dia da diálise.', false, 'No dia seguinte, quando a heparina já passou.'],
      ['Hemofílico precisa de reposição do fator antes de procedimento invasivo.', true, 'Junto com o hematologista.']],
    lac: [['Adiar o eletivo com PA a partir de ___ mmHg.', '180/110', ['140/90', '120/80', '160/100']], ['Exodontia simples com INR até ___.', '3,5', ['1,0', '5', '7']], ['Melhor período da gestação para tratar: ___ trimestre.', '2º', ['1º', '3º', 'qualquer']]]
  };
})();
