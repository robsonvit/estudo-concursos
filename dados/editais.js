/* Mini resumo dos editais em que o usuário se enquadra (dentista, nível superior/médio, policial e militar).
   Campos: insc = [abre, fecha] · pagar = último dia da taxa · prova = data da prova objetiva · km = linha reta desde Lajinha-MG.
   conf: 'edital' = lido no edital; 'lista' = site que resume editais; 'noticia' = notícia. Sem edital: previsto = texto.
   estudo = id do concurso do app cujo conteúdo serve para esta prova.
   Ao atualizar: mudar "atualizado" e a versão em config.js e sw.js. */
window.EDITAIS = (() => {
  const IBGP = 'https://www.ibgpconcursos.com.br';
  const ANEXO = 'https://arquivos1.ibgpconcursos.com.br/site/anexos';
  const RADAR = 'https://radardeconcurso.com.br/concurso/prefeitura-de-';
  const ODONTO = 'odonto-conceicao-ipanema';
  const CAPARAO = 'odonto-caparao';
  const dentista = e => ({ grupo: 'dentista', estudo: ODONTO, conf: 'lista', req: 'Odontologia + CRO', ...e });

  return {
    atualizado: '2026-12-24',
    lista: [
      dentista({
        id: 'caparao', curso: CAPARAO, estudo: CAPARAO, orgao: 'Prefeitura de Caparaó-MG', cargo: 'Odontólogo', banca: 'IBGP', conf: 'edital', km: 52, destaque: true,
        sal: 'R$ 5.692,60', jornada: '40 h', vagas: '1 vaga + cadastro de reserva',
        insc: ['2027-02-22', '2027-03-23'], hora: 'das 9h do 1º dia às 16h do último', taxa: 'R$ 100,00', pagar: '2027-03-24', isencao: '22 a 24/02/2027',
        prova: '2027-04-25', turno: 'Domingo de manhã, 9h15 às 12h15. O portão fecha às 9h.', local: 'Caparaó-MG de preferência. Se faltar sala, cidade vizinha.',
        materias: [['Português', 10, 2], ['Raciocínio lógico', 5, 2], ['Informática', 5, 2], ['Legislação municipal', 5, 2], ['Conhecimentos gerais', 5, 2], ['Odontologia e SUS', 10, 4]],
        regra: '40 questões, 4 alternativas, 100 pontos. Passa com 50% e sem zerar nenhuma matéria. Depois, prova de títulos (até 10 pontos).',
        outros: [
          ['Oficial Administrativo (nível médio)', 'R$ 1.897,19', '2 vagas · 30 h · taxa R$ 80 · prova à tarde'],
          ['Fiscal Sanitário (nível médio)', 'R$ 1.589,38', '1 vaga · 30 h · taxa R$ 80 · prova à tarde'],
          ['Auxiliar Administrativo (nível médio)', 'R$ 1.498,45', '3 vagas · 30 h · taxa R$ 80 · prova de manhã, junto com a de Odontólogo']
        ],
        dicas: ['O edital deixa fazer 2 cargos se os horários forem diferentes. Odontólogo é de manhã; Oficial Administrativo e Fiscal Sanitário são à tarde.', 'Esses cargos de nível médio pedem certificado de informática de 120 h em um só curso.'],
        edital: `${ANEXO}/774/00%20-%20EDITAL%20N%C2%BA%2001-2026%20%20CONCURSO_CAPARA%C3%93-MG%20-%20FINAL.pdf`, site: IBGP
      }),
      {
        id: 'conceicao-ipanema', grupo: 'dentista', curso: ODONTO, estudo: ODONTO, orgao: 'Prefeitura de Conceição de Ipanema-MG', cargo: 'Cirurgião-Dentista', banca: 'Instituto Ação',
        conf: 'noticia', req: 'Odontologia + CRO', previsto: 'Edital ainda não publicado (busca de 24/12/2026). Inscrição, taxa, salário e local só saem com ele.'
      },
      dentista({
        id: 'antonio-prado', orgao: 'Prefeitura de Antônio Prado de Minas-MG', cargo: 'Dentista', banca: 'IBGP', km: 109, sal: 'R$ 3.576,46', jornada: '10 h', vagas: '2 vagas',
        insc: ['2026-11-03', '2026-12-30'], hora: 'até as 16h do último dia', taxa: 'R$ 100,00', prova: '2027-01-31',
        dicas: ['São só 10 h por semana: dá para juntar com o consultório.'],
        edital: `${ANEXO}/748/00%20-%20EDITAL%20N%C2%BA%2001-2026%20-%20CONCURSO_ANT%C3%94NIO%20PRADO%20DE%20MINAS-MG%20-%20RETIFICA%C3%87%C3%83O%20N%C2%BA%2001.pdf`, site: IBGP, fonte: `${RADAR}antonio-prado-de-minas-2026-1`
      }),
      dentista({
        id: 'santa-teresa', orgao: 'Prefeitura de Santa Teresa-ES', cargo: 'Cirurgião-Dentista', banca: 'Instituto Access', km: 109, sal: 'R$ 1.956,70', extra: '+ R$ 800 de auxílio-alimentação', jornada: '20 h', vagas: '2 vagas',
        insc: ['2026-12-09', '2027-01-14'], hora: 'até 23h59 do último dia', taxa: 'R$ 57,00', pagar: '2027-01-15', prova: '2027-02-14',
        edital: 'https://anexos-r2.selecao.net.br/uploads/422/concursos/194/anexos/f404bc90-4b34-4868-9cae-b781d597523a.pdf', site: 'https://www.access.org.br', fonte: `${RADAR}santa-teresa-2026-1`
      }),
      dentista({
        id: 'santa-luzia', orgao: 'Prefeitura de Santa Luzia-MG', cargo: 'Dentista', banca: 'COTEC/Fadenor', km: 237, vagas: '17 vagas',
        insc: ['2026-12-17', '2027-01-15'], hora: 'até as 17h do último dia', taxa: 'R$ 70,00', pagar: '2027-01-15', prova: '2027-03-14',
        dicas: ['Nível superior tem prova discursiva além das questões.'],
        edital: 'https://anexos-r2.selecao.net.br/uploads/846/concursos/36/anexos/e7460bd2-5852-41fe-bff8-f8dd9a76ebc3.pdf', site: 'https://www.cotec.fadenor.com.br', fonte: `${RADAR}santa-luzia-2026-1`
      }),
      dentista({
        id: 'lagoa-santa', orgao: 'Prefeitura de Lagoa Santa-MG', cargo: 'Cirurgião-Dentista Geral', banca: 'IBGP', km: 244,
        insc: ['2026-12-16', '2027-01-18'], hora: 'até as 16h do último dia', prova: '2027-02-21',
        edital: 'https://www.diariomunicipal.com.br/amm-mg/load/19C00C7A', site: IBGP, fonte: `${RADAR}lagoa-santa-2026-1`
      }),
      dentista({
        id: 'santa-rita', orgao: 'Prefeitura de Santa Rita de Jacutinga-MG', cargo: 'Odontólogo', banca: 'IBGP', km: 340, sal: 'R$ 2.572,65', jornada: '20 h', vagas: '1 vaga',
        insc: ['2026-12-22', '2027-01-20'], hora: 'até as 16h do último dia', taxa: 'R$ 150,00', pagar: '2027-01-21', isencao: 'até 28/12/2026', prova: '2027-02-14', local: 'Santa Rita de Jacutinga-MG',
        edital: `${ANEXO}/802/00%20-%20EDITAL%20CONCURSO%20SANTA%20RITA%20JACUTINGA_Retif%202.pdf`, site: IBGP, fonte: `${RADAR}santa-rita-de-jacutinga-2026-1`
      }),
      dentista({
        id: 'santana-montes', orgao: 'Prefeitura de Santana dos Montes-MG', cargo: 'Odontólogo', banca: 'ELO Assessoria', km: 227, sal: 'R$ 9.726,00', jornada: '40 h', vagas: '1 vaga',
        insc: ['2026-12-23', '2027-01-21'], taxa: 'R$ 120,00', prova: '2027-02-21',
        edital: 'https://s3.amazonaws.com/sgs.eloassessoriaeservicos.com.br/prefeitura-municipal-de-santana-dos-montes/1/1-2026/anexos/edital.pdf', site: 'https://www.eloassessoriaeservicos.com.br', fonte: `${RADAR}santana-dos-montes-2026-1`
      }),
      dentista({
        id: 'sao-jose-divino', orgao: 'Prefeitura de São José do Divino-MG', cargo: 'Odontólogo', banca: 'IDEAP', km: 187, sal: 'R$ 3.200,36', jornada: '40 h', vagas: '1 vaga',
        insc: ['2027-01-11', '2027-02-10'], hora: 'das 8h do 1º dia às 23h59 do último', taxa: 'R$ 100,00', pagar: '2027-02-11', isencao: 'até 15/01/2027', prova: '2027-03-14',
        edital: 'https://s3.amazonaws.com/sgs.institutoideap.com.br/prefeitura-municipal-de-sao-jose-do-divino/1/1-2026/anexos/anexos--edital-concurso-publico-01-2026--prefeitura-municipal-de-sao-jose-do-divino.pdf', site: 'https://www.institutoideap.org.br', fonte: `${RADAR}sao-jose-do-divino-2026-1`
      }),
      dentista({
        id: 'agua-boa', orgao: 'Prefeitura de Água Boa-MG', cargo: 'Odontólogo PSF ou 20 h', banca: 'IBGP', km: 253, sal: 'R$ 3.486,28 (40 h) ou R$ 2.458,08 (20 h)', vagas: '1 vaga (PSF) e 2 vagas (20 h)',
        insc: ['2027-01-11', '2027-02-11'], hora: 'das 9h do 1º dia às 16h do último', taxa: 'R$ 100,00', pagar: '2027-02-12', isencao: 'até 13/01/2027', prova: '2027-03-21', local: 'Água Boa-MG de preferência',
        edital: `${ANEXO}/775/00%20-%20EDITALN%C2%BA%2001-2026%20-%20CONCURSO_%C3%81GUA%20BOA-MG%20-%20FINAL.pdf`, site: IBGP, fonte: `${RADAR}agua-boa-2026-1`
      }),
      dentista({
        id: 'claudio', orgao: 'Município de Cláudio-MG', cargo: 'Odontólogo de ESF', banca: 'IBGP', km: 330, sal: 'R$ 9.699,35', jornada: '40 h', vagas: '2 vagas',
        insc: ['2027-02-01', '2027-03-02'], taxa: 'R$ 100,00', pagar: '2027-03-03', isencao: 'até 03/02/2027', prova: '2027-04-04', turno: 'Das 9h15 às 12h15.', local: 'Cláudio-MG',
        edital: `${ANEXO}/814/00%20-%20EDITAL%2002-2026_ADM%20GERAL.pdf`, site: IBGP, fonte: 'https://radardeconcurso.com.br/concurso/administracao-do-municipio-de-claudio-2026-2'
      }),
      dentista({
        id: 'passa-quatro', orgao: 'Prefeitura de Passa-Quatro-MG', cargo: 'Dentista do PSF', banca: 'ABCP', km: 427, sal: 'R$ 9.804,86', jornada: '40 h', vagas: 'Cadastro de reserva',
        insc: ['2027-02-04', '2027-03-08'], hora: 'até 23h59 do último dia', taxa: 'R$ 114,60', pagar: '2027-03-09', isencao: 'até 06/02/2027', prova: '2027-04-11', local: 'Passa-Quatro-MG',
        edital: 'https://anexos-r2.selecao.net.br/uploads/567/concursos/2879/anexos/c67f872f-89dd-4959-8f5a-1b7c27a87674.pdf', site: 'https://www.abconcursospublicos.org', fonte: `${RADAR}passa-quatro-2026-1`
      }),
      dentista({
        id: 'extrema', orgao: 'Prefeitura de Extrema-MG', cargo: 'Dentista', banca: 'Consulplan', km: 571, sal: 'R$ 13.241,59', jornada: '40 h', vagas: '10 vagas',
        insc: ['2027-02-10', '2027-03-11'], hora: 'das 16h do 1º dia às 16h do último', taxa: 'R$ 100,00', pagar: '2027-03-12', isencao: 'até 12/02/2027', prova: '2027-04-18', local: 'Extrema-MG',
        regra: '40 questões. Passa com 50% dos pontos.', dicas: ['Fica além dos 500 km. Entrou aqui pelo salário e pelas 10 vagas.'],
        edital: 'https://cdnsite.institutoconsulplan.org.br/concursos/1305/b2b8f7a304f94306989a2e97c076dd52.pdf', site: 'https://www.institutoconsulplan.org.br', fonte: `${RADAR}extrema-2026-1`
      }),
      dentista({
        id: 'campo-meio', orgao: 'Prefeitura de Campo do Meio-MG', cargo: 'Dentista PSF', banca: 'IMAM', km: 451, sal: 'R$ 4.055,64', jornada: '40 h', vagas: '4 vagas',
        insc: ['2027-02-23', '2027-03-23'], hora: 'das 10h do 1º dia às 16h do último', taxa: 'R$ 125,00', pagar: '2027-03-23', isencao: 'até 25/02/2027', local: 'Campo do Meio-MG',
        edital: 'https://www.diariomunicipal.com.br/amm-mg/load/B8AFED27', site: 'https://www.imamconcursos.org.br', fonte: `${RADAR}campo-do-meio-2026-1`
      }),

      {
        id: 'camara-cachoeiro', grupo: 'superior', orgao: 'Câmara de Cachoeiro de Itapemirim-ES', cargo: 'Analista Legislativo Geral', banca: 'Instituto Access', conf: 'lista', km: 93,
        sal: 'R$ 3.412,50', extra: '+ auxílio-alimentação', vagas: '5 vagas', req: 'Qualquer curso superior', insc: ['2026-11-10', '2027-01-14'], taxa: 'R$ 60,00',
        prova: '2027-02-28', turno: 'Das 8h às 12h.', local: 'Cachoeiro de Itapemirim-ES',
        dicas: ['Uma fonte cita 18/12/2026 como último dia da taxa. Confira no site da banca antes de se inscrever.'],
        edital: 'https://anexos-r2.selecao.net.br/uploads/422/concursos/184/anexos/fc7672c5-268e-448d-8ff4-53fca02bc13f.pdf', site: 'https://www.access.org.br', fonte: 'https://radardeconcurso.com.br/concurso/camara-municipal-de-cachoeiro-de-itapemirim-2026-1'
      },

      {
        id: 'pcmg', grupo: 'policial', curso: 'pcmg-investigador', estudo: 'pcmg-investigador', orgao: 'Polícia Civil de MG', cargo: 'Investigador', conf: 'noticia',
        sal: 'R$ 5.332,62', extra: 'no último edital (2024). Os sites citam de R$ 5.058 a R$ 5.620 para o próximo.', vagas: '2.403 previstas (3.000 na polícia toda)', req: 'Qualquer curso superior',
        previsto: 'Autorizado em outubro de 2026. Ainda sem edital e sem banca confirmada (a FGV mandou proposta).',
        fonte: 'https://blog.grancursosonline.com.br/concurso-policia-civil-mg/'
      },
      {
        id: 'pmmg-soldado', grupo: 'policial', orgao: 'Polícia Militar de MG', cargo: 'Soldado', conf: 'noticia', sal: 'R$ 4.360,83', extra: 'no último edital (2024)', req: 'Curso superior e de 18 a 30 anos (regra do último edital)',
        previsto: 'O governo prometeu o concurso até o início de 2027. Ainda sem edital.', dicas: ['Confira sua idade: é o que mais elimina aqui.', 'Oficial (CFO): só para formado em Direito. Você não se enquadra.'],
        fonte: 'https://www.direcaoconcursos.com.br/noticias/concurso-pmmg-governo-garante-novo-certame-2027'
      },
      {
        id: 'pmmg-saude', grupo: 'policial', orgao: 'Polícia Militar de MG', cargo: 'Oficial de Saúde · Dentista', conf: 'noticia', sal: 'R$ 11.547,07', extra: 'no edital de 2025', vagas: '18 para dentista em 2025', req: 'Odontologia + CRO. Tem limite de idade: ver o edital.',
        previsto: 'O último edital saiu em outubro de 2025 e já fechou. Não achei data para o próximo.', dicas: ['A prova desse concurso está na aba Provas, em "Provas de verdade".'],
        estudo: ODONTO, fonte: 'https://blog.grancursosonline.com.br/concurso-pm-mg-saude/'
      },
      {
        id: 'prf', grupo: 'policial', orgao: 'Polícia Rodoviária Federal', cargo: 'Policial Rodoviário Federal', conf: 'noticia', sal: 'R$ 12.253,84', extra: 'valor de maio de 2026', req: 'Curso superior e carteira de motorista B ou acima',
        previsto: 'Sem edital, sem banca e sem autorização. A PRF planeja concurso para 2027 (as notícias falam em até 13 mil vagas, número não confirmado).',
        fonte: 'https://www.novaconcursos.com.br/portal/noticias/concurso-prf-novo-edital-orcamento-2027/'
      },
      {
        id: 'cbmmg', grupo: 'policial', orgao: 'Corpo de Bombeiros de MG', cargo: 'Soldado e Oficial', conf: 'noticia', sal: 'R$ 5.332,60 (soldado) e R$ 11.547,07 (tenente)', vagas: '321 (soldado) e 21 (oficial) no edital de 2026', req: 'Oficial: qualquer curso superior e até 30 anos na inscrição',
        previsto: 'O concurso de 2026 já fechou (provas em julho). Não achei data para o próximo.', dicas: ['Confira sua idade antes de investir tempo aqui.'],
        fonte: 'https://agenciaminas.mg.gov.br/noticia/corpo-de-bombeiros-militar-de-minas-gerais-abre-342-vagas-em-concurso-publico-com-salarios-que-podem-chegar-a-r-11-mil/'
      },

      {
        id: 'exercito', grupo: 'militar', orgao: 'Exército (EsFCEx)', cargo: 'Oficial Dentista', conf: 'noticia', sal: 'R$ 9.004,00', extra: 'soldo de 2026', taxa: 'R$ 150,00 (2026)', vagas: '8 em 2026, só para especialidades', req: 'Odontologia + CRO + especialidade e até 32 anos',
        previsto: 'As inscrições de 2026 foram de 27/03 a 12/06. Se seguir o costume, o próximo abre por volta de março de 2027 (estimativa).',
        local: 'Curso de 37 semanas em Salvador-BA', estudo: ODONTO, fonte: 'https://blog.grancursosonline.com.br/edital-esfcex-saude-exercito-2027/'
      },
      {
        id: 'marinha', grupo: 'militar', orgao: 'Marinha (Corpo de Saúde)', cargo: 'Oficial Cirurgião-Dentista', conf: 'noticia', sal: 'R$ 9.663,60', vagas: '7 em 2026, só para especialidades', req: 'Odontologia + CRO + especialidade. Tem limite de idade: ver o edital.',
        previsto: 'As inscrições de 2026 foram de 10/03 a 14/04. Se seguir o costume, o próximo abre por volta de março de 2027 (estimativa).',
        estudo: ODONTO, fonte: 'https://blog.grancursosonline.com.br/edital-marinha-cirurgioes-dentistas-2027/'
      },
      {
        id: 'aeronautica', grupo: 'militar', orgao: 'Aeronáutica (CADAR)', cargo: 'Oficial Dentista', conf: 'noticia', sal: 'R$ 9.004,00', taxa: 'R$ 150,00 (2026)', vagas: '2 a 3 em 2026, só para especialidades', req: 'Odontologia + CRO + especialidade e até 35 anos',
        previsto: 'As inscrições de 2026 foram de 13/02 a 13/03. Se seguir o costume, o próximo abre por volta de fevereiro de 2027 (estimativa).',
        estudo: ODONTO, fonte: 'https://blog.grancursosonline.com.br/edital-aeronautica-cadar-dentistas-2027/amp/'
      }
    ]
  };
})();
