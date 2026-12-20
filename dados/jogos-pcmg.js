/* Jogos do concurso PCMG (Investigador). Formato igual ao de jogos-port.js.
   aula: [título, desenho|null, [índices do resumo]] · ordem · pares · vf: [frase, V/F, explicação] · lac: [frase com ___, resposta, [erradas]] */
window.JOGOS = window.JOGOS || {};
(() => {
  const J = (window.JOGOS['pcmg-investigador'] = window.JOGOS['pcmg-investigador'] || {});

  /* ================= PORTUGUÊS ================= */
  J.interp = {
    cor: '#7c3aed', dg: 'alvo',
    aula: [['Onde está a resposta', 'pcErros', [0, 1]], ['Tipos de texto', 'tipos', [2]], ['Coesão e coerência', 'pcCoesao', [3, 4]], ['Vozes e intertextos', null, [5, 6]]],
    ordem: { h: 'Ordene do texto mais FIEL ao mais LIVRE em relação ao original', i: ['Citação (cópia com aspas)', 'Paráfrase (mesmo sentido)', 'Alusão (referência indireta)', 'Paródia (imita para criticar)'] },
    pares: [['Anáfora', 'Retoma o que já foi dito'], ['Catáfora', 'Antecipa o que vem'], ['Paródia', 'Imitação crítica ou cômica'], ['Paráfrase', 'Reescreve mantendo o sentido'], ['Extrapolação', 'Vai além do texto'], ['Indireto livre', 'Fala sem marcas na narração']],
    vf: [['Se uma alternativa é verdade no mundo real, ela é correta na prova de interpretação.', false, 'Só vale o que o texto diz.'],
      ['Um texto pode ter coesão e ser incoerente.', true, 'Frases ligadas podem não fazer sentido.'],
      ['Na catáfora, o termo retoma algo já citado.', false, 'Isso é anáfora; a catáfora antecipa.'],
      ['Palavras como "sempre" e "nunca" costumam indicar extrapolação.', true, 'Generalizam além do texto.'],
      ['A paródia mantém o sentido original do texto.', false, 'Quem mantém o sentido é a paráfrase.'],
      ['Texto dissertativo pode apenas expor ideias, sem defender opinião.', true, 'É o dissertativo-expositivo.']],
    lac: [['O termo que retoma algo já dito faz ___.', 'anáfora', ['catáfora', 'elipse', 'paródia']], ['Reescrever mantendo o sentido é fazer uma ___.', 'paráfrase', ['paródia', 'epígrafe', 'alusão']], ['Concluir o que o texto não autoriza é ___.', 'extrapolação', ['redução', 'coesão', 'paráfrase']]]
  };

  J.redof = {
    cor: '#6d28d9', dg: 'pcVossa',
    aula: [['O padrão da redação oficial', 'pcAtributos', [0, 1, 2]], ['Pronomes de tratamento', 'pcVossa', [3, 4]], ['Fechos e gêneros', 'pcFecho', [5, 6]]],
    ordem: { h: 'Monte a ordem das partes de um ofício', i: ['Cabeçalho e identificação', 'Local e data', 'Endereçamento', 'Assunto', 'Texto', 'Fecho', 'Assinatura'] },
    pares: [['Vossa Excelência', 'Altas autoridades'], ['Vossa Senhoria', 'Demais autoridades e particulares'], ['Respeitosamente', 'Para superior'], ['Atenciosamente', 'Para igual ou inferior'], ['Parecer', 'Opinião técnica'], ['Requerimento', 'Pedido a autoridade']],
    vf: [['"Vossa Excelência estais cansado" está correto.', false, 'O verbo vai para a 3ª pessoa: "está".'],
      ['"Sua Excelência" se usa ao falar SOBRE a autoridade.', true, 'Vossa = com ela; Sua = sobre ela.'],
      ['"Ilustríssimo" ainda é obrigatório em ofícios.', false, 'Foi abolido.'],
      ['Ofício e memorando hoje seguem o padrão ofício.', true, 'Desde o Manual de 2018.'],
      ['Fecho para o chefe é "Atenciosamente".', false, 'Para superior: "Respeitosamente".'],
      ['Concisão é dizer o máximo com o mínimo de palavras.', true, 'Sem repetições inúteis.']],
    lac: [['Para falar COM o Governador usa-se ___ Excelência.', 'Vossa', ['Sua', 'Vossas', 'Dele']], ['Fecho para autoridade superior: ___.', 'Respeitosamente', ['Atenciosamente', 'Cordialmente', 'Abraços']], ['Ofício, memorando e aviso seguem o padrão ___.', 'ofício', ['carta', 'e-mail', 'livre']]]
  };

  J.sem = {
    cor: '#9333ea', dg: 'pcParonimos',
    aula: [['Sinônimos, homônimos, parônimos', 'pcParonimos', [0, 1, 2]], ['Sentido literal e figurado', null, [3]], ['Figuras de linguagem', 'figuras', [4, 5]]],
    ordem: { h: 'Ordene da figura MAIS SUAVE à MAIS EXAGERADA', i: ['Eufemismo ("ele partiu")', 'Comparação ("forte como um touro")', 'Metáfora ("ele é um touro")', 'Hipérbole ("morri de rir")'] },
    pares: [['Mandado', 'Ordem do juiz'], ['Mandato', 'Período do eleito'], ['Ratificar', 'Confirmar'], ['Retificar', 'Corrigir'], ['Iminente', 'Prestes a ocorrer'], ['Infringir', 'Violar']],
    vf: [['"Descriminar" significa ter preconceito.', false, 'Descriminar = tirar o caráter de crime; discriminar = separar/preconceito.'],
      ['"Li Machado de Assis" é exemplo de metonímia.', true, 'Autor pela obra.'],
      ['Paradoxo e antítese são a mesma coisa.', false, 'Paradoxo junta opostos na mesma coisa.'],
      ['"Pá, pá, pá" é onomatopeia.', true, 'Imita sons.'],
      ['O delegado cumpre o mandato de busca.', false, 'É mandado.'],
      ['Polissemia é uma palavra com vários sentidos.', true, 'Ex.: pé da mesa, pé da pessoa.']],
    lac: [['O juiz expede o ___ de prisão.', 'mandado', ['mandato', 'mando', 'mandamento']], ['Corrigir um erro no laudo é ___.', 'retificar', ['ratificar', 'rectificar', 'reificar']], ['"Ele é uma rocha" contém uma ___.', 'metáfora', ['metonímia', 'hipérbole', 'antítese']]]
  };

  J.pont = {
    cor: '#a21caf', dg: 'virgula',
    aula: [['A regra de ouro', 'virgula', [0, 1]], ['Explicativa x restritiva', 'restritiva', [2]], ['Outros sinais', null, [3, 4, 5]]],
    ordem: { h: 'Pontue: "Senhor delegado o suspeito que fugiu foi preso"', i: ['Senhor delegado,', 'o suspeito', 'que fugiu', 'foi preso.'] },
    pares: [['Vocativo', 'Sempre com vírgula'], ['Aposto explicativo', 'Entre vírgulas'], ['Oração explicativa', 'Com vírgulas: todos'], ['Oração restritiva', 'Sem vírgulas: só alguns'], ['Ponto e vírgula', 'Itens longos'], ['Dois-pontos', 'Anuncia explicação']],
    vf: [['Pode haver vírgula entre sujeito e verbo quando o sujeito é longo.', false, 'Nunca se separa sujeito de verbo.'],
      ['Vocativo é sempre isolado por vírgula.', true, '"Senhor delegado, ..."'],
      ['Tirar as vírgulas de uma oração explicativa pode mudar o sentido.', true, 'Vira restritiva.'],
      ['Adjunto adverbial curto deslocado exige vírgula.', false, 'Curto: facultativa.'],
      ['Antes de "mas" usa-se vírgula.', true, 'Oração adversativa.'],
      ['"Não, espere!" e "Não espere!" têm o mesmo sentido.', false, 'A vírgula muda o sentido.']],
    lac: [['Sujeito e ___ não se separam por vírgula.', 'verbo', ['aposto', 'vocativo', 'adjunto']], ['Oração adjetiva sem vírgula é ___.', 'restritiva', ['explicativa', 'coordenada', 'apositiva']], ['"Senhor juiz," é um ___.', 'vocativo', ['aposto', 'sujeito', 'predicado']]]
  };

  J.sint = {
    cor: '#7e22ce', dg: 'haver',
    aula: [['Coordenação e subordinação', 'conectivos', [0]], ['Concordância verbal', 'haver', [1, 2]], ['Concordância nominal', null, [3]], ['Regência e crase', 'regencia', [4, 5]]],
    ordem: { h: 'Monte a frase correta', i: ['Havia', 'muitas provas', 'contra o suspeito', 'na delegacia.'] },
    pares: [['Assistir (ver)', 'Assistir a'], ['Visar (objetivar)', 'Visar a'], ['Preferir', 'Algo a algo'], ['Implicar (acarretar)', 'Sem preposição'], ['Obedecer', 'Obedecer a'], ['Chegar', 'Chegar a']],
    vf: [['"Haviam muitas testemunhas" está correto.', false, 'Haver = existir: singular ("havia").'],
      ['"Faz dez anos" fica no singular.', true, 'Fazer indicando tempo é impessoal.'],
      ['"Precisam-se de peritos" está correto.', false, 'Com preposição: "precisa-se de".'],
      ['"Seguem anexas as fotos" está correto.', true, 'Anexo concorda com o nome.'],
      ['"Prefiro estudar do que sair" segue a norma padrão.', false, 'Norma: "prefiro estudar a sair".'],
      ['Não há crase antes de verbo.', true, '"Começou a confessar".']],
    lac: [['___ muitos suspeitos na sala.', 'Havia', ['Haviam', 'Houveram', 'Existia']], ['O investigador assistiu ___ depoimento.', 'ao', ['o', 'no', 'pelo']], ['___-se de investigadores.', 'Precisa', ['Precisam', 'Precisavam', 'Precisarão']]]
  };

  /* ================= INFORMÁTICA ================= */
  J.so = {
    cor: '#0284c7', dg: 'pcAtalhos',
    aula: [['Atalhos e arquivos no Windows', 'pcAtalhos', [0, 1]], ['Linux e permissões', 'pcChmod', [2, 3]], ['Office e LibreOffice', null, [4, 5, 6]]],
    ordem: { h: 'Some as permissões: monte o "7" (rwx)', i: ['r = 4 (ler)', 'w = 2 (gravar)', 'x = 1 (executar)', 'Total = 7'] },
    pares: [['ls', 'Lista arquivos'], ['pwd', 'Mostra a pasta atual'], ['mkdir', 'Cria pasta'], ['rm', 'Apaga'], ['mv', 'Move ou renomeia'], ['sudo', 'Executa como administrador']],
    vf: [['Shift+Delete envia o arquivo para a Lixeira.', false, 'Exclui direto, sem Lixeira.'],
      ['No Word em português, Ctrl+B salva.', true, 'No Writer, Ctrl+B é negrito.'],
      ['$A$1 muda ao copiar a fórmula.', false, 'É referência absoluta.'],
      ['Arrastar arquivo para outra unidade copia.', true, 'Na mesma unidade, move.'],
      ['chmod 755 dá permissão total a todos.', false, 'Dono rwx; grupo e outros r-x.'],
      ['O administrador do Linux é o root.', true, 'Superusuário.']],
    lac: [['Comando Linux que mostra a pasta atual: ___.', 'pwd', ['ls', 'cd', 'cp']], ['No chmod, ler vale ___.', '4', ['1', '2', '7']], ['Ctrl+Shift+Esc abre o Gerenciador de ___.', 'Tarefas', ['Arquivos', 'Dispositivos', 'Janelas']]]
  };

  J.redes = {
    cor: '#0369a1', dg: 'pcDns',
    aula: [['Endereços e serviços', 'pcDns', [0, 1]], ['Equipamentos de rede', 'pcRede', [2]], ['Protocolos e e-mail', 'pcEmail', [3, 4]], ['Navegador e internet', null, [5, 6]]],
    ordem: { h: 'Ordene o caminho de um e-mail', i: ['Você escreve a mensagem', 'SMTP envia', 'Servidor do destinatário guarda', 'POP3 ou IMAP entregam', 'Destinatário lê'] },
    pares: [['DNS', 'Nome → IP'], ['DHCP', 'Entrega IP automático'], ['SMTP', 'Envia e-mail'], ['IMAP', 'Sincroniza no servidor'], ['HTTPS', 'Porta 443, com cadeado'], ['Switch', 'Envia só ao destino']],
    vf: [['IPv6 tem 32 bits.', false, 'IPv4 tem 32; IPv6 tem 128.'],
      ['Quem está em Cco não aparece para os outros destinatários.', true, 'Cópia oculta.'],
      ['A aba anônima esconde sua navegação do provedor.', false, 'Só não salva no aparelho.'],
      ['O hub envia os dados para todas as portas.', true, 'O switch é seletivo.'],
      ['POP3 é usado para enviar e-mail.', false, 'Envio é SMTP.'],
      ['Intranet usa a tecnologia da internet de forma restrita.', true, 'Só para a organização.']],
    lac: [['O ___ traduz nomes em endereços IP.', 'DNS', ['DHCP', 'FTP', 'HTTP']], ['Cópia oculta no e-mail: ___.', 'Cco', ['Cc', 'Para', 'Assunto']], ['Ctrl+Shift+___ abre janela anônima no Chrome.', 'N', ['T', 'H', 'J']]]
  };

  J.seg = {
    cor: '#075985', dg: 'pcMalware',
    aula: [['Pragas virtuais', 'pcMalware', [0, 1, 2]], ['Backup', 'pcBackup', [3]], ['Criptografia e certificado', 'pcChaves', [4, 5]], ['LGPD e software livre', null, [6]]],
    ordem: { h: 'Backup: do que copia MAIS ao que copia MENOS por vez', i: ['Completo (tudo)', 'Diferencial (desde o último completo)', 'Incremental (desde o último qualquer)'] },
    pares: [['Worm', 'Anda sozinho na rede'], ['Ransomware', 'Pede resgate'], ['Phishing', 'Isca falsa'], ['Pharming', 'DNS envenenado'], ['Spyware', 'Espiona'], ['Cavalo de Troia', 'Disfarçado de útil']],
    vf: [['O vírus precisa de um arquivo hospedeiro.', true, 'O worm não precisa.'],
      ['Assinatura digital garante sigilo.', false, 'Garante autenticidade, integridade e não repúdio.'],
      ['Para sigilo, cifra-se com a chave pública do destinatário.', true, 'Só a privada dele abre.'],
      ['Pharming só funciona se você clicar em link falso.', false, 'Atinge mesmo digitando o endereço certo.'],
      ['Dado biométrico é dado sensível na LGPD.', true, 'Art. 5º, II.'],
      ['A licença GPL permite fechar o código de programas derivados.', false, 'É copyleft: derivado continua livre.']],
    lac: [['Praga que criptografa os dados e pede resgate: ___.', 'ransomware', ['worm', 'spyware', 'adware']], ['Assinatura digital usa a chave ___ do remetente.', 'privada', ['pública', 'simétrica', 'mestra']], ['A AC-Raiz da ICP-Brasil é o ___.', 'ITI', ['STF', 'ANPD', 'Serpro']]]
  };

  /* ================= RACIOCÍNIO LÓGICO ================= */
  J.logica = {
    cor: '#ea580c', dg: 'pcConectivos',
    aula: [['Proposições e conectivos', 'pcConectivos', [0, 1]], ['Negações e equivalências', 'pcNegacao', [2, 3]], ['Quantificadores', 'pcQuant', [4, 5]]],
    ordem: { h: 'Negue "Se estudo, então passo" passo a passo', i: ['Identifique p = estudo e q = passo', 'Mantenha a primeira: estudo', 'Troque "então" por "e"', 'Negue a segunda: não passo'] },
    pares: [['p ∧ q', 'F se uma for F'], ['p ∨ q', 'F se as duas forem F'], ['p → q', 'F só em V → F'], ['~(p → q)', 'p e ~q'], ['Todo A é B (negação)', 'Algum A não é B'], ['p → q (equivale)', '~q → ~p']],
    vf: [['"Que horas são?" é uma proposição.', false, 'Pergunta não é proposição.'],
      ['p → q é falsa quando p é V e q é F.', true, 'Vera Fischer.'],
      ['A negação de "Todo policial é honesto" é "Nenhum policial é honesto".', false, 'É "Algum policial não é honesto".'],
      ['~(p ou q) equivale a ~p e ~q.', true, 'De Morgan.'],
      ['p → q equivale a q → p.', false, 'Equivale a ~q → ~p.'],
      ['Com 3 proposições, a tabela-verdade tem 8 linhas.', true, '2³ = 8.']],
    lac: [['A negação de "p → q" é "p ___ ~q".', 'e', ['ou', 'então', 'se']], ['Negação de "Todo A é B": "___ A não é B".', 'Algum', ['Nenhum', 'Todo', 'Cada']], ['Com 4 proposições, a tabela tem ___ linhas.', '16', ['8', '4', '32']]]
  };

  J.mat = {
    cor: '#c2410c', dg: 'pcPorcento',
    aula: [['Porcentagem e juros', 'pcPorcento', [0, 1]], ['Regra de três', null, [2]], ['Contagem e probabilidade', 'pcContagem', [3, 4]], ['Estatística', null, [5]]],
    ordem: { h: 'Ache a mediana de 9, 3, 7, 1, 5', i: ['Ordene: 1, 3, 5, 7, 9', 'Conte: 5 valores (ímpar)', 'Pegue o do meio (3º)', 'Mediana = 5'] },
    pares: [['+20%', '× 1,20'], ['−20%', '× 0,80'], ['Média', 'Soma ÷ quantidade'], ['Moda', 'O que mais aparece'], ['Mediana', 'O do meio, ordenado'], ['Combinação', 'Ordem não importa']],
    vf: [['Dois aumentos de 10% somam 20%.', false, 'Dão 21%.'],
      ['Mais agentes para a mesma tarefa = menos dias.', true, 'Grandezas inversamente proporcionais.'],
      ['Escolher 2 de 6 para uma equipe é combinação.', true, 'A ordem não importa.'],
      ['A mediana dispensa ordenar os dados.', false, 'Sempre ordene antes.'],
      ['Juros compostos são juros sobre juros.', true, 'M = C(1+i)ᵗ.'],
      ['+10% e depois −10% volta ao valor inicial.', false, 'Fica em 99%.']],
    lac: [['Desconto de 25% = multiplicar por ___.', '0,75', ['0,25', '1,25', '0,85']], ['Probabilidade = favoráveis ÷ ___.', 'possíveis', ['desfavoráveis', 'favoráveis', 'tentativas']], ['O valor que mais se repete é a ___.', 'moda', ['média', 'mediana', 'amplitude']]]
  };

  /* ================= LEI ORGÂNICA ================= */
  J.lc129org = {
    cor: '#b91c1c', dg: 'pcOrganograma',
    aula: [['O que é a PCMG', null, [0, 1]], ['Princípios', 'pcIn', [2, 3]], ['Estrutura', 'pcOrganograma', [4]], ['Chefia e Conselho Superior', 'pcChefe', [5, 6]]],
    ordem: { h: 'Ordem de substituição do Chefe da PCMG (art. 20)', i: ['Chefe Adjunto', 'Corregedor-Geral', 'Superintendente de Investigação e Polícia Judiciária', 'Chefe de Gabinete'] },
    pares: [['Chefe da PCMG', 'Preside o Conselho Superior'], ['Chefe Adjunto', 'Preside a Câmara Disciplinar'], ['Órgão Especial', 'Só Delegados-Gerais'], ['Corregedoria-Geral', 'Correições e PAD'], ['Governador', 'Nomeia o Chefe'], ['Acadepol', 'Formação dos policiais']],
    vf: [['A PCMG apura também as infrações militares.', false, 'Exceto as militares (art. 14).'],
      ['A PCMG subordina-se diretamente ao Governador.', true, 'Art. 15.'],
      ['O Chefe da PCMG precisa ter no mínimo 20 anos de serviço policial.', true, 'E ser do nível final da carreira.'],
      ['A Câmara Disciplinar é presidida pelo Chefe da PCMG.', false, 'Pelo Chefe Adjunto.'],
      ['O Detran-MG integra a estrutura da PCMG.', true, 'Órgão de administração (art. 17).'],
      ['A Acadepol é órgão da administração superior.', false, 'É órgão de administração.']],
    lac: [['O Chefe da PCMG é nomeado pelo ___.', 'Governador', ['Presidente', 'Secretário', 'Conselho']], ['A PCMG é órgão ___, essencial à segurança pública.', 'autônomo', ['subordinado', 'federal', 'militar']], ['O Conselho Superior é presidido pelo ___ da PCMG.', 'Chefe', ['Corregedor', 'Adjunto', 'Diretor']]]
  };

  J.lc129est = {
    cor: '#991b1b', dg: 'pcCarreiras',
    aula: [['Carreiras e ingresso', 'pcCarreiras', [0, 1]], ['Estágio probatório', 'pcIngresso', [2]], ['Prerrogativas', null, [3]], ['Jornada, licenças e carreira', 'pcJornada', [4, 5, 6]]],
    ordem: { h: 'Ordene as etapas de ingresso (art. 84)', i: ['Provas e títulos', 'Exame psicotécnico', 'Exames biomédicos', 'Exames biofísicos (testes físicos)', 'Investigação social'] },
    pares: [['Estágio probatório', '3 anos'], ['Jornada semanal', '40 horas'], ['Plantão máximo', '12 horas'], ['Casamento ou luto', '8 dias'], ['Progressão', 'Muda de grau'], ['Promoção', 'Muda de nível']],
    vf: [['O estágio probatório começa a contar do exercício.', false, 'Conta da posse.'],
      ['Delegado precisa ser bacharel em Direito.', true, 'Art. 85, I.'],
      ['O policial civil tem prisão especial.', true, 'Art. 45, X.'],
      ['De folga, o policial não tem dever de agir diante de um crime.', false, 'Há dever de imediata atuação (art. 58).'],
      ['Quem é suspenso por 30 dias ou mais perde a progressão no período.', true, 'Art. 99.'],
      ['Agente penitenciário é carreira policial civil.', false, 'As 5 carreiras: Delegado, Escrivão, Investigador, Médico-Legista e Perito.']],
    lac: [['O estágio probatório dura ___ anos.', '3', ['2', '4', '5']], ['Passar de grau no mesmo nível é ___.', 'progressão', ['promoção', 'remoção', 'reversão']], ['A jornada semanal do policial civil é de ___ horas.', '40', ['30', '44', '36']]]
  };

  J.disc5406 = {
    cor: '#7f1d1d', dg: 'pcPenas',
    aula: [['O que o edital cobra', null, [0]], ['Transgressões', 'pcLmg', [1]], ['As penas', 'pcPenas', [2, 3, 4]], ['Quem pune e como apura', 'pcCompetencia', [5, 6]]],
    ordem: { h: 'Ordene o caminho de uma falta disciplinar', i: ['Falta cometida', 'Instauração de sindicância ou processo', 'Defesa (contraditório e ampla defesa)', 'Julgamento pela autoridade competente', 'Aplicação da pena'] },
    pares: [['Repreensão', 'Por escrito, falta leve'], ['Suspensão', 'Até 90 dias'], ['Órgão disciplinar', 'Suspende até 60 dias'], ['Delegados regionais', 'Suspendem até 10 dias'], ['Processo administrativo', 'Obrigatório se cabe demissão'], ['Art. 151', 'Leves, médias e graves']],
    vf: [['As penas devem ser aplicadas na ordem da lista.', false, 'Dependem da natureza e gravidade da falta.'],
      ['A suspensão pode ser convertida em multa.', true, '50% por dia de vencimento ou remuneração.'],
      ['A suspensão pode chegar a 120 dias.', false, 'Máximo de 90 dias.'],
      ['Embriaguez habitual pode levar à demissão a bem do serviço público.', true, 'Art. 159.'],
      ['Demissão pode ser aplicada só por sindicância, sem processo.', false, 'Exige processo administrativo.'],
      ['As transgressões são leves, médias e graves.', true, 'Art. 151.']],
    lac: [['A suspensão não pode passar de ___ dias.', '90', ['30', '60', '120']], ['Transgressões: leves, médias e ___.', 'graves', ['gravíssimas', 'simples', 'culposas']], ['Delegados regionais suspendem por até ___ dias.', '10', ['5', '30', '60']]]
  };

  /* ================= ADMINISTRATIVO ================= */
  J.admprinc = {
    cor: '#0d9488', dg: 'pcLimpe',
    aula: [['Princípios', 'pcLimpe', [0]], ['Organização', 'pcDescentral', [1, 2]], ['Poderes', 'pcPoderes', [3, 4]], ['Agentes e responsabilidades', null, [5]]],
    ordem: { h: 'Monte o LIMPE', i: ['Legalidade', 'Impessoalidade', 'Moralidade', 'Publicidade', 'Eficiência'] },
    pares: [['Autarquia', 'Administração indireta'], ['Secretaria de Estado', 'Administração direta'], ['Poder de polícia', 'Limita o particular'], ['Poder disciplinar', 'Pune quem tem vínculo'], ['Desconcentração', 'Mesma pessoa jurídica'], ['Descentralização', 'Outra pessoa jurídica']],
    vf: [['Razoabilidade é princípio expresso no art. 37.', false, 'É implícito; os expressos são LIMPE.'],
      ['Entre a União e suas autarquias há hierarquia.', false, 'Há só controle (tutela).'],
      ['Poder de polícia tem autoexecutoriedade.', true, 'Atributos DAC.'],
      ['Absolvição penal por falta de provas impede a punição administrativa.', false, 'Só inexistência do fato ou negativa de autoria.'],
      ['Empresa pública integra a Administração indireta.', true, 'Com autarquia, fundação e sociedade de economia mista.'],
      ['Decreto regulamentar pode criar obrigações não previstas em lei.', false, 'Serve só para a fiel execução da lei.']],
    lac: [['O "E" do LIMPE é ___.', 'Eficiência', ['Economia', 'Equidade', 'Ética']], ['Interditar um bar irregular é poder de ___.', 'polícia', ['hierárquico', 'disciplinar', 'regulamentar']], ['Criar autarquia é ___.', 'descentralização', ['desconcentração', 'avocação', 'delegação']]]
  };

  J.atos = {
    cor: '#0f766e', dg: 'pcAnulRev',
    aula: [['Elementos do ato', 'pcComfifor', [0]], ['Atributos', null, [1]], ['Anulação e revogação', 'pcAnulRev', [2, 3]], ['Responsabilidade do Estado', 'pcResp', [4, 5, 6]]],
    ordem: { h: 'Ordene a responsabilidade civil do Estado', i: ['Agente público age', 'Vítima sofre dano', 'Prova-se o nexo causal', 'Estado indeniza (sem discutir culpa)', 'Estado cobra do agente, se houve dolo ou culpa'] },
    pares: [['Anulação', 'Ato ilegal'], ['Revogação', 'Conveniência e oportunidade'], ['Ex tunc', 'Retroage'], ['Ex nunc', 'Daqui para frente'], ['Imperatividade', 'Impõe-se ao particular'], ['Risco administrativo', 'Responsabilidade objetiva']],
    vf: [['O Judiciário pode revogar atos do Executivo.', false, 'Só anula (controle de legalidade).'],
      ['Competência, finalidade e forma são sempre vinculadas.', true, 'Motivo e objeto podem ser discricionários.'],
      ['A revogação produz efeitos ex tunc.', false, 'Ex nunc.'],
      ['A vítima deve processar o Estado, não o servidor diretamente.', true, 'Tese da dupla garantia (STF).'],
      ['Culpa exclusiva da vítima afasta a responsabilidade do Estado.', true, 'É excludente.'],
      ['A responsabilidade do Estado por ação depende de culpa.', false, 'É objetiva.']],
    lac: [['Ato ilegal deve ser ___.', 'anulado', ['revogado', 'convalidado', 'cassado']], ['A responsabilidade do Estado é ___.', 'objetiva', ['subjetiva', 'integral', 'nenhuma']], ['O regresso contra o agente exige dolo ou ___.', 'culpa', ['risco', 'nexo', 'dano']]]
  };

  J.improb = {
    cor: '#115e59', dg: 'pcImprob',
    aula: [['Só com dolo', null, [0]], ['Os três tipos', 'pcImprob', [1]], ['Sanções e prazos', 'pcImprobNum', [2, 3, 4]]],
    ordem: { h: 'Do ato MENOS grave ao MAIS grave', i: ['Violar princípios (art. 11)', 'Lesão ao erário (art. 10)', 'Enriquecimento ilícito (art. 9º)'] },
    pares: [['Art. 9º', 'Enriquecimento ilícito'], ['Art. 10', 'Lesão ao erário'], ['Art. 11', 'Violação de princípios'], ['Prescrição', '8 anos'], ['Lei 14.230/2021', 'Fim da modalidade culposa'], ['Direitos políticos (art. 9º)', 'Até 14 anos']],
    vf: [['Ainda existe improbidade culposa.', false, 'Desde 2021, só dolosa.'],
      ['A ação de improbidade tem natureza civil.', true, 'Não é ação penal.'],
      ['O particular que se beneficia do ato pode responder.', true, 'Art. 3º.'],
      ['No art. 11 cabe suspensão dos direitos políticos.', false, 'Cabem multa e proibição de contratar.'],
      ['O rol do art. 11 é exemplificativo.', false, 'É taxativo.'],
      ['Receber propina é enriquecimento ilícito.', true, 'Art. 9º.']],
    lac: [['A improbidade hoje exige ___.', 'dolo', ['culpa', 'dano', 'condenação']], ['A ação prescreve em ___ anos.', '8', ['5', '10', '12']], ['Receber propina é ___ ilícito.', 'enriquecimento', ['dano', 'princípio', 'abuso']]]
  };

  /* ================= CONSTITUCIONAL ================= */
  J.dirfund = {
    cor: '#4f46e5', dg: 'pcCasa',
    aula: [['Fundamentos da República', null, [0]], ['Casa e comunicações', 'pcCasa', [1, 2]], ['Crimes na Constituição', 'pcRaga', [3]], ['Remédios e tratados', 'pcRemedios', [4, 5]]],
    ordem: { h: 'Monte os fundamentos (SOCIDIVAPLU)', i: ['Soberania', 'Cidadania', 'Dignidade da pessoa humana', 'Valores sociais do trabalho e da livre iniciativa', 'Pluralismo político'] },
    pares: [['Habeas corpus', 'Liberdade de locomoção'], ['Habeas data', 'Dados pessoais'], ['Mandado de injunção', 'Falta de norma'], ['Ação popular', 'Só o cidadão'], ['Racismo', 'Imprescritível'], ['Tortura', 'Sem graça ou anistia']],
    vf: [['Com mandado judicial, a polícia pode entrar na casa à noite sem consentimento.', false, 'Ordem judicial só de dia.'],
      ['Em flagrante, pode-se entrar na casa a qualquer hora.', true, 'Art. 5º, XI.'],
      ['A tortura é imprescritível.', false, 'É inafiançável e sem graça/anistia, mas prescreve.'],
      ['Qualquer pessoa pode impetrar habeas corpus.', true, 'E é gratuito.'],
      ['A interceptação telefônica pode ser usada em processo cível.', false, 'Só investigação criminal ou instrução penal.'],
      ['Tratado de DH aprovado com 3/5 em 2 turnos equivale a emenda.', true, 'Art. 5º, § 3º.']],
    lac: [['Com ordem judicial, entra-se na casa só durante o ___.', 'dia', ['noite', 'fim de semana', 'expediente']], ['Remédio para dados pessoais: habeas ___.', 'data', ['corpus', 'juris', 'scriptum']], ['Racismo é inafiançável e ___.', 'imprescritível', ['anistiável', 'afiançável', 'prescritível']]]
  };

  J.estado = {
    cor: '#4338ca', dg: 'pc144',
    aula: [['O Estado e a Federação', null, [0]], ['Art. 144: segurança pública', 'pc144', [1, 2, 3]], ['Funções essenciais à Justiça', null, [4]], ['Defesa do Estado', 'pcDefesaSitio', [5]]],
    ordem: { h: 'Estado de sítio: ordene os passos', i: ['Presidente ouve os Conselhos', 'Presidente solicita autorização ao Congresso', 'Congresso autoriza', 'Presidente decreta o sítio'] },
    pares: [['Polícia Civil', 'Polícia judiciária'], ['Polícia Militar', 'Policiamento ostensivo'], ['Polícia Penal', 'Presídios'], ['PRF', 'Rodovias federais'], ['Ministério Público', 'Controle externo da polícia'], ['Estado de defesa', 'Decreta e depois o Congresso aprecia']],
    vf: [['A polícia civil é dirigida por delegado de carreira.', true, 'Art. 144, § 4º.'],
      ['Forças Armadas estão no art. 144.', false, 'Estão no art. 142.'],
      ['O controle externo da atividade policial é do Judiciário.', false, 'É do Ministério Público.'],
      ['O estado de sítio exige autorização prévia do Congresso.', true, 'Art. 137.'],
      ['A polícia penal foi incluída no art. 144 em 2019.', true, 'EC 104/2019.'],
      ['Os Municípios não têm autonomia.', false, 'Todos os entes são autônomos (art. 18).']],
    lac: [['As polícias civis apuram infrações penais, exceto as ___.', 'militares', ['federais', 'eleitorais', 'hediondas']], ['O controle externo da atividade policial cabe ao ___.', 'Ministério Público', ['Judiciário', 'Governador', 'Tribunal de Contas']], ['O estado de defesa dura até ___ dias.', '30', ['60', '90', '15']]]
  };

  /* ================= PENAL ================= */
  J.teoria = {
    cor: '#dc2626', dg: 'pcIter',
    aula: [['Princípios', null, [0]], ['Tempo, lugar e prazo', 'pcLuta', [1, 2]], ['O que é crime', 'pcExcludentes', [3]], ['Tentativa e arrependimentos', 'pcIter', [4]], ['Concurso de pessoas', null, [5]]],
    ordem: { h: 'Ordene o iter criminis', i: ['Cogitação', 'Preparação', 'Execução', 'Consumação', 'Exaurimento'] },
    pares: [['Tempo do crime', 'Atividade'], ['Lugar do crime', 'Ubiquidade'], ['Tentativa', 'Reduz de 1/3 a 2/3'], ['Desistência voluntária', 'Responde pelo já praticado'], ['Arma de brinquedo', 'Crime impossível'], ['Coação moral irresistível', 'Exclui a culpabilidade']],
    vf: [['O prazo penal inclui o dia do começo.', true, 'Art. 10 do CP.'],
      ['Na desistência voluntária, o agente responde por tentativa.', false, 'Responde só pelos atos já praticados.'],
      ['A lei penal mais benéfica retroage.', true, 'Mesmo após a condenação definitiva.'],
      ['Legítima defesa exclui a culpabilidade.', false, 'Exclui a ilicitude.'],
      ['A cogitação é punível.', false, 'Pensar não é crime.'],
      ['O arrependimento posterior exige crime sem violência ou grave ameaça.', true, 'Art. 16.']],
    lac: [['Tempo do crime: teoria da ___.', 'atividade', ['ubiquidade', 'resultado', 'consumação']], ['Na tentativa a pena reduz de 1/3 a ___.', '2/3', ['1/2', '1/6', '3/4']], ['Legítima defesa exclui a ___.', 'ilicitude', ['tipicidade', 'culpabilidade', 'punibilidade']]]
  };

  J.especie = {
    cor: '#b91c1c', dg: 'pcPatrimonio',
    aula: [['Patrimônio', 'pcPatrimonio', [0]], ['Pessoa e dignidade sexual', null, [1, 2]], ['Administração Pública', 'pcConcussao', [3, 4]], ['Ação penal', 'pcPeculato', [5]]],
    ordem: { h: 'Do crime de funcionário MAIS "agressivo" ao mais "passivo"', i: ['Concussão (exige)', 'Corrupção passiva (solicita)', 'Corrupção passiva (aceita promessa)', 'Prevaricação (deixa de agir por interesse pessoal)'] },
    pares: [['Furto', 'Sem violência'], ['Roubo', 'Com violência ou grave ameaça'], ['Estelionato', 'Fraude (engano)'], ['Concussão', 'Exigir'], ['Corrupção ativa', 'Particular oferece'], ['Prevaricação', 'Interesse ou sentimento pessoal']],
    vf: [['Roubo exige violência ou grave ameaça.', true, 'Art. 157.'],
      ['No estupro de vulnerável, o consentimento do menor de 14 anos afasta o crime.', false, 'É irrelevante (Súmula 593 STJ).'],
      ['Concussão é o funcionário exigir vantagem indevida.', true, 'Art. 316.'],
      ['No peculato culposo, a reparação antes da sentença final extingue a punibilidade.', true, 'Art. 312, § 3º.'],
      ['Crimes sexuais dependem de representação da vítima.', false, 'Desde 2018, ação pública incondicionada.'],
      ['O prazo de representação conta da data do fato, sempre.', false, 'Conta de quando se sabe quem é o autor.']],
    lac: [['Funcionário que exige vantagem comete ___.', 'concussão', ['corrupção passiva', 'peculato', 'prevaricação']], ['Particular que oferece propina comete corrupção ___.', 'ativa', ['passiva', 'culposa', 'privilegiada']], ['O prazo de representação é de ___ meses.', '6', ['3', '12', '2']]]
  };

  /* ================= PROCESSO PENAL ================= */
  J.ip = {
    cor: '#c2410c', dg: 'pcIPcarac',
    aula: [['Características', 'pcIPcarac', [0]], ['Como começa', null, [1, 3]], ['Prazos', 'pcPrazosIP', [2]], ['Indiciamento e valor', null, [4, 5]]],
    ordem: { h: 'Ordene o caminho do inquérito', i: ['Notícia do crime', 'Instauração (portaria ou flagrante)', 'Diligências', 'Indiciamento', 'Relatório ao juiz'] },
    pares: [['Indiciado preso', '10 dias'], ['Indiciado solto', '30 dias'], ['Ação privada', 'Requerimento do ofendido'], ['Delatio criminis', 'Comunicação de qualquer pessoa'], ['Indiciamento', 'Privativo do delegado'], ['SV 14', 'Acesso do defensor']],
    vf: [['O delegado pode arquivar o inquérito.', false, 'Art. 17: não pode.'],
      ['O inquérito é dispensável.', true, 'O MP pode denunciar com outras provas.'],
      ['Denúncia anônima sozinha basta para instaurar o IP.', false, 'Exige diligências preliminares.'],
      ['O juiz pode condenar só com base no inquérito.', false, 'Art. 155, salvo provas cautelares, não repetíveis e antecipadas.'],
      ['O defensor tem acesso aos elementos já documentados.', true, 'Súmula Vinculante 14.'],
      ['Em crime de ação pública incondicionada, o IP pode começar de ofício.', true, 'Por portaria.']],
    lac: [['Indiciado preso: o IP termina em ___ dias.', '10', ['15', '30', '5']], ['O delegado não pode ___ o inquérito.', 'arquivar', ['instaurar', 'relatar', 'presidir']], ['Comunicação do crime por qualquer pessoa: delatio ___.', 'criminis', ['juris', 'facti', 'legis']]]
  };

  J.prisao = {
    cor: '#9a3412', dg: 'pcFlagrante',
    aula: [['Tipos de flagrante', 'pcFlagrante', [0]], ['Preparado, esperado e forjado', 'pcFlagTipos', [1]], ['Depois da prisão', 'pcCustodiaAud', [2, 3]], ['Cadeia de custódia e provas', 'pcCustodia', [4, 5]]],
    ordem: { h: 'Ordene a cadeia de custódia (as 5 primeiras)', i: ['Reconhecimento', 'Isolamento', 'Fixação', 'Coleta', 'Acondicionamento'] },
    pares: [['Flagrante próprio', 'Acaba de cometer'], ['Flagrante impróprio', 'Perseguido logo após'], ['Flagrante presumido', 'Encontrado logo depois'], ['Flagrante preparado', 'Crime impossível'], ['Audiência de custódia', '24 horas'], ['Temporária (hediondo)', '30 + 30 dias']],
    vf: [['Qualquer pessoa pode prender em flagrante.', true, 'E a polícia deve (art. 301).'],
      ['O juiz pode decretar preventiva de ofício.', false, 'Após o Pacote Anticrime, não.'],
      ['Prisão temporária cabe durante o processo.', false, 'Só no inquérito.'],
      ['O flagrante esperado é válido.', true, 'A polícia só aguarda.'],
      ['A confissão supre o exame de corpo de delito.', false, 'Art. 158.'],
      ['O delegado concede fiança se a pena máxima for de até 4 anos.', true, 'Art. 322.']],
    lac: [['Flagrante preparado gera crime ___.', 'impossível', ['tentado', 'consumado', 'culposo']], ['A audiência de custódia ocorre em até ___ horas.', '24', ['48', '72', '12']], ['Prova obtida de prova ilícita é ___ (fruto da árvore envenenada).', 'ilícita por derivação', ['válida', 'emprestada', 'cautelar']]]
  };

  /* ================= LEGISLAÇÃO EXTRAVAGANTE ================= */
  J.drogas = {
    cor: '#9333ea', dg: 'pcPosse',
    aula: [['Usuário x traficante', null, [0, 1]], ['Armas', 'pcPosse', [2]], ['Hediondos', 'pcAgif', [3]], ['Progressão e trânsito', 'pcProgressao', [4, 5]]],
    ordem: { h: 'Progressão em hediondo: do menor ao maior percentual', i: ['Primário (40%)', 'Primário com morte (50%)', 'Reincidente (60%)', 'Reincidente com morte (70%)'] },
    pares: [['Art. 28', 'Usuário: sem prisão'], ['Art. 33', 'Tráfico: 5 a 15 anos'], ['Art. 35', 'Associação: 2+ pessoas'], ['Posse', 'Em casa ou no trabalho'], ['Porte', 'Fora de casa'], ['Hediondo', 'Sem anistia, graça, indulto e fiança']],
    vf: [['Tráfico privilegiado é hediondo.', false, 'Não é (LEP, art. 112, § 5º).'],
      ['Usuário de drogas pode ser preso em flagrante e recolhido.', false, 'Não há pena de prisão no art. 28.'],
      ['Arma sem registro dentro de casa é posse irregular.', true, 'Art. 12.'],
      ['Latrocínio é crime hediondo.', true, 'Lei 8.072/90.'],
      ['Quem presta pronto socorro à vítima no trânsito não é preso em flagrante.', true, 'CTB, art. 301.'],
      ['Associação para o tráfico exige 4 pessoas.', false, 'Basta 2.']],
    lac: [['A pena do tráfico é de 5 a ___ anos.', '15', ['10', '20', '8']], ['Arma em casa sem registro: ___ irregular.', 'posse', ['porte', 'comércio', 'tráfico']], ['Hediondo primário progride com ___ da pena.', '40%', ['1/6', '50%', '60%']]]
  };

  J.mpenha = {
    cor: '#7e22ce', dg: 'pcViolencias',
    aula: [['Maria da Penha', 'pcViolencias', [0, 1, 2]], ['Abuso de autoridade', null, [3]], ['Interceptação', 'pcIntercepta', [4]], ['Organização criminosa', 'pcGrupos', [5]]],
    ordem: { h: 'Afastar o agressor do lar: quem pode, em ordem (art. 12-C)', i: ['O juiz', 'O delegado (se não houver comarca)', 'O policial (sem comarca e sem delegado)', 'Comunicar o juiz em 24 h'] },
    pares: [['Violência patrimonial', 'Reter bens e documentos'], ['Violência moral', 'Calúnia, difamação, injúria'], ['Abuso de autoridade', 'Dolo específico'], ['Interceptação', '15 dias renováveis'], ['ORCRIM', '4 ou mais pessoas'], ['Ação controlada', 'Retardar a intervenção']],
    vf: [['A Maria da Penha exige que agressor e vítima morem juntos.', false, 'Independe de coabitação.'],
      ['Não se aplica a Lei 9.099 na violência doméstica contra a mulher.', true, 'Art. 41.'],
      ['Divergência na interpretação da lei configura abuso de autoridade.', false, 'Art. 1º, § 2º.'],
      ['Interceptação cabe para crime punido com detenção.', false, 'Só reclusão.'],
      ['A lesão corporal doméstica é de ação pública incondicionada.', true, 'Súmula 542 STJ.'],
      ['Infiltração de agentes depende de autorização judicial.', true, 'Lei 12.850/13.']],
    lac: [['Maria da Penha: 5 formas — física, psicológica, sexual, patrimonial e ___.', 'moral', ['verbal', 'digital', 'econômica']], ['ORCRIM exige ___ ou mais pessoas.', '4', ['2', '3', '5']], ['A interceptação dura ___ dias, renováveis.', '15', ['30', '10', '60']]]
  };

  /* ================= MEDICINA LEGAL ================= */
  J.trauma = {
    cor: '#0f766e', dg: 'pcInstrumentos',
    aula: [['Instrumentos simples', 'pcInstrumentos', [0, 1]], ['Lesões contusas', null, [2]], ['Tiro: entrada e saída', 'pcTiro', [3]], ['Lesão grave e gravíssima', 'pcLesao', [4, 5]]],
    ordem: { h: 'Cores da equimose com o passar dos dias', i: ['Vermelha', 'Violácea', 'Azulada', 'Esverdeada', 'Amarelada'] },
    pares: [['Faca', 'Perfuroincisa'], ['Projétil', 'Perfurocontusa'], ['Navalha', 'Incisa'], ['Machado', 'Cortocontusa'], ['Agulha', 'Punctória'], ['Soco', 'Contusa']],
    vf: [['O projétil de arma de fogo é perfurocortante.', false, 'É perfurocontundente.'],
      ['A zona de tatuagem sai com lavagem.', false, 'Quem sai é o esfumaçamento.'],
      ['Incapacidade por mais de 30 dias é lesão grave.', true, 'Art. 129, § 1º.'],
      ['Perda de membro é lesão gravíssima.', true, 'Art. 129, § 2º.'],
      ['O orifício de saída costuma ser menor que o de entrada.', false, 'Costuma ser maior e irregular.'],
      ['A marca de Jellinek indica entrada de corrente elétrica.', true, 'Energia física.']],
    lac: [['Faca de ponta e gume produz lesão ___.', 'perfuroincisa', ['perfurocontusa', 'incisa', 'contusa']], ['Tiro encostado no crânio: câmara de mina de ___.', 'Hoffmann', ['Nysten', 'Jellinek', 'Lichtenberg']], ['Debilidade permanente é lesão ___.', 'grave', ['leve', 'gravíssima', 'culposa']]]
  };

  J.tanato = {
    cor: '#134e4a', dg: 'pcCronologia',
    aula: [['Sinais da morte', null, [0]], ['Livores e rigidez', 'pcCronologia', [1, 2]], ['Putrefação', 'pcPutrefacao', [3]], ['Asfixias', 'pcSulco', [4, 5]]],
    ordem: { h: 'Ordene as fases da putrefação', i: ['Coloração (mancha verde)', 'Gasosa', 'Coliquativa', 'Esqueletização'] },
    pares: [['Enforcamento', 'Peso do próprio corpo'], ['Estrangulamento', 'Laço com força externa'], ['Esganadura', 'Mãos'], ['Afogamento', 'Cogumelo de espuma'], ['Lei de Nysten', 'Rigidez crânio → pés'], ['Adipocera', 'Ambiente úmido sem ar']],
    vf: [['A esganadura usa um laço.', false, 'Usa as mãos.'],
      ['A mancha verde surge na fossa ilíaca direita.', true, 'Em cerca de 18 a 24 h.'],
      ['No afogado, a mancha verde começa no tórax.', true, 'E na cabeça.'],
      ['A rigidez começa pelos pés.', false, 'Começa pela mandíbula e nuca.'],
      ['Livores fixos não mudam se o corpo for virado.', true, 'Fixam por volta de 8 a 12 h.'],
      ['Mumificação ocorre em ambiente úmido.', false, 'Ocorre em calor seco.']],
    lac: [['A constrição do pescoço com as mãos é a ___.', 'esganadura', ['estrangulação', 'enforcamento', 'sufocação']], ['A rigidez segue a Lei de ___.', 'Nysten', ['Vucetich', 'Hoffmann', 'Lombroso']], ['Sinal típico do afogado: cogumelo de ___.', 'espuma', ['sangue', 'saliva', 'fuligem']]]
  };

  J.ident = {
    cor: '#115e59', dg: 'pcVucetich',
    aula: [['Bons métodos e datiloscopia', 'pcVucetich', [0, 1]], ['Odontologia legal', 'pcOdontoLegal', [2]], ['Perícia e documentos', 'pcLaudo', [3, 4, 5]], ['Imputabilidade', null, [6]]],
    ordem: { h: 'Ordene as partes do laudo', i: ['Preâmbulo', 'Quesitos', 'Histórico', 'Descrição', 'Discussão', 'Conclusão', 'Respostas aos quesitos'] },
    pares: [['Arco', 'Sem delta'], ['Presilha interna', 'Delta à direita'], ['Presilha externa', 'Delta à esquerda'], ['Verticilo', 'Dois deltas'], ['Auto', 'Ditado ao escrivão'], ['Laudo', 'Redigido pelo perito']],
    vf: [['A perícia pode ser feita por 1 perito oficial.', true, 'Art. 159 do CPP.'],
      ['O verticilo não tem delta.', false, 'Tem dois; o arco não tem.'],
      ['A descrição é a parte mais importante do laudo.', true, 'Visum et repertum.'],
      ['Dentes são úteis para identificar corpos carbonizados.', true, 'Resistem ao fogo.'],
      ['Embriaguez voluntária completa isenta de pena.', false, 'Só a de caso fortuito ou força maior.'],
      ['O semi-imputável tem a pena reduzida de 1/3 a 2/3.', true, 'Art. 26, parágrafo único.']],
    lac: [['Desenho datiloscópico sem delta: ___.', 'arco', ['verticilo', 'presilha', 'espiral']], ['Na falta de perito oficial, a perícia é feita por ___ pessoas idôneas.', '2', ['3', '1', '4']], ['Relatório ditado ao escrivão é o ___.', 'auto', ['laudo', 'parecer', 'atestado']]]
  };

  /* ================= CRIMINOLOGIA ================= */
  J.crimbase = {
    cor: '#be185d', dg: 'pcObjetos',
    aula: [['Ciência empírica', null, [0]], ['Os 4 objetos', 'pcObjetos', [1, 2]], ['Vitimização', 'pcVitimizacao', [3]], ['Cifras e prevenção', 'pcPrevencao', [4, 5]]],
    ordem: { h: 'Ordene as vitimizações', i: ['Primária: o crime', 'Secundária: o sistema', 'Terciária: família e comunidade'] },
    pares: [['Cifra negra', 'Crimes não registrados'], ['Cifra dourada', 'Crimes de colarinho branco'], ['Prevenção primária', 'Educação e emprego'], ['Prevenção secundária', 'Policiamento e urbanismo'], ['Prevenção terciária', 'O preso'], ['Mendelsohn', 'Pai da vitimologia']],
    vf: [['A criminologia usa método dedutivo.', false, 'Empírico e indutivo.'],
      ['A vítima é objeto da criminologia.', true, 'Com delito, delinquente e controle social.'],
      ['Família e escola são controle social formal.', false, 'São informal.'],
      ['Ouvir a vítima várias vezes no processo é vitimização secundária.', true, 'Causada pelo sistema.'],
      ['Policiamento ostensivo é prevenção primária.', false, 'É secundária.'],
      ['Cifra negra é a subnotificação de crimes.', true, 'Crimes que não chegam às autoridades.']],
    lac: [['A criminologia é ciência empírica e ___.', 'interdisciplinar', ['normativa', 'dedutiva', 'jurídica']], ['Sofrimento causado pelo sistema: vitimização ___.', 'secundária', ['primária', 'terciária', 'direta']], ['Crimes não registrados formam a cifra ___.', 'negra', ['dourada', 'cinza', 'verde']]]
  };

  J.escolas = {
    cor: '#9d174d', dg: 'pcEscolas',
    aula: [['Clássica x Positiva', null, [0, 1]], ['Chicago e aprendizagem', 'pcEscolas', [2, 3]], ['Merton e subculturas', 'pcMerton', [4]], ['Consenso x conflito', 'pcConsenso', [5]]],
    ordem: { h: 'Ordene as escolas no tempo', i: ['Clássica (Beccaria)', 'Positiva (Lombroso)', 'Chicago (ecologia)', 'Labelling approach', 'Criminologia crítica'] },
    pares: [['Beccaria', 'Dos Delitos e das Penas'], ['Lombroso', 'Criminoso nato'], ['Sutherland', 'Crime aprendido'], ['Merton', 'Anomia'], ['Becker', 'Etiquetamento'], ['Wilson e Kelling', 'Janelas quebradas']],
    vf: [['Para a Escola Clássica, o crime é ente jurídico.', true, 'Livre-arbítrio.'],
      ['Lombroso é da Escola Clássica.', false, 'É da Positiva.'],
      ['Sutherland criou a expressão "crime do colarinho branco".', true, 'Associação diferencial.'],
      ['Labelling é teoria do consenso.', false, 'É do conflito.'],
      ['Na inovação de Merton, o indivíduo usa meios ilegítimos para o sucesso.', true, 'Meta sim, meio não.'],
      ['A teoria das janelas quebradas inspirou a tolerância zero.', true, 'Nova York, anos 1990.']],
    lac: [['O "criminoso nato" é de ___.', 'Lombroso', ['Beccaria', 'Merton', 'Becker']], ['Para Sutherland, o crime é ___.', 'aprendido', ['inato', 'genético', 'acidental']], ['Teoria do rótulo: labelling ___.', 'approach', ['theory', 'school', 'model']]]
  };

  /* ================= DIREITOS HUMANOS ================= */
  J.dhteoria = {
    cor: '#2563eb', dg: 'pcGeracoes',
    aula: [['Características', null, [0]], ['Gerações', 'pcGeracoes', [1]], ['História', 'pcMarcos', [2, 3]], ['Vulneráveis e segurança pública', 'pcForca', [4, 5]]],
    ordem: { h: 'Ordene os marcos no tempo', i: ['Magna Carta (1215)', 'Declaração francesa (1789)', 'DUDH (1948)', 'Pactos da ONU (1966)', 'Pacto de San José (1969)'] },
    pares: [['1ª geração', 'Liberdade'], ['2ª geração', 'Igualdade'], ['3ª geração', 'Fraternidade'], ['DUDH', '1948'], ['Non-refoulement', 'Não devolver refugiado'], ['ODS 16', 'Paz, justiça e instituições']],
    vf: [['A DUDH é um tratado internacional.', false, 'É resolução da Assembleia Geral.'],
      ['Saúde e educação são direitos de 2ª geração.', true, 'Exigem prestação do Estado.'],
      ['Os direitos humanos podem ser vendidos.', false, 'São inalienáveis.'],
      ['Meio ambiente equilibrado é direito de 3ª geração.', true, 'Difuso, de solidariedade.'],
      ['A arma de fogo deve ser o último recurso do policial.', true, 'Princípios da ONU (1990).'],
      ['Uma nova geração de direitos substitui a anterior.', false, 'Os direitos se somam.']],
    lac: [['A 1ª geração corresponde à ___.', 'liberdade', ['igualdade', 'fraternidade', 'solidariedade']], ['A DUDH é de ___.', '1948', ['1945', '1966', '1789']], ['Direitos humanos não se vendem: são ___.', 'inalienáveis', ['divisíveis', 'prescritíveis', 'renunciáveis']]]
  };

  J.dhsist = {
    cor: '#1d4ed8', dg: 'pcComissaoCorte',
    aula: [['Global e regional', null, [0]], ['Sistema interamericano', 'pcComissaoCorte', [1, 2]], ['Tratados no Brasil', 'pcTratados', [3, 4]], ['Federalização', 'pcIdc', [5]]],
    ordem: { h: 'Caminho de uma denúncia no sistema interamericano', i: ['Vítima esgota os recursos internos', 'Petição à Comissão (Washington)', 'Comissão investiga e recomenda', 'Comissão leva o caso à Corte', 'Corte (San José) julga'] },
    pares: [['Comissão Interamericana', 'Washington'], ['Corte Interamericana', 'San José'], ['Pacto de San José', 'Decreto 678/1992'], ['Tratado de DH sem rito', 'Supralegal'], ['Depositário infiel', 'Prisão ilícita (SV 25)'], ['IDC', 'PGR pede ao STJ']],
    vf: [['A pessoa pode peticionar direto à Corte Interamericana.', false, 'Vai à Comissão.'],
      ['O Brasil reconhece a jurisdição da Corte desde 1998.', true, 'Decreto Legislativo 89/1998.'],
      ['Tratado de DH sem o rito do § 3º tem status de lei ordinária.', false, 'Supralegal (STF).'],
      ['A prisão civil do devedor de alimentos é permitida.', true, 'Única admitida.'],
      ['O IDC é julgado pelo STF.', false, 'Pelo STJ.'],
      ['O caso Maria da Penha passou pela Comissão Interamericana.', true, 'Relatório de 2001.']],
    lac: [['A Corte Interamericana fica em ___.', 'San José', ['Washington', 'Genebra', 'Haia']], ['Tratado de DH comum tem status ___.', 'supralegal', ['constitucional', 'legal', 'infralegal']], ['O IDC é pedido pelo PGR ao ___.', 'STJ', ['STF', 'TRF', 'TSE']]]
  };
})();
