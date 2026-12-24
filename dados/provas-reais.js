/* Provas de verdade para baixar e resolver. Só links (as questões não ficam no app).
   Ordem: mesma banca ou mesmo cargo primeiro, depois as mais novas, depois as parecidas.
   Formato: { id, t: título, obs, prova: link, gab: link do gabarito (ou null) }. Links testados em 24/12/2026. */
window.PROVAS_REAIS = (() => {
  const QC = 'https://arquivos.qconcursos.com/prova';
  const FGV = 'https://conhecimento.fgv.br/sites/default/files/concursos';
  const qc = (num, nome) => ({ prova: `${QC}/arquivo_prova/${num}/${nome}-prova.pdf`, gab: `${QC}/arquivo_gabarito/${num}/${nome}-gabarito.pdf` });

  return {
    'odonto-caparao': {
      aviso: 'A banca é o IBGP. Comece por ela: 4 alternativas e muita questão de "CORRETO", "INCORRETO" e "EXCETO". Leis municipais de lá não servem para Caparaó.',
      lista: [
        { id: 'ibgp-dores-21', t: 'Dores do Indaiá-MG · Dentista do PSF · 2021', obs: 'IBGP · seu cargo, a mais importante · gabarito na página do PCI', prova: 'https://www.pciconcursos.com.br/provas/download/cirurgiao-dentista-do-psf-prefeitura-dores-do-indaia-mg-ibgp-2021', gab: null },
        { id: 'ibgp-pbh-25', t: 'PBH Ativos · Técnico Administrativo · 2025', obs: 'IBGP · a mais nova que achei: treine Português, Lógica e Informática', ...qc(160769, 'ibgp-2025-pbh-ativos-s-a-tecnico-administrativo') },
        { id: 'ibgp-lagoa-15', t: 'Lagoa Santa-MG · Dentista de Família · 2015', obs: 'IBGP · antiga: a PNAB mudou em 2017 · gabarito na página do PCI', prova: 'https://www.pciconcursos.com.br/provas/download/cirurgiao-dentista-de-familia-e-comunidade-prefeitura-lagoa-santa-mg-ibgp-2015', gab: null },
        { id: 'monte-alegre-25', t: 'Monte Alegre de Minas-MG · 2025', obs: 'Instituto Ideap · prefeitura pequena de MG', ...qc(143021, 'instituto-ideap-2025-prefeitura-de-monte-alegre-de-minas-mg-cirurgiao-dentista') },
        { id: 'contagem-26', t: 'Contagem-MG · Dentista da Família · 2026', obs: 'Instituto Access', ...qc(146706, 'instituto-access-2026-prefeitura-de-contagem-mg-cirurgiao-dentista-da-familia') },
        { id: 'pmmg-26', t: 'PMMG · Oficial de Saúde Dentista · 2026', obs: 'Nível mais alto: ótima para ponto fraco em Odontologia', ...qc(145607, 'pm-mg-2026-pm-mg-oficial-de-saude-odontologia-cirurgiao-dentista') }
      ],
      mais: { t: 'Mais provas de dentista do IBGP no PCI Concursos', url: 'https://www.pciconcursos.com.br/provas/cirurgiao-dentista-ibgp' }
    },
    'odonto-conceicao-ipanema': {
      aviso: 'O Instituto Ação não tem prova pública de dentista. Por isso a ordem é: prefeituras de MG primeiro, outras depois.',
      lista: [
        { id: 'monte-alegre-25', t: 'Monte Alegre de Minas-MG · 2025', obs: 'Instituto Ideap · prefeitura pequena de MG', ...qc(143021, 'instituto-ideap-2025-prefeitura-de-monte-alegre-de-minas-mg-cirurgiao-dentista') },
        { id: 'bom-despacho-25', t: 'Bom Despacho-MG · 2025', obs: 'Processo seletivo · gabarito no site da prefeitura', prova: 'https://www.bomdespacho.mg.gov.br/wp-content/uploads/page/pss/2025/12/20251202081003-Tecnico-de-Nivel-Superior-III-Cirurgiao-Dentista.pdf', gab: null },
        { id: 'contagem-26', t: 'Contagem-MG · Dentista da Família · 2026', obs: 'Instituto Access', ...qc(146706, 'instituto-access-2026-prefeitura-de-contagem-mg-cirurgiao-dentista-da-familia') },
        { id: 'itatiaiucu-18', t: 'Itatiaiuçu-MG · Dentista do ESF · 2018', obs: 'Fundep · cuidado: normas antigas podem ter mudado', ...qc(67000, 'fundep-gestao-de-concursos-2018-prefeitura-de-itatiaiucu-mg-cirurgiao-dentista-do-esf') },
        { id: 'pmmg-26', t: 'PMMG · Oficial de Saúde Dentista · 2026', obs: 'Nível mais alto: ótima para ponto fraco em Odontologia', ...qc(145607, 'pm-mg-2026-pm-mg-oficial-de-saude-odontologia-cirurgiao-dentista') },
        { id: 'leopoldina-24', t: 'Santa Leopoldina-ES · 2024', obs: 'Objetiva', ...qc(120918, 'objetiva-2024-prefeitura-de-santa-leopoldina-es-cirurgiao-dentista') },
        { id: 'rio-azul-26', t: 'Rio Azul-PR · Dentista ESF · 2026', obs: 'FAU', ...qc(157042, 'fau-2026-prefeitura-de-rio-azul-pr-cirurgiao-dentista-esf') },
        { id: 'palhano-26', t: 'Palhano-CE · 2026', obs: 'Consulpam', ...qc(162350, 'consulpam-2026-prefeitura-de-palhano-ce-cirurgiao-dentista') }
      ],
      mais: { t: 'Mais provas de dentista no PCI Concursos', url: 'https://www.pciconcursos.com.br/provas/cirurgiao-dentista' }
    },
    'pcmg-investigador': {
      aviso: 'Comece pela última prova da PCMG. Se a banca nova não for a FGV, faça primeiro as provas da banca que sair no edital.',
      lista: [
        { id: 'pcmg-24', t: 'PCMG Investigador · edital 2024 (tipo 1)', obs: 'FGV · seu cargo, a prova mais importante', prova: `${FGV}/investigador-de-policia-icns401-tipo-1.pdf`, gab: `${FGV}/pcmg-edital-04-investigador-gabarito-preliminar.pdf` },
        { id: 'pcmg-14', t: 'PCMG Investigador · 2014', obs: 'FUMARC · gabarito na página do PCI', prova: 'https://www.estudegratis.com.br/images/provas/31837-fumarc-2014-pc-mg-investigador-de-policia-prova.pdf', gab: 'https://www.pciconcursos.com.br/provas/policia-civil-mg' },
        { id: 'pcmg-escrivao', t: 'PCMG Escrivão', obs: 'Mesma polícia, matérias parecidas · lista no PCI', prova: 'https://www.pciconcursos.com.br/provas/escrivao-de-policia-i', gab: null },
        { id: 'fgv-4classe', t: 'Investigador de Polícia (4ª classe) · FGV', obs: 'Outro estado, mesma banca: pule a legislação local · gabarito no site da FGV', prova: `${FGV}/investigador_de_policia_-_4a_classens100_tipo_3.pdf`, gab: null }
      ],
      mais: { t: 'Mais provas da Polícia Civil de MG no PCI Concursos', url: 'https://www.pciconcursos.com.br/provas/policia-civil-mg' }
    }
  };
})();
