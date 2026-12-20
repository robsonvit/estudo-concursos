/* Jogos de Português: cor do tema, aula em cartões (com desenho), ordenar, ligar pares, V/F e lacunas.
   aula: [título, desenho, [índices do resumo]] · lac: [frase com ___, resposta, [erradas]] */
window.JOGOS = window.JOGOS || {};
(() => {
  const J = (window.JOGOS['odonto-conceicao-ipanema'] = window.JOGOS['odonto-conceicao-ipanema'] || {});

  J.interp = {
    cor: '#7c3aed', dg: 'alvo',
    aula: [['Compreender × interpretar', 'alvo', [0, 1, 2]], ['Tipos de texto e coesão', 'tipos', [3, 4]], ['Figuras de linguagem', 'figuras', [5]]],
    ordem: { h: 'Monte o método para responder interpretação', i: ['Ler o enunciado da questão', 'Ler o texto inteiro', 'Achar o trecho citado', 'Cortar extrapolação, redução e contradição', 'Escolher a alternativa mais moderada'] },
    pares: [['Extrapolação', 'Vai além do que o texto diz'], ['Redução', 'Pega só uma parte do texto'], ['Contradição', 'Diz o oposto do texto'], ['Metonímia', 'Parte pelo todo, autor pela obra'], ['Eufemismo', 'Suaviza uma ideia ruim'], ['Prosopopeia', 'Coisa com ação humana']],
    vf: [['Palavras como "sempre" e "nunca" costumam tornar a alternativa errada.', true, 'Absolutos generalizam demais e a banca usa isso para errar a alternativa.'],
      ['Se a alternativa é verdadeira no mundo real, está certa na interpretação.', false, 'Só vale o que o texto diz. Verdade de fora do texto é extrapolação.'],
      ['Anáfora retoma algo que já foi dito.', true, 'Anáfora olha para trás; catáfora antecipa o que vem.'],
      ['Bula de remédio é texto injuntivo.', true, 'Injuntivo dá instruções: bula, receita, manual.'],
      ['Hipérbole é uma comparação sem "como".', false, 'Isso é metáfora. Hipérbole é exagero.'],
      ['Antítese aproxima ideias opostas.', true, 'Ex.: "riso e choro". Paradoxo põe os opostos no mesmo ser.']],
    lac: [['"Infere-se" é uma conclusão ___ do texto.', 'lógica', ['pessoal', 'histórica', 'opcional']], ['Na dúvida entre duas alternativas, fique com a mais ___.', 'moderada', ['completa', 'longa', 'radical']], ['"Li Machado de Assis" é exemplo de ___.', 'metonímia', ['metáfora', 'hipérbole', 'ironia']]]
  };

  J.conc = {
    cor: '#db2777', dg: 'haver',
    aula: [['Verbo concorda com o sujeito', 'haver', [0, 1, 2, 3]], ['Casos especiais', null, [4, 8]], ['Concordância nominal', 'meio', [5, 6, 7]]],
    ordem: { h: 'Passo a passo do verbo HAVER', i: ['Ache o verbo HAVER', 'Troque por EXISTIR', 'EXISTIR foi para o plural?', 'Então HAVER fica no singular', 'O auxiliar também fica no singular'] },
    pares: [['Havia', 'muitos pacientes'], ['Faz', 'dois anos'], ['Faltaram', 'dois dentistas'], ['Meio', 'cansada (um pouco)'], ['Meia', 'hora (metade)'], ['Seguem anexas', 'as fichas']],
    vf: [['"Houveram problemas" está correto.', false, 'HAVER = existir é impessoal: "Houve problemas".'],
      ['"Deve haver vagas" está correto.', true, 'O auxiliar acompanha o HAVER impessoal e fica no singular.'],
      ['"Ela disse: obrigada" está correto.', true, '"Obrigado" concorda com quem fala.'],
      ['"Menas" é a forma feminina de "menos".', false, '"Menos" nunca varia. "Menas" não existe.'],
      ['"Chegou as fichas" está correto.', false, 'Sujeito posposto continua mandando: "Chegaram as fichas".'],
      ['"É proibido entrada" está correto.', true, 'Sem artigo não varia. Com artigo: "É proibida a entrada".']],
    lac: [['___ dois anos que estudo para concursos.', 'Faz', ['Fazem', 'Fazemos', 'Fizeram']], ['___ muitos pacientes na fila.', 'Havia', ['Haviam', 'Houveram', 'Haverão']], ['Ela ficou ___ preocupada com a prova.', 'meio', ['meia', 'meios', 'meias']]]
  };

  J.crase = {
    cor: '#ea580c', dg: 'crase',
    aula: [['A + A = À', 'crase', [0, 1]], ['Obrigatória e proibida', 'semcrase', [2, 3]], ['Facultativa e cidades', 'cidade', [4, 5]]],
    ordem: { h: 'Monte o teste da crase', i: ['O termo anterior exige "a"?', 'A palavra seguinte é feminina?', 'Ela aceita artigo?', 'Troque por uma palavra masculina', 'Deu "ao"? Use crase'] },
    pares: [['Às 8h', 'Horas exatas: obrigatória'], ['A partir de hoje', 'Antes de verbo: proibida'], ['À/a minha mãe', 'Possessivo: facultativa'], ['Cara a cara', 'Palavras repetidas: proibida'], ['À medida que', 'Locução feminina: obrigatória'], ['Vou à Bahia', 'Volto DA: tem crase']],
    vf: [['"Refiro-me a Vossa Senhoria" leva crase.', false, 'Pronome de tratamento não aceita artigo.'],
      ['"Bife à milanesa" tem crase.', true, 'Subentende "à moda milanesa".'],
      ['"Vou a Lajinha" tem crase.', false, 'Volto DE Lajinha → crase pra quê?'],
      ['Antes de nome de mulher, a crase é facultativa.', true, '"Entreguei à/a Maria".'],
      ['"Fiz o pedido a pessoas idosas" leva crase.', false, '"A" no singular antes de plural não tem artigo.'],
      ['"Às vezes" tem crase.', true, 'Locução adverbial feminina.']],
    lac: [['O dentista chegou ___ clínica cedo.', 'à', ['a', 'há', 'ah']], ['Começa ___ partir de amanhã.', 'a', ['à', 'há', 'às']], ['A consulta será ___ 14h.', 'às', ['as', 'a', 'há']]]
  };

  J.pont = {
    cor: '#0891b2', dg: 'virgula',
    aula: [['Sujeito e verbo não se separam', 'virgula', [0, 1]], ['Deslocados, coordenadas e elipse', null, [2, 3, 5]], ['Explicativa × restritiva', 'restritiva', [4]]],
    ordem: { h: 'Monte a frase com a pontuação certa', i: ['Doutor,', 'os pacientes', 'que chegaram cedo', 'já foram atendidos.'] },
    pares: [['Doutor, entre.', 'Vocativo'], ['Lajinha, cidade mineira, ...', 'Aposto explicativo'], ['Eu atendo crianças; ela, adultos.', 'Elipse do verbo'], ['O flúor, que é mineral, protege.', 'Oração explicativa'], ['Os dentes que doem serão tratados.', 'Oração restritiva']],
    vf: [['Pode haver vírgula entre sujeito e verbo quando o sujeito é longo.', false, 'Nunca. Sujeito longo é a pegadinha preferida da banca.'],
      ['Vocativo é sempre separado por vírgula.', true, '"Paciente, sente-se."'],
      ['Adjunto adverbial curto deslocado tem vírgula facultativa.', true, '"Hoje(,) atendi vinte pacientes."'],
      ['Tirar a vírgula de uma oração explicativa não muda o sentido.', false, 'Muda: sem vírgula ela passa a restringir.'],
      ['Antes de "mas" e "porém" usa-se vírgula.', true, 'Coordenadas adversativas são separadas por vírgula.'],
      ['"Isto é" e "ou seja" vêm entre vírgulas.', true, 'São expressões explicativas.']],
    lac: [['A vírgula na oração adjetiva indica que ela é ___.', 'explicativa', ['restritiva', 'adverbial', 'subjetiva']], ['"Eu atendo crianças; ela, adultos." A vírgula marca a ___ do verbo.', 'elipse', ['ênfase', 'repetição', 'concordância']]]
  };

  J.reg = {
    cor: '#2563eb', dg: 'regencia',
    aula: [['Verbos que mudam de sentido', 'regencia', [0, 1, 2]], ['Preferir, obedecer, implicar, chegar', 'preferir', [3, 4, 5, 6]], ['Esquecer, lembrar, pagar e perdoar', null, [7, 8]]],
    ordem: { h: 'Monte a frase na norma-padrão', i: ['O candidato', 'aspira', 'ao', 'cargo de dentista.'] },
    pares: [['Assistir (ver)', 'pede A: assistir ao filme'], ['Assistir (ajudar)', 'sem preposição'], ['Implicar (acarretar)', 'sem EM: implica gastos'], ['Esquecer-se', 'pede DE'], ['Preferir', 'uma coisa A outra'], ['Pagar (pessoa)', 'objeto indireto: ao dentista']],
    vf: [['"Assisti o jogo" está na norma-padrão.', false, 'Ver = assistir A: "Assisti ao jogo".'],
      ['"Prefiro mais café do que chá" está correto.', false, 'Preferir não aceita "mais" nem "do que": "Prefiro café a chá".'],
      ['"O dentista assiste o paciente" está correto.', true, 'Assistir = ajudar é transitivo direto.'],
      ['"Chegou no hospital" é a forma padrão.', false, 'Padrão: "chegou ao hospital".'],
      ['"Esqueci o nome" e "Esqueci-me do nome" estão corretos.', true, 'Sem pronome, direto; com pronome, pede DE.'],
      ['"Obedecer às normas" tem crase.', true, 'Obedecer pede A + artigo AS.']],
    lac: [['O plano visa ___ melhoria do atendimento.', 'à', ['a', 'na', 'pela']], ['Essa decisão implica ___ custos.', 'novos', ['em novos', 'a novos', 'de novos']], ['Prefiro estudar ___ dormir.', 'a', ['do que', 'que', 'mais que']]]
  };

  J.conect = {
    cor: '#16a34a', dg: 'conectivos',
    aula: [['Oposição, conclusão e explicação', 'conectivos', [0, 1, 2]], ['Concessão, causa e condição', 'pois', [3, 4, 5]], ['Finalidade, conformidade, proporção, tempo', null, [6, 7]]],
    ordem: { h: 'Monte um período com sentido de concessão', i: ['Embora', 'estivesse cansado,', 'o dentista', 'atendeu todos.'] },
    pares: [['Porém', 'Oposição'], ['Portanto', 'Conclusão'], ['Embora', 'Concessão'], ['Visto que', 'Causa'], ['Caso', 'Condição'], ['Conforme', 'Conformidade']],
    vf: [['"Embora" pede verbo no subjuntivo.', true, '"Embora esteja", não "embora está".'],
      ['"Pois" depois do verbo tem valor explicativo.', false, 'Depois do verbo, "pois" conclui. Antes do verbo, explica.'],
      ['Trocar "embora" por "porque" mantém o sentido.', false, 'Concessão é diferente de causa.'],
      ['"Desde que" pode indicar tempo ou condição.', true, '"Desde que cheguei" (tempo); "desde que estude" (condição).'],
      ['"Todavia" e "contudo" são adversativas.', true, 'Mesma família de "mas" e "porém".'],
      ['"À medida que" indica finalidade.', false, 'Indica proporção.']],
    lac: [['Estudou muito, ___ foi aprovado.', 'portanto', ['embora', 'porém', 'caso']], ['___ chovesse, o posto abriu.', 'Embora', ['Porque', 'Portanto', 'Logo']], ['Venha cedo, ___ a fila é grande.', 'pois', ['embora', 'contudo', 'caso']]]
  };

  J.acent = {
    cor: '#ca8a04', dg: 'silabas',
    aula: [['Sílaba tônica manda', 'silabas', [0, 1, 2]], ['Acordo de 2009', 'acordo', [3, 4, 5]], ['Diferenciais e porquês', 'porques', [6, 7]]],
    ordem: { h: 'Ordem para decidir o acento', i: ['Separe as sílabas', 'Ache a sílaba tônica', 'Classifique (oxítona, paroxítona...)', 'Olhe a terminação', 'Aplique a regra'] },
    pares: [['Médico', 'Proparoxítona: sempre acentua'], ['Sofá', 'Oxítona em A'], ['Caráter', 'Paroxítona em R'], ['Herói', 'Ditongo aberto em oxítona'], ['Ideia', 'Perdeu o acento em 2009'], ['Saúde', 'Hiato com U tônico']],
    vf: [['Todas as proparoxítonas são acentuadas.', true, 'Regra sem exceção.'],
      ['"Heroico" tem acento.', false, 'Paroxítona com ditongo aberto perdeu o acento. "Herói" manteve.'],
      ['"Voo" e "enjoo" não têm mais acento.', true, 'O acordo tirou o acento de "oo" e "ee".'],
      ['"Pôde" (passado) mantém o acento diferencial.', true, 'Diferencia de "pode" (presente).'],
      ['"Por que" separado é usado em pergunta direta.', true, '"Por que faltou?"'],
      ['"Pára" (verbo) ainda tem acento.', false, 'Perdeu o acento com o acordo.']],
    lac: [['Oxítonas terminadas em A, E, O, ___ são acentuadas.', 'EM', ['US', 'I', 'L']], ['Não sei o ___ da sua falta.', 'porquê', ['por que', 'porque', 'por quê']], ['Ele faltou, mas não disse por ___.', 'quê', ['que', 'porquê', 'porque']]]
  };

  J.coloc = {
    cor: '#9333ea', dg: 'ima',
    aula: [['Próclise: o ímã puxa', 'ima', [0]], ['Ênclise e mesóclise', 'mesoclise', [1, 2]], ['Proibições', null, [3, 4]]],
    ordem: { h: 'Monte a frase com próclise', i: ['Não', 'me', 'entregaram', 'o laudo.'] },
    pares: [['Não me disseram', 'Próclise (negação)'], ['Entregaram-me o laudo', 'Ênclise (início de frase)'], ['Far-se-á a reunião', 'Mesóclise (futuro)'], ['Ajuda-me', 'Imperativo afirmativo'], ['Tinha-se cansado', 'Particípio sem ênclise']],
    vf: [['Na norma-padrão, não se começa frase com pronome oblíquo.', true, '"Me ajuda" é coloquial; o certo é "Ajuda-me".'],
      ['"Nunca" atrai o pronome para antes do verbo.', true, 'Palavra negativa é atrativa.'],
      ['"Tinha cansado-se" está correto.', false, 'Particípio não aceita ênclise: "tinha-se cansado".'],
      ['Advérbio seguido de vírgula continua atraindo o pronome.', false, 'A vírgula quebra a atração: "Aqui, trabalha-se".'],
      ['Mesóclise ocorre no futuro do presente e do pretérito.', true, 'Ex.: "dir-te-ia", "far-se-á".'],
      ['"Que" e "quem" são palavras atrativas.', true, 'Pronomes relativos puxam o pronome.']],
    lac: [['Ninguém ___ avisou da prova.', 'me', ['-me', 'mi', 'comigo']], ['___ a reunião amanhã cedo.', 'Far-se-á', ['Se fará', 'Fará-se', 'Se-fará']]]
  };
})();
