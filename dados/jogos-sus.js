/* Jogos de SUS e Saúde Pública. Formato igual ao de jogos-port.js. */
window.JOGOS = window.JOGOS || {};
(() => {
  const J = (window.JOGOS['odonto-conceicao-ipanema'] = window.JOGOS['odonto-conceicao-ipanema'] || {});

  J.cf88 = {
    cor: '#0f766e', dg: 'pilares',
    aula: [['Art. 196 e 197: direito de todos', 'pilares', [0, 1]], ['Art. 198: as 3 diretrizes (DIP)', 'dip', [2]], ['Art. 199: o setor privado', 'privado', [3, 4]], ['Art. 200: o que o SUS faz', null, [5]]],
    ordem: { h: 'Coloque os artigos da Constituição em ordem', i: ['Art. 196: saúde é direito de todos', 'Art. 197: relevância pública', 'Art. 198: rede regionalizada e diretrizes', 'Art. 199: iniciativa privada', 'Art. 200: competências do SUS'] },
    pares: [['Descentralização', 'Direção única em cada esfera'], ['Atendimento integral', 'Prioridade à prevenção'], ['Participação', 'Da comunidade'], ['Privado no SUS', 'Complementar'], ['Preferência', 'Filantrópicas e sem fins lucrativos'], ['Vedado', 'Comércio de órgãos e sangue']],
    vf: [['A Constituição diz que a saúde é dever exclusivo do Estado.', false, 'Diz "direito de todos e dever do Estado", sem "exclusivo".'],
      ['Empresa com fins lucrativos pode participar do SUS de forma complementar.', true, 'O que é vedado é receber auxílio ou subvenção pública.'],
      ['O SUS executa sozinho o saneamento básico.', false, 'Ele participa da formulação e execução, não faz sozinho.'],
      ['Ações de saúde são de relevância pública.', true, 'Art. 197.'],
      ['A vigilância da saúde do trabalhador é competência do SUS.', true, 'Art. 200.'],
      ['O SUS é uma rede regionalizada e hierarquizada.', true, 'Art. 198.']],
    lac: [['Saúde é direito de todos e ___ do Estado.', 'dever', ['opção', 'privilégio', 'favor']], ['O privado participa do SUS de forma ___.', 'complementar', ['exclusiva', 'obrigatória', 'principal']], ['Diretrizes do art. 198: descentralização, atendimento integral e ___.', 'participação da comunidade', ['universalidade', 'municipalização', 'equidade']]]
  };

  J.l8080 = {
    cor: '#0369a1', dg: 'uie',
    aula: [['Lei Orgânica da Saúde', 'determinantes', [0, 1, 2]], ['Princípios do SUS', 'uie', [3, 4]], ['Vigilâncias e saúde bucal', 'vigilancias', [5, 6, 7]]],
    ordem: { h: 'Monte os princípios ORGANIZATIVOS (DRHP)', i: ['Descentralização', 'Regionalização', 'Hierarquização', 'Participação social'] },
    pares: [['Universalidade', 'Acesso para todos'], ['Integralidade', 'Cuidado completo'], ['Equidade', 'Mais para quem precisa mais'], ['Vigilância sanitária', 'Produtos e serviços'], ['Vigilância epidemiológica', 'Doenças e agravos'], ['Lei 14.572/2023', 'Saúde bucal no SUS']],
    vf: [['O dever do Estado exclui o das pessoas e das empresas.', false, 'Art. 2º: não exclui.'],
      ['Renda e lazer são determinantes da saúde.', true, 'Art. 3º.'],
      ['A descentralização tem ênfase na estadualização.', false, 'A ênfase é na municipalização.'],
      ['A Lei 8.080 usa o termo "igualdade da assistência".', true, '"Equidade" é termo da doutrina.'],
      ['Uso da epidemiologia para definir prioridades é princípio da lei.', true, 'Está no art. 7º.'],
      ['Vigilância sanitária cuida de doenças e agravos.', false, 'Isso é a epidemiológica. A sanitária cuida de produtos e serviços.']],
    lac: [['Princípios doutrinários: Universalidade, Integralidade e ___.', 'Equidade', ['Hierarquização', 'Descentralização', 'Regionalização']], ['Descentralização com ênfase na ___.', 'municipalização', ['estadualização', 'privatização', 'federalização']], ['A Lei ___/2023 incluiu a saúde bucal no SUS.', '14.572', ['8.142', '7.508', '11.889']]]
  };

  J.l8142 = {
    cor: '#7c3aed', dg: 'pizza',
    aula: [['Participação e dinheiro', 'conferencia', [0, 1, 2, 3]], ['Composição do Conselho', 'pizza', [4]], ['Para receber recursos', 'fcprc', [5]]],
    ordem: { h: 'Monte o macete FCP-RC (requisitos para receber recursos)', i: ['Fundo de Saúde', 'Conselho de Saúde', 'Plano de Saúde', 'Relatório de gestão', 'Contrapartida no orçamento'] },
    pares: [['Conferência', 'A cada 4 anos'], ['Conselho', 'Permanente e deliberativo'], ['Usuários', '50%'], ['Trabalhadores', '25%'], ['Gestores e prestadores', '25%']],
    vf: [['O Conselho de Saúde é apenas consultivo.', false, 'É permanente e deliberativo.'],
      ['A Conferência de Saúde é anual.', false, 'É a cada 4 anos.'],
      ['A representação dos usuários é paritária em relação aos demais segmentos.', true, 'Metade usuários, metade o resto.'],
      ['O Conselho controla também os aspectos financeiros.', true, 'Está na lei.'],
      ['O Executivo convoca a Conferência; ela ou o Conselho podem convocar extraordinariamente.', true, 'Art. 1º, §1º.'],
      ['Para receber recursos, o município precisa ter Fundo de Saúde.', true, 'Fundo, Conselho, Plano, Relatório, Contrapartida.']],
    lac: [['A Conferência de Saúde se reúne a cada ___ anos.', '4', ['2', '1', '5']], ['No Conselho, os usuários são ___.', '50%', ['25%', '33%', '75%']], ['O Conselho é permanente e ___.', 'deliberativo', ['consultivo', 'temporário', 'opinativo']]]
  };

  J.d7508 = {
    cor: '#b45309', dg: 'piramide',
    aula: [['Região de Saúde', 'pupav', [0, 1]], ['Portas de Entrada', 'portas', [2]], ['Comissões e contratos', 'piramide', [3, 4]], ['RENASES, RENAME e Mapa', null, [5, 6]]],
    ordem: { h: 'Monte o mínimo da Região de Saúde (PUPA-V)', i: ['Atenção primária', 'Urgência e emergência', 'Atenção psicossocial', 'Ambulatorial especializada e hospitalar', 'Vigilância em saúde'] },
    pares: [['CIT', 'União, estados e municípios'], ['CIB', 'Estado e municípios'], ['CIR', 'Região de saúde'], ['RENAME', 'Medicamentos essenciais'], ['RENASES', 'Ações e serviços'], ['COAP', 'Contrato entre os entes']],
    vf: [['Atenção hospitalar é Porta de Entrada.', false, 'Portas: primária, urgência, psicossocial e serviços especiais de acesso aberto.'],
      ['O Decreto 7.508 é de 2011.', true, 'Regulamenta a Lei 8.080.'],
      ['A CIB reúne estado e municípios.', true, 'Bi = 2 esferas.'],
      ['RENAME é a relação de serviços de saúde.', false, 'RENAME = medicamentos. Serviços = RENASES.'],
      ['Mapa da Saúde descreve geograficamente a oferta de serviços.', true, 'Ajuda no planejamento.'],
      ['Atenção psicossocial é porta de entrada.', true, 'Uma das quatro portas.']],
    lac: [['A comissão das 3 esferas é a ___.', 'CIT', ['CIB', 'CIR', 'COAP']], ['Medicamentos essenciais ficam na ___.', 'RENAME', ['RENASES', 'CIR', 'COAP']]]
  };

  J.pnab = {
    cor: '#15803d', dg: 'ubs',
    aula: [['Porta de entrada preferencial', 'ubs', [0, 1, 2]], ['Equipes e números', 'equipe', [3, 4, 5]], ['Atributos de Starfield', 'plic', [6]]],
    ordem: { h: 'Monte os atributos da APS (PLIC)', i: ['Primeiro contato', 'Longitudinalidade', 'Integralidade', 'Coordenação do cuidado'] },
    pares: [['eSF', '2.000 a 3.500 pessoas'], ['ACS', 'Até 750 pessoas'], ['eSB Modalidade I', 'CD + ASB ou TSB'], ['eSB Modalidade II', 'CD + TSB + ASB ou TSB'], ['Longitudinalidade', 'Acompanhar ao longo do tempo'], ['Portaria 2.436', 'PNAB 2017']],
    vf: [['A Atenção Básica é porta de entrada exclusiva do SUS.', false, 'É preferencial, não exclusiva.'],
      ['A Modalidade I da eSB exige TSB.', false, 'Exige CD + ASB ou TSB. A Modalidade II é que tem TSB obrigatório.'],
      ['Cada ACS acompanha até 750 pessoas.', true, 'Número da PNAB 2017.'],
      ['Territorialização e população adscrita são diretrizes da PNAB.', true, 'Junto com longitudinalidade e coordenação do cuidado.'],
      ['A Atenção Básica coordena o cuidado na rede.', true, 'Ordena a rede e coordena o cuidado.'],
      ['A eSF tem médico, enfermeiro, técnico/auxiliar de enfermagem e ACS.', true, 'Composição mínima.']],
    lac: [['Cada eSF cuida de 2.000 a ___ pessoas.', '3.500', ['4.000', '5.000', '2.500']], ['A PNAB vigente é a Portaria ___/2017.', '2.436', ['2.488', '1.444', '399']], ['Acompanhar a mesma pessoa ao longo do tempo é a ___.', 'longitudinalidade', ['integralidade', 'equidade', 'territorialização']]]
  };

  J.epi = {
    cor: '#be123c', dg: 'banheira',
    aula: [['Prevalência × incidência', 'banheira', [0, 1]], ['Endemia, epidemia, pandemia', 'epidemia', [2]], ['Níveis de prevenção', 'prevencao', [3]], ['Testes e notificação', 'teste', [4, 5]]],
    ordem: { h: 'Níveis de prevenção de Leavell e Clark, em ordem', i: ['Promoção da saúde', 'Proteção específica (flúor, selante)', 'Diagnóstico precoce e tratamento', 'Limitação do dano', 'Reabilitação (prótese)'] },
    pares: [['Prevalência', 'Casos existentes (foto)'], ['Incidência', 'Casos novos (filme)'], ['Epidemia', 'Acima do esperado'], ['Pandemia', 'Vários continentes'], ['Sensibilidade', 'Acerta os doentes'], ['Especificidade', 'Acerta os sadios']],
    vf: [['Restauração de cárie é prevenção terciária.', false, 'É secundária (tratamento). Terciária é reabilitação.'],
      ['Selante é prevenção primária.', true, 'Proteção específica.'],
      ['Curar a doença diminui a incidência.', false, 'Diminui a prevalência. A incidência são os casos novos.'],
      ['Doença crônica que não mata aumenta a prevalência.', true, 'Os casos se acumulam na "banheira".'],
      ['Surto é uma epidemia localizada.', true, 'Ex.: num bairro ou numa escola.'],
      ['Teste muito sensível tem poucos falsos negativos.', true, 'Sensibilidade pega os doentes.']],
    lac: [['Prevalência ≈ incidência × ___.', 'duração', ['letalidade', 'população', 'mortalidade']], ['Evitar excesso de intervenção é prevenção ___.', 'quaternária', ['primária', 'secundária', 'terciária']], ['Prótese dentária é prevenção ___.', 'terciária', ['primária', 'secundária', 'quaternária']]]
  };
})();
