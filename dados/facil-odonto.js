/* Linguagem simples, exemplos do dia a dia e palácio da memória — concurso Dentista (Conceição de Ipanema).
   c: por cartão da aula (mesma ordem de dados/jogos-*.js) → [em palavras simples, no dia a dia].
   p: palácio (porta, sala, cozinha, quarto, banheiro...) → [cena absurda, ideia-chave]. */
window.FACIL = window.FACIL || {};
(() => {
  const F = (window.FACIL['odonto-conceicao-ipanema'] = window.FACIL['odonto-conceicao-ipanema'] || {});

  /* ---------------- PORTUGUÊS ---------------- */
  F.interp = {
    c: [['**Compreender** é repetir o que está escrito. **Interpretar** é tirar uma conclusão lógica do que está escrito. A banca erra de 3 jeitos: inventa coisa, corta pedaço ou diz o contrário.',
      'Bilhete na geladeira: "Acabou o leite". Compreender: não tem leite. Interpretar: alguém precisa ir ao mercado. Dizer "a família odeia leite" é **extrapolar**.'],
    ['Cada texto tem uma "função": contar história, descrever, defender opinião, informar ou mandar fazer. **Coesão** são as "costuras": palavras que voltam ou antecipam outras.',
      'Receita de bolo = **injuntivo** (manda fazer). Notícia = expositivo. "Comprei um carro. **Ele** é azul": "ele" retoma o carro (anáfora).'],
    ['Figuras de linguagem são jeitos "enfeitados" de falar. Cada uma tem uma marca: comparação escondida, troca de nomes, exagero, suavizar, opostos.',
      '"Morri de rir" = **hipérbole**. "Ele partiu desta pra melhor" = **eufemismo**. "Li Machado" (a obra pelo autor) = **metonímia**.']],
    p: [['Na porta, um **detetive com lupa** só lê o que está escrito no capacho e repete em voz alta.', 'Compreender = o que o texto DIZ'],
      ['Na sala, um **balão gigante** sobe além do teto (extrapolou), outro murcha pela metade (reduziu) e um terceiro vira de cabeça pra baixo (contradição).', '3 erros: extrapolar, reduzir, contradizer'],
      ['Na cozinha, uma **receita fala sozinha** dando ordens: "Bata! Misture! Asse!".', 'Injuntivo = dá instruções'],
      ['No quarto, o travesseiro **grita "SEMPRE! NUNCA! TODOS!"** e você joga ele pela janela.', 'Palavra absoluta = alternativa suspeita'],
      ['No banheiro, o espelho **chora de tanto rir** ("morri de rir") e o chuveiro conversa com você.', 'Hipérbole e prosopopeia']]
  };
  F.conc = {
    c: [['O verbo "copia" o sujeito: sujeito no plural, verbo no plural. Mas **HAVER** (= existir) e **FAZER** (= tempo) não têm sujeito, então ficam sempre no singular.',
      '"**Faltaram** dois dentistas hoje" (dois dentistas faltaram). "**Havia** muitos pacientes" — nunca "haviam". "**Faz** dois anos que me formei".'],
    ['Alguns casos enganam o ouvido: "mais de um" pede singular; "é proibido" só varia se tiver artigo antes.',
      'Placa da clínica: "É proibido **entrada**" (sem artigo) ou "É proibid**a** **a** entrada" (com artigo). Os dois estão certos.'],
    ['Palavra que descreve concorda com quem descreve. **Meio** = "um pouco" não muda; **meia** = metade muda. **Obrigado/anexo** concordam com a pessoa/coisa.',
      'Ela diz "obrigad**a**". Ele diz "obrigad**o**". "Estou **meio** cansada" (um pouco) e "comi **meia** pizza" (metade).']],
    p: [['Na porta, **dois dentistas** batem e gritam: "FALTAMOS!" — eles estão no plural e o verbo também.', 'Verbo concorda com o sujeito'],
      ['Na sala, um **fantasma chamado HAVER** está sozinho no sofá: ele nunca anda em grupo.', 'HAVER = existir → singular'],
      ['Na cozinha, um **relógio gigante** cozinha e diz "FAZ dois anos que estou aqui".', 'FAZER (tempo) → singular'],
      ['No quarto, uma placa: "É proibido entrada", mas quando chega **A** porta-guarda, vira "É proibidA A entrada".', 'Com artigo varia'],
      ['No banheiro, uma moça corta a toalha ao **MEIO** e diz "estou meio cansada, obrigadA".', 'Meio (advérbio) não varia; obrigada varia']]
  };
  F.crase = {
    c: [['Crase é o encontro de dois "a": a **preposição** (pedida pelo verbo) + o **artigo** (da palavra feminina). Por isso só aparece antes de feminino.',
      'Truque do masculino: "Fui **à** clínica" → "Fui **ao** consultório". Virou AO? Então tem crase.'],
    ['Há casos em que a crase é obrigatória (horas, expressões femininas) e casos proibidos (antes de masculino, verbo, pronome pessoal).',
      '"Chego **às** 8h". "Saio **à** noite". Mas "Andei **a** pé" (masculino) e "Comecei **a** estudar" (verbo).'],
    ['Em alguns casos você escolhe (possessivo, nome de mulher, "até"). Para cidades e estados: veja como você **volta** de lá.',
      '"Vou **a** Lajinha, volto **de** Lajinha" → sem crase. "Vou **à** Bahia, volto **da** Bahia" → crase. Volto DA, crase HÁ!']],
    p: [['Na porta, duas letras **A** se abraçam e viram um **À com chapéu**.', 'A + A = À'],
      ['Na sala, um **homem de terno** tenta passar e a crase some: "ao consultório".', 'Troque por masculino: virou AO?'],
      ['Na cozinha, o **relógio das 8h** usa chapéu de crase: "às 8h".', 'Hora exata tem crase'],
      ['No quarto, um **verbo correndo** ("a estudar") derruba o chapéu da crase.', 'Antes de verbo, nunca'],
      ['No banheiro, você **volta da Bahia** cheio de areia e coloca a crase; quem volta de Lajinha não coloca.', 'Volto DA, crase HÁ']]
  };
  F.pont = {
    c: [['A vírgula **não pode separar** quem faz a ação (sujeito) da ação (verbo). Mas é obrigatória para chamar alguém, explicar algo no meio da frase ou intercalar.',
      '"Doutor**,** entre." (chamar). "Lajinha**,** cidade mineira**,** é tranquila" (explicação). Errado: "Os pacientes**,** chegaram".'],
    ['Quando um pedaço da frase muda de lugar, a vírgula ajuda. Antes de "mas, porém, logo" vai vírgula. A vírgula também substitui um verbo que sumiu.',
      '"Eu atendo crianças; ela**,** adultos" — a vírgula está no lugar de "atende".'],
    ['Com vírgula = explicação sobre **todos**. Sem vírgula = só **alguns** (restringe).',
      '"Os dentes**,** que doem**,** serão tratados" = todos doem. "Os dentes que doem serão tratados" = só os que doem.']],
    p: [['Na porta, um **casal de mãos dadas** (sujeito e verbo) e uma vírgula tentando separá-los leva uma bronca.', 'Não separe sujeito e verbo'],
      ['Na sala, você grita "**Doutor, entre!**" e uma vírgula gigante segura a porta.', 'Vocativo tem vírgula'],
      ['Na cozinha, uma **mala** cheia de "mas, porém, contudo" tem uma vírgula de alça.', 'Vírgula antes das adversativas'],
      ['No quarto, uma vírgula **veste o casaco do verbo** que saiu de casa.', 'Vírgula marca elipse'],
      ['No banheiro, um **dente com cerca** (sem vírgulas) separa só os dentes doentes.', 'Restritiva = sem vírgula']]
  };
  F.reg = {
    c: [['Alguns verbos mudam de sentido quando ganham "a". **Assistir a** = ver. **Assistir** (sem "a") = ajudar. Mesmo com aspirar e visar.',
      '"Assisti **ao** jogo" (vi). "O dentista assiste **o** paciente" (ajuda). "Aspiro **ao** cargo" (quero) × "aspirei **o** pó" (cheirei).'],
    ['**Preferir** é "uma coisa A outra" — nunca "mais" nem "do que". **Obedecer** pede "a". **Ir/chegar** pedem "a", não "em".',
      '"Prefiro café **a** chá". "Cheguei **ao** posto" (no dia a dia falamos "no", mas na prova é "ao").'],
    ['**Esquecer/lembrar**: sem "me" não tem "de"; com "me", tem "de". **Pagar/perdoar**: a coisa vai direto, a pessoa leva "a".',
      '"Esqueci **o** nome" ou "Esqueci-**me do** nome". "Paguei a conta **ao** dentista".']],
    p: [['Na porta, você **assiste ao jogo** na TV pendurada, enquanto um enfermeiro **assiste o paciente**.', 'Assistir A = ver'],
      ['Na sala, um aspirador **suga o pó** e ao mesmo tempo sonha com um **cargo de diretor**.', 'Aspirar A = desejar'],
      ['Na cozinha, café e chá brigam: o café grita "**prefiro EU A você**", nunca "mais do que".', 'Preferir A, sem "mais"'],
      ['No quarto, um **guarda de trânsito** exige: "obedeça **às** normas!".', 'Obedecer A'],
      ['No banheiro, você paga **AO** dentista com uma escova de ouro, e ele perdoa a dívida **ao** paciente.', 'Pagar/perdoar: pessoa leva A']]
  };
  F.conect = {
    c: [['Conectivos são "pontes" entre ideias. Cada ponte tem um sentido: **mas** = oposição; **logo** = conclusão; **porque** = explicação.',
      '"Estudei, **mas** não passei" (oposição). "Estudei, **logo** passei" (conclusão). "Passei, **porque** estudei" (explicação).'],
    ['**Embora** = "apesar disso, acontece mesmo assim". **Já que** = causa. **Se/caso** = condição.',
      '"**Embora** chova, vou à praia" (a chuva não impede). "**Já que** choveu, fiquei em casa" (causa). "**Se** chover, fico" (condição).'],
    ['Outras pontes: **para que** (finalidade), **conforme** (de acordo com), **à medida que** (vai aumentando junto), **quando** (tempo).',
      '"**À medida que** estudo, aprendo mais" — os dois crescem juntos.']],
    p: [['Na porta, uma **ponte quebrada** com placa "MAS/PORÉM" separa você da rua.', 'Mas, porém = oposição'],
      ['Na sala, um juiz bate o martelo: "**LOGO**, portanto, condenado!".', 'Logo, portanto = conclusão'],
      ['Na cozinha, chove dentro de casa e você frita ovo mesmo assim: "**EMBORA** chova...".', 'Embora = concessão'],
      ['No quarto, uma **escada que cresce** a cada degrau que você sobe.', 'À medida que = proporção'],
      ['No banheiro, um **guarda-chuva com "SE"** escrito só abre caso chova.', 'Se, caso = condição']]
  };
  F.acent = {
    c: [['Tudo depende da **sílaba mais forte** (tônica). Se a forte é a antepenúltima, sempre tem acento. Se é a última ou a penúltima, depende da letra final.',
      'Fale "**MÉ**-di-co": a forte é a 3ª de trás pra frente → sempre acento. "so-**FÁ**" termina em A → acento. "ca-**JU**" termina em U → sem acento.'],
    ['O acordo de 2009 tirou acentos de "ideia", "heroico", "voo", "leem" e acabou com o trema.',
      'Antes: idéia, vôo, lingüiça. Hoje: **ideia, voo, linguiça**. Mas "herói" e "papéis" (oxítonas) continuam com acento.'],
    ['Alguns acentos existem só para diferenciar palavras iguais. E os 4 porquês: cada um tem seu lugar na frase.',
      '"Vou **pôr** o casaco **por** causa do frio". "**Por que** você faltou?" "Faltei **porque** choveu." "Faltou **por quê**?"']],
    p: [['Na porta, um **médico gigante** (proparoxítona) tem acento na cabeça como chapéu — sempre.', 'Proparoxítona: sempre acento'],
      ['Na sala, um **sofá** chama "você", "avô" e "também" para sentar: todos de chapéu.', 'Oxítonas em A, E, O, EM'],
      ['Na cozinha, uma **ideia** de lâmpada perdeu o chapéu em 2009 e agora flutua careca.', 'Ideia, heroico: sem acento'],
      ['No quarto, um **avião (voo)** e alguém que **leem** perderam o chapéu.', 'OO e EE: sem acento'],
      ['No banheiro, alguém vai **pôr** a toalha **por** cima — só o verbo ganha chapéu.', 'Pôr (verbo) × por']]
  };
  F.coloc = {
    c: [['O pronome (me, te, se, o) vai **antes** do verbo quando tem uma palavra "ímã" puxando: não, nunca, que, quem, alguém.',
      '"**Não me** ligue". "Quem **te** contou?". O "não" e o "quem" são ímãs que puxam o pronome para a frente.'],
    ['Sem ímã, no começo da frase, o pronome vai **depois** do verbo. No futuro, vai **no meio**.',
      '"Entregaram-**me** o laudo". "Far-**se**-á a reunião" (soa estranho, mas é o certo no futuro sem ímã).'],
    ['Na norma culta, **não se começa frase** com "me, te, se". E o particípio (cansado, feito) não aceita pronome depois.',
      'No WhatsApp: "Me ajuda!". Na prova: "**Ajuda-me**!". Certo: "tinha-**se** cansado"; errado: "tinha cansado-se".']],
    p: [['Na porta, um **ímã gigante escrito NÃO** puxa o pronome "me" para a frente do verbo.', 'Palavra atrativa → próclise'],
      ['Na sala, alguém entra **de costas** e fala "Entregaram-me": o pronome vem depois.', 'Início de frase → ênclise'],
      ['Na cozinha, um **sanduíche "Far-se-á"**: o pronome é o recheio no meio do verbo.', 'Futuro → mesóclise'],
      ['No quarto, um professor **rasga o bilhete "Me ajuda"** e escreve "Ajuda-me".', 'Não começar com pronome'],
      ['No banheiro, um **particípio cansado** deitado na banheira não deixa ninguém subir nas costas dele.', 'Particípio não aceita ênclise']]
  };

  /* ---------------- SUS ---------------- */
  F.cf88 = {
    c: [['A Constituição diz: saúde é **direito de todos** e **obrigação do governo**, para todas as pessoas, do mesmo jeito.',
      'Um turista estrangeiro que passa mal em Lajinha pode ser atendido no SUS: acesso **universal**.'],
    ['O SUS se organiza em rede, por regiões e níveis, com 3 regras: **D**escentralizar, atender **I**ntegralmente e ter **P**articipação do povo (DIP).',
      'O posto de saúde resolve o simples; o hospital regional, o complexo. E o Conselho de Saúde tem gente da comunidade.'],
    ['O privado pode ajudar o SUS, mas como **complemento**, de preferência os filantrópicos (sem lucro). Vender órgão ou sangue é proibido.',
      'A Santa Casa (filantrópica) atende pelo SUS com preferência. Um hospital com fins lucrativos não pode receber **auxílio** de dinheiro público.'],
    ['O art. 200 é a lista de "tarefas" do SUS: vigiar, formar profissionais, cuidar de saneamento, água, alimentos, tóxicos e meio ambiente.',
      'Quando a vigilância sanitária fiscaliza a padaria ou mede o flúor da água da cidade, é o SUS cumprindo o art. 200.']],
    p: [['Na porta, uma **multidão de todas as cores** entra de graça: "saúde é direito de TODOS".', 'Art. 196: direito de todos, dever do Estado'],
      ['Na sala, um **DIP** (molho) com 3 sabores: Descentralização, Integralidade, Participação.', 'Art. 198: diretrizes DIP'],
      ['Na cozinha, uma **freira (filantrópica)** cozinha ajudando, e um empresário com cifrão é expulso.', 'Art. 199: privado complementar'],
      ['No quarto, alguém tenta **vender um rim** debaixo da cama e é preso.', 'Proibido comércio de órgãos'],
      ['No banheiro, um fiscal mede o **flúor da água** da torneira com lupa.', 'Art. 200: competências do SUS']]
  };
  F.l8080 = {
    c: [['A Lei 8.080 é o "manual de funcionamento" do SUS. Saúde não depende só de hospital: depende de comida, casa, esgoto, emprego, lazer...',
      'Uma família sem esgoto adoece mais, mesmo com posto perto. Por isso saneamento é **determinante** de saúde.'],
    ['Princípios: atender **todos**, por **inteiro** (prevenção + tratamento), **sem privilégio**, informar o paciente e decidir com base em dados.',
      'O SUS faz vacina, consulta, cirurgia e reabilitação da mesma pessoa = **integralidade**. Atender primeiro quem mais precisa = **equidade**.'],
    ['Vigilância **sanitária** cuida de produtos e serviços. Vigilância **epidemiológica** acompanha as doenças. Desde 2023, a saúde bucal está na lei.',
      'Interditar um restaurante sujo = sanitária. Investigar um surto de dengue = epidemiológica.']],
    p: [['Na porta, um **manual gigante 8.080** serve de capacho.', 'Lei Orgânica da Saúde'],
      ['Na sala, uma **casa, um prato de comida e um cano de esgoto** dançam juntos: são os determinantes.', 'Determinantes sociais da saúde'],
      ['Na cozinha, três chefs: **U**niversal, **I**ntegral, **E**quitativo (UIE) servem todos.', 'Princípios doutrinários'],
      ['No quarto, um fiscal **lacra uma farmácia** e outro persegue um mosquito.', 'Vigilância sanitária × epidemiológica'],
      ['No banheiro, um **dente sorridente** segura a Lei 14.572 de 2023.', 'Saúde bucal no SUS']]
  };
  F.l8142 = {
    c: [['A Lei 8.142 dá voz ao povo e cuida do dinheiro. São dois espaços: a **Conferência** (a cada 4 anos, propõe) e o **Conselho** (permanente, decide e fiscaliza).',
      'A Conferência é como a **assembleia** do condomínio de 4 em 4 anos. O Conselho é o **síndico** que trabalha o ano todo.'],
    ['No Conselho, metade das cadeiras é de **usuários**. A outra metade divide: 25% trabalhadores, 25% gestores e prestadores.',
      'Num conselho de 20 pessoas: 10 usuários, 5 trabalhadores da saúde e 5 gestores/prestadores.'],
    ['Para receber dinheiro, o município precisa ter a "papelada" organizada: Fundo, Conselho, Plano, Relatório, contrapartida e plano de carreira.',
      'Macete: "**FU-CO-PLA-RE-CO-CA**" — sem isso, o dinheiro do SUS não chega à prefeitura.']],
    p: [['Na porta, uma **festa de 4 em 4 anos** (Conferência) com bolo escrito "diretrizes".', 'Conferência: a cada 4 anos'],
      ['Na sala, um **Conselho** sentado no sofá o ano inteiro, de lupa no dinheiro.', 'Conselho: permanente e deliberativo'],
      ['Na cozinha, uma pizza cortada ao meio: **metade usuários**, a outra metade em duas fatias.', '50% usuários, 25%, 25%'],
      ['No quarto, um **cofre (Fundo)** só abre com 6 chaves: Fundo, Conselho, Plano, Relatório, Contrapartida, Carreira.', 'Requisitos para receber recursos'],
      ['No banheiro, um papel higiênico com **"8.142 = povo + dinheiro"** impresso.', 'Participação e recursos']]
  };
  F.d7508 = {
    c: [['O Decreto 7.508 detalha a Lei 8.080. A **Região de Saúde** precisa oferecer um "pacote mínimo" de serviços.',
      'Lajinha e cidades vizinhas formam uma região: juntas precisam ter atenção básica, urgência, saúde mental, especialistas, hospital e vigilância.'],
    ['**Portas de Entrada** são por onde o paciente entra no SUS: posto, urgência, CAPS e serviços especiais.',
      'Dor de dente à noite → urgência. Consulta de rotina → posto (atenção primária). Crise psicológica → CAPS.'],
    ['Gestores conversam em **comissões**: CIT (federal), CIB (estado) e CIR (região). O **COAP** é o "contrato" entre eles.',
      'Como reunião de vizinhos: a CIR é a reunião da rua; a CIB, do bairro; a CIT, da cidade toda.'],
    ['**RENASES** lista os serviços; **RENAME** lista os remédios; o **Mapa da Saúde** mostra onde tudo está.',
      'O remédio que o posto entrega de graça está na **RENAME** (o "M" de medicamento).']],
    p: [['Na porta, um **mapa da região** com 6 prédios: posto, urgência, CAPS, especialista, hospital, vigilância.', 'Região de Saúde: mínimo de serviços'],
      ['Na sala, **4 portas** coloridas: posto, urgência, CAPS e acesso aberto.', 'Portas de Entrada'],
      ['Na cozinha, três panelas: **CIT, CIB e CIR**, do tamanho maior ao menor.', 'Comissões Intergestores'],
      ['No quarto, um **contrato COAP** assinado por prefeitos de pijama.', 'COAP = contrato entre entes'],
      ['No banheiro, um armário de **remédios RENAME** e uma lista de serviços RENASES no espelho.', 'RENAME = medicamentos']]
  };
  F.pnab = {
    c: [['A **Atenção Básica** é a "porta preferencial" do SUS: o posto perto de casa que conhece a família e organiza o cuidado.',
      'O paciente diabético é acompanhado no posto há anos (**longitudinalidade**), e o posto encaminha ao especialista quando precisa (**coordenação**).'],
    ['A equipe de Saúde da Família tem médico, enfermeiro, técnico e agentes comunitários. Cada equipe cuida de 2.000 a 3.500 pessoas.',
      'O ACS visita até **750 pessoas**. A equipe de saúde bucal modalidade I = dentista + ASB ou TSB.'],
    ['Os 4 atributos de Starfield: ser o **primeiro contato**, acompanhar **ao longo do tempo**, cuidar de **tudo** e **coordenar**.',
      'Como o "médico da família" antigo: você vai a ele primeiro, ele te conhece há anos e te manda ao especialista certo.']],
    p: [['Na porta, um **posto de saúde** em forma de porta escrito "PREFERENCIAL".', 'Atenção Básica = porta preferencial'],
      ['Na sala, uma família inteira com uma **fita métrica de 2.000 a 3.500**.', 'Equipe: 2.000 a 3.500 pessoas'],
      ['Na cozinha, um ACS com **750 pratos** empilhados.', 'ACS: até 750 pessoas'],
      ['No quarto, a **Starfield (estrela)** com 4 pontas: primeiro contato, longitudinalidade, integralidade, coordenação.', 'Atributos de Starfield'],
      ['No banheiro, um **dentista e uma ASB** escovando juntos (modalidade I).', 'eSB modalidade I']]
  };
  F.epi = {
    c: [['**Prevalência** = quantos doentes existem agora (uma foto). **Incidência** = quantos casos novos apareceram num período (um filme).',
      'Foto da sala de espera hoje: 10 com cárie = prevalência. Quantos ganharam cárie nova no ano = incidência.'],
    ['**Endemia** = normal da região. **Epidemia** = acima do normal. **Pandemia** = no mundo. **Surto** = epidemia pequena, num lugar.',
      'Dengue todo verão em MG = endemia. Explodiu acima do esperado = epidemia. Covid = pandemia. Diarreia numa escola = surto.'],
    ['Prevenção **primária** evita a doença; **secundária** pega cedo; **terciária** reabilita; **quaternária** evita exagero.',
      'Flúor e selante = primária. Restaurar a cárie = secundária. Fazer prótese = terciária. Não pedir raio X à toa = quaternária.'],
    ['**Sensibilidade** = o teste acha os doentes. **Especificidade** = o teste acerta os sadios.',
      'Alarme de carro muito sensível dispara com qualquer gato (pega tudo, mas dá falso alarme). Muito específico só toca com ladrão.']],
    p: [['Na porta, uma **câmera fotográfica** (prevalência) e uma **filmadora** (incidência).', 'Prevalência = foto; incidência = filme'],
      ['Na sala, mosquitos: poucos no sofá (endemia), uma nuvem (epidemia) e um **globo coberto** (pandemia).', 'Endemia, epidemia, pandemia'],
      ['Na cozinha, três degraus: **flúor** (1º), **restauração** (2º), **prótese** (3º).', 'Prevenção primária, secundária, terciária'],
      ['No quarto, um **alarme sensível** que toca com qualquer coisa.', 'Sensibilidade: acha os doentes'],
      ['No banheiro, uma **carta de notificação** pendurada no espelho.', 'Notificação compulsória']]
  };

  /* ---------------- ODONTOLOGIA ---------------- */
  F.anest = {
    c: [['Todo tubete tem **1,8 mL**. A porcentagem vezes 18 dá os miligramas do tubete. A conta de quantos tubetes: peso × dose por kg, respeitando o teto.',
      'Lidocaína 2% → 2 × 18 = **36 mg** por tubete. Paciente de 70 kg: 70 × 4,4 = 308, mas o teto é 300 → 300 ÷ 36 ≈ **8 tubetes**.'],
    ['Cada anestésico tem uma dose por kg e um teto. Lido e Mepi são gêmeas (4,4 e 300). Articaína é a "forte" (7 e 500). Bupi é a "brava de dose baixa".',
      'Pense num carro: a dose por kg é a velocidade, o máximo absoluto é o **limite da estrada** — nunca passe dele, mesmo se a conta der mais.'],
    ['O vasoconstritor "fecha a torneira" dos vasos: o anestésico dura mais e sangra menos. Cardiopata tem limite de adrenalina; gestante vai de lidocaína com epinefrina.',
      'Paciente cardíaco: no máximo **2 tubetes** de 1:100.000. Gestante: lidocaína 2% + epi — evite prilocaína com felipressina.'],
    ['O bloqueio do alveolar inferior anestesia os dentes de baixo até o meio, o lábio e (com o lingual) a língua. Para a gengiva vestibular dos molares, falta o **bucal**.',
      'Se o paciente diz "o dente está dormente, mas a gengiva de fora do molar dói", você esqueceu o **nervo bucal**.']],
    p: [['Na porta, um **tubete gigante de 1,8 L** trava a entrada e tem "% × 18" pichado.', 'Tubete 1,8 mL; % × 18 = mg'],
      ['Na sala, **gêmeas Lido e Mepi** de camisa 4,4 e boné 300 assistem TV.', 'Lido/Mepi: 4,4 mg/kg, máx. 300'],
      ['Na cozinha, a **Articaína musculosa** levanta um peso de 500 kg com 7 dedos.', 'Articaína: 7 mg/kg, máx. 500'],
      ['No quarto, um **coração de pijama** só aceita 2 tubetes; uma grávida dorme abraçada à lidocaína.', 'Cardiopata 0,04 mg; gestante: lido + epi'],
      ['No banheiro, uma **boca bocejando** com o nervo bucal pendurado no chuveiro.', 'Molar vestibular precisa do bucal']]
  };
  F.carie = {
    c: [['Cárie não é "bichinho que come o dente": é uma doença causada por **placa + açúcar** ao longo do tempo.',
      'Quem toma refrigerante aos golinhos o dia inteiro tem mais cárie do que quem toma um copo no almoço: o que pesa é a **frequência** do açúcar.'],
    ['Depois do açúcar, a boca fica ácida. Abaixo de **pH 5,5** o esmalte perde mineral. A saliva leva **30 a 60 min** para voltar ao normal.',
      'Por isso "beliscar" doces o dia todo é pior: a boca não tem tempo de se recuperar entre um ataque e outro.'],
    ['O flúor age principalmente **na boca** (tópico), ajudando o dente a recuperar mineral. Pasta com 1.000 a 1.500 ppm para todas as idades.',
      'Criança até 3 anos: pasta do tamanho de um **grão de arroz**. De 3 a 6 anos: um **grão de ervilha**.'],
    ['Flúor demais **enquanto o dente se forma** causa fluorose (manchas). O ICDAS gradua a cárie de 0 (sadio) a 6 (cavidade grande).',
      'Criança que come pasta de dente com gosto de fruta pode ter manchinhas brancas nos dentes permanentes = **fluorose**.']],
    p: [['Na porta, um **triângulo de Keyes** feito de dente, bactéria e pirulito; um relógio pendurado (Newbrun).', 'Cárie = biofilme + açúcar + tempo'],
      ['Na sala, um **termômetro de pH** cai até 5,5 e o esmalte começa a derreter como sorvete.', 'pH crítico 5,5'],
      ['Na cozinha, uma pasta de dente com **grão de arroz** e **grão de ervilha** no prato.', 'Arroz < 3 anos; ervilha 3–6'],
      ['No quarto, uma criança com **dentes manchados** de bolinhas brancas por excesso de flúor.', 'Fluorose'],
      ['No banheiro, uma **escada de 0 a 6** (ICDAS) descendo até um buraco no dente.', 'ICDAS 0 a 6']]
  };
  F.dent = {
    c: [['Black separou as cavidades pelo **lugar** do dente: I = sulcos, II = proximal posterior, III = proximal anterior, IV = com ângulo, V = colo.',
      'Cárie no sulco do molar = Classe **I**. Entre dois pré-molares = Classe **II**. Quebrou a quina do incisivo = Classe **IV**.'],
    ['**Ionômero** gruda quimicamente e solta flúor. **Resina** gruda por "velcro" microscópico e encolhe ao endurecer, por isso vai em camadas de até 2 mm.',
      'Criança com muita cárie ou paciente difícil: ionômero (ART). Restauração estética de dente da frente: resina.'],
    ['O ácido abre "poros" no dente para a resina entrar. Esmalte 30 s, dentina 15 s. Se a cavidade é muito funda, protege a polpa com hidróxido de cálcio ou MTA.',
      'Como lixar a parede antes de pintar: o ácido prepara a superfície para a tinta (resina) grudar.']],
    p: [['Na porta, **5 dentes numerados** de I a V, cada um com buraco num lugar diferente.', 'Classes de Black'],
      ['Na sala, um **ionômero soltando fogos de flúor** abraçado ao dente.', 'CIV: adesão química + flúor'],
      ['Na cozinha, uma **resina encolhendo** na panela; você coloca de 2 em 2 mm.', 'Resina: contração; incrementos de 2 mm'],
      ['No quarto, um **cronômetro** marca 30 s no esmalte e 15 s na dentina.', 'Ácido fosfórico 37%'],
      ['No banheiro, a polpa dorme debaixo de um **cobertor de hidróxido de cálcio**.', 'Proteção pulpar']]
  };
  F.perio = {
    c: [['Hoje a periodontite tem **Estágio** (quão grave está) e **Grau** (quão rápido piora). Estágio pela perda de inserção; grau por fumo e diabetes.',
      'Fumante de 1 maço/dia (20 cigarros) → **Grau C** (rápido). Diabético com HbA1c 8% → **Grau C**.'],
    ['Gengiva saudável sangra em menos de 10% dos pontos. Mais que isso, sem perda de osso = gengivite. NIC = bolsa + recessão.',
      'Bolsa de 4 mm + gengiva retraída 2 mm = **NIC 6 mm**.'],
    ['O CPI usa a sonda da OMS com bolinha: 0 sadio, 1 sangra, 2 cálculo, 3 bolsa rasa, 4 bolsa funda. Cada Gracey tem uma área.',
      'Gracey **11-12** = mesial dos posteriores; **13-14** = distal. Macete: "11 e 12 Meses (mesial), 13 e 14 Depois (distal)".'],
    ['As doenças necrosantes doem, matam as papilas e dão mau hálito. Aparecem com estresse, fumo e imunidade baixa.',
      'Estudante em semana de provas, fumando e dormindo pouco, com gengiva dolorida e papilas "comidas" = necrosante.']],
    p: [['Na porta, uma **escada de 4 degraus** (estágios) e um velocímetro A-B-C (graus).', 'Estágio = gravidade; Grau = velocidade'],
      ['Na sala, um **cigarro e um bolo de açúcar** empurram o velocímetro para C.', 'Fumo ≥ 10/dia ou HbA1c ≥ 7 → C'],
      ['Na cozinha, uma gengiva **sangrando em 10%** dos pratos.', 'Gengivite ≥ 10% sangramento'],
      ['No quarto, uma **sonda OMS com bolinha** conta de 0 a 4 na cabeceira.', 'CPI 0 a 4'],
      ['No banheiro, curetas Gracey **11-12 na frente (mesial)** e **13-14 atrás (distal)** do espelho.', 'Gracey 11-12 mesial; 13-14 distal']]
  };
  F.endo = {
    c: [['Pulpite **reversível** dói só com estímulo e passa logo: dá para salvar a polpa. **Irreversível** dói sozinha, demora e piora deitado: tem que tirar a polpa.',
      'Paciente: "Dói quando tomo gelado, mas passa em segundos" → reversível. "Acordo de madrugada com dor latejante" → irreversível.'],
    ['Quando a infecção chega ao osso: dor ao bater no dente, abscesso inchado (agudo) ou fístula com pouca dor (crônico). Antibiótico só se houver sinais no corpo todo.',
      'A fístula é como uma **válvula de panela de pressão**: o pus sai por ela, então quase não dói.'],
    ['Hipoclorito **dissolve** tecido e mata bactéria. EDTA tira a "lama" mineral (smear layer). Clorexidina dura muito, mas não dissolve.',
      'O hipoclorito é a **água sanitária** da endodontia — a mesma substância do alvejante de casa, em outra concentração.'],
    ['O canal é trabalhado até **1 mm antes** do ápice. Entre sessões, hidróxido de cálcio. Se o hipoclorito vazar: dor súbita e inchaço → compressa fria.',
      'Medir o canal é como medir a profundidade de um poço: o localizador apical ajuda a não "furar o fundo".']],
    p: [['Na porta, um **picolé** dá uma pontada rápida e vai embora.', 'Reversível: dor provocada e curta'],
      ['Na sala, alguém **acorda gritando de madrugada** com dor latejante.', 'Irreversível: espontânea, ao deitar'],
      ['Na cozinha, uma **panela de pressão com válvula** soltando pus.', 'Abscesso crônico = fístula'],
      ['No quarto, uma **garrafa de água sanitária** lava os canais da cama.', 'Hipoclorito dissolve tecido'],
      ['No banheiro, uma régua para **1 mm antes** do fundo da banheira.', 'Odontometria: 1 mm aquém']]
  };
  F.cirur = {
    c: [['Cada fórceps tem um número e um lugar: 150 em cima, 151 embaixo, 18R/18L nos molares superiores, 16/17 nos inferiores, 69 para raízes.',
      'Macete: **150** = "1 olha pra cima"; **151** = "um a mais, embaixo". 18 **R**ight e **L**eft = lado do molar superior.'],
    ['Winter diz a **inclinação** do siso; Pell e Gregory, o **espaço** no ramo e a **profundidade**. O mesioangular é o mais comum; o distoangular, o mais difícil.',
      'Siso deitado para a frente, encostado no 2º molar = **mesioangular**.'],
    ['Alveolite: **dor forte 2 a 4 dias** depois da extração, alvéolo vazio e mau cheiro. Trata irrigando e colocando curativo.',
      'Fumante que tirou o siso de baixo e no 3º dia volta com dor e cheiro ruim = alveolite seca.'],
    ['Extração de molar superior pode abrir para o seio maxilar. Teste: soprar com nariz tapado (Valsalva). Retalho: base mais larga que a ponta.',
      'O retalho é como uma **fatia de pizza ao contrário**: base larga para levar sangue até a ponta.']],
    p: [['Na porta, um **fórceps 150 olhando para o teto** e o 151 olhando para o chão.', '150 superior; 151 inferior'],
      ['Na sala, **chifres de vaca (16/17)** arrancam molares inferiores do sofá.', 'Chifre de vaca: molares inferiores'],
      ['Na cozinha, um **siso deitado para a frente** dorme no forno (mesioangular).', 'Mesioangular = mais comum'],
      ['No quarto, um **alvéolo vazio fedorento** no 3º dia; você o lava com soro.', 'Alveolite: dor 2–4 dias'],
      ['No banheiro, você **sopra com o nariz tapado** e sai bolha pela boca: comunicação com o seio.', 'Valsalva: comunicação buco-sinusal']]
  };
  F.farm = {
    c: [['Paciente com alto risco de endocardite toma **amoxicilina 2 g** uma hora antes. Alérgico: azitromicina ou claritromicina 500 mg.',
      'Quem tem **válvula cardíaca artificial** vai extrair um dente: 4 cápsulas de amoxicilina 500 mg, 30 a 60 min antes.'],
    ['Antibiótico de rotina: amoxicilina 500 mg de 8/8 h. Dipirona e paracetamol para dor. Anti-inflamatório (ibuprofeno) tem restrições.',
      'Paciente asmático que piora com AAS: **evite ibuprofeno**, prefira paracetamol ou dipirona.'],
    ['Na gestante: **paracetamol** para dor, penicilinas são seguras. Evite tetraciclina (mancha dente do bebê) e anti-inflamatório no fim da gravidez.',
      'Grávida com dor de dente: paracetamol + amoxicilina se houver infecção.'],
    ['Emergências: desmaio (mais comum) = deitar e elevar as pernas. Anafilaxia = adrenalina na coxa. RCP: 100 a 120 compressões por minuto, 30:2.',
      'Ritmo da RCP: o da música "**Stayin\' Alive**" (cerca de 100 batidas por minuto).']],
    p: [['Na porta, um **coração com válvula de metal** toma 2 g de amoxicilina na entrada.', 'Profilaxia: amoxicilina 2 g'],
      ['Na sala, um **relógio de 8 em 8 horas** dá comprimidos de amoxicilina 500.', 'Amoxicilina 500 mg 8/8 h'],
      ['Na cozinha, uma **grávida** come pão com paracetamol e joga a tetraciclina no lixo.', 'Gestante: paracetamol; sem tetraciclina'],
      ['No quarto, alguém **desmaia na cama** e você levanta as pernas dele.', 'Síncope: pernas elevadas'],
      ['No banheiro, uma **caneta de adrenalina** espetada na coxa e o rádio tocando "Stayin\' Alive".', 'Anafilaxia: adrenalina IM; RCP 100–120']]
  };
  F.estomato = {
    c: [['**Leucoplasia** = placa branca que não sai ao raspar (a mais comum). **Eritroplasia** = placa vermelha (a mais perigosa).',
      'Fumante com mancha branca que não sai com gaze na língua → leucoplasia: biópsia!'],
    ['O câncer de boca mais comum é o **CEC**. Aparece na borda da língua e no assoalho. No lábio, no de baixo (sol).',
      'Lavrador que trabalha no sol sem chapéu, com ferida no lábio inferior que não cicatriza → suspeita de CEC.'],
    ['Branca que **sai ao raspar** = candidíase. Estrias brancas nas bochechas = líquen plano. Afta = mucosa solta. Herpes = mucosa presa ao osso.',
      'Paciente usando prótese total o dia e a noite com placas brancas que saem na gaze = candidíase.'],
    ['Cisto mais comum: **radicular** (dente morto). Dentígero envolve a coroa do dente incluso. Ameloblastoma parece "bolhas de sabão" no raio X.',
      'Siso incluso com uma "bolsa" ao redor da coroa no raio X = cisto **dentígero**.'],
    ['Mucocele: bolinha no lábio de baixo por mordida. Rânula: no assoalho. Biópsia pequena tira tudo (excisional); grande tira um pedaço (incisional).',
      'Criança que morde o lábio e aparece uma bolinha azulada = **mucocele**.']],
    p: [['Na porta, um **lençol branco grudado** que não sai e um tapete vermelho perigoso.', 'Leucoplasia × eritroplasia'],
      ['Na sala, um **lavrador ao sol** com ferida no lábio de baixo.', 'CEC: língua, assoalho, lábio inferior'],
      ['Na cozinha, **leite coalhado** que sai ao raspar a panela.', 'Candidíase: sai ao raspar'],
      ['No quarto, um **siso dentro de um balão** (dentígero) e bolhas de sabão na parede.', 'Dentígero; ameloblastoma multilocular'],
      ['No banheiro, uma **bolinha azul no lábio** de quem se mordeu.', 'Mucocele: lábio inferior']]
  };
  F.bio = {
    c: [['Spaulding classifica pelo **risco**: o que corta ou entra no tecido é crítico (esteriliza); o que toca mucosa é semicrítico; o que toca pele é não crítico.',
      'Fórceps e broca cirúrgica = **críticos**. Espelho = semicrítico. Cadeira e refletor = não críticos (só desinfecta).'],
    ['A autoclave é o método certo: 121 °C ou 134 °C. A fita zebrada só mostra que passou; o teste **biológico** prova que esterilizou.',
      'A fita mudar de cor é como o "pago" no boleto: mostra que passou, não que funcionou. Quem prova é o indicador biológico, semanal.'],
    ['Lixo tem letra: **A** biológico, **B** químico, **C** radioativo, **D** comum, **E** perfurocortante.',
      'Agulha e lima vão na caixa amarela rígida (**E**), trocada quando chegar a 3/4.'],
    ['Furou o dedo: lave com água e sabão, **sem espremer**, notifique e teste. Remédio anti-HIV: ideal em até 2 h, máximo 72 h.',
      'Vacina de hepatite B: 3 doses (0, 1 e 6 meses) e exame anti-HBs para confirmar proteção.'],
    ['Todo paciente é tratado como se pudesse transmitir algo. Luva: **última** a pôr, **primeira** a tirar.',
      'Peça de mão (motor) vai para a autoclave entre um paciente e outro — não basta passar álcool.']],
    p: [['Na porta, um **fórceps vermelho (crítico)** só passa pela autoclave.', 'Crítico → esterilização'],
      ['Na sala, uma **autoclave cozinhando a 121°** com uma zebra (fita) dentro.', 'Autoclave 121 °C / 134 °C'],
      ['Na cozinha, latas de lixo **A-B-C-D-E**; a E é uma caixa amarela cheia de agulhas.', 'E = perfurocortante'],
      ['No quarto, você **lava o dedo furado** sem espremer e corre para notificar em até 2 h.', 'PEP ideal até 2 h, máx. 72 h'],
      ['No banheiro, luvas **saem primeiro** e entram por último no ritual do espelho.', 'Luva: por último, tira primeiro']]
  };
  F.coletiva = {
    c: [['O **Brasil Sorridente** é a política de saúde bucal (2004), virou lei em 2023. O CEO é o centro de especialidades: tipo I, II ou III pelo número de cadeiras.',
      'Paciente precisa de canal ou cirurgia de siso: o posto encaminha para o **CEO** da região.'],
    ['O **CPO-D** conta dentes Cariados, Perdidos e Obturados. A idade padrão é **12 anos**. No Brasil (2010) deu 2,07.',
      'Criança de 12 anos com 1 dente cariado, 1 restaurado e nenhum perdido: CPO-D = **2**.'],
    ['Cada índice mede uma coisa: IHO-S (placa e cálculo), O\'Leary (placa), CPI (gengiva), Dean (fluorose). A água deve ter flúor por lei.',
      '**Heterocontrole** é como um fiscal de fora conferindo a balança do açougue: outro órgão mede o flúor da água.']],
    p: [['Na porta, um **sorriso gigante do Brasil Sorridente** com a placa "Lei 14.572".', 'Política Nacional de Saúde Bucal'],
      ['Na sala, **3 CEOs**: um com 3 cadeiras, outro com 4 a 6, outro com 7 ou mais.', 'CEO I, II, III'],
      ['Na cozinha, um **bolo de 12 velas** com 3 sabores: Cariado, Perdido, Obturado.', 'CPO-D aos 12 anos'],
      ['No quarto, um placar escrito **2,07** pendurado acima da cama.', 'SB Brasil 2010: 2,07'],
      ['No banheiro, um **fiscal de outro órgão** mede o flúor da torneira.', 'Heterocontrole']]
  };
  F.etica = {
    c: [['A Lei 5.081 diz o que o dentista pode: receitar remédios da área, anestesiar, **dar atestado** (inclusive para faltar ao trabalho).',
      'Paciente pede atestado após extração: o dentista **pode** dar, para justificar a falta.'],
    ['O Código de Ética é a Resolução CFO-118/2012. Na propaganda: nome e número do CRO são obrigatórios; preços e promoções são proibidos.',
      'Panfleto "Clareamento por R$ 99, parcele em 10x" = **infração ética**.'],
    ['O sigilo só é quebrado com **justa causa ou dever legal**. O prontuário é do paciente, mas fica guardado com o profissional.',
      'Criança com sinais de maus-tratos: o dentista **deve** comunicar — isso não é quebra indevida de sigilo.'],
    ['TSB faz procedimentos simples com supervisão (tirar tártaro de cima, selante, flúor). ASB auxilia. O paciente precisa **entender e autorizar** o tratamento.',
      'TSB pode passar flúor nas crianças da escola com o dentista supervisionando. ASB instrumenta, mas não atende sozinha.']],
    p: [['Na porta, um **dentista carimbando atestado** com a lei 5.081.', 'CD pode atestar'],
      ['Na sala, um **outdoor de "R$ 99"** pegando fogo.', 'Proibido anunciar preços'],
      ['Na cozinha, um **cadeado no prontuário**, que só abre com "dever legal".', 'Sigilo: justa causa ou dever legal'],
      ['No quarto, um **prontuário de 20 anos** virando pó.', 'Papel: eliminar após 20 anos'],
      ['No banheiro, a **TSB passando flúor** e a ASB segurando o sugador.', 'TSB e ASB (Lei 11.889)']]
  };
  F.pedi = {
    c: [['O bebê tem **20 dentes** de leite. O primeiro a nascer é o incisivo central de baixo, por volta dos 6 meses. Completa aos 2,5–3 anos.',
      'Mãe: "nasceu o primeiro dentinho, embaixo na frente!" → incisivo central inferior.'],
    ['O primeiro permanente é o **1º molar aos 6 anos**, que nasce atrás de tudo sem trocar nenhum dente de leite.',
      'Muitos pais acham que é dente de leite e não cuidam — por isso o "**molar dos 6 anos**" cariado é tão comum.'],
    ['Dente permanente que caiu inteiro: **recoloque na hora**. Se não der, leve no **leite**, soro ou saliva. Dente de leite não se recoloca.',
      'Criança caiu de bicicleta e o dente da frente (permanente) saiu: lave rápido, coloque de volta ou ponha num copo de leite e corra ao dentista.'],
    ['Cárie precoce = qualquer cárie em criança com menos de 6 anos. Manejo: **dizer-mostrar-fazer**. Primeira consulta: até 1 ano.',
      'Antes de usar o "motorzinho", o dentista explica, mostra no dedo da criança e só depois faz.']],
    p: [['Na porta, um **bebê de 6 meses** com um dentinho embaixo na frente.', '1º decíduo: incisivo central inferior'],
      ['Na sala, **20 dentinhos de leite** sentados no sofá.', '20 decíduos'],
      ['Na cozinha, um **bolo de 6 anos** com um molar no topo.', '1º molar permanente aos 6 anos'],
      ['No quarto, um **dente nadando num copo de leite** ao lado da cama.', 'Avulsão: transportar no leite'],
      ['No banheiro, o dentista **diz, mostra e faz** com a escova no espelho.', 'Dizer-mostrar-fazer']]
  };
  F.radio = {
    c: [['No **paralelismo**, o filme fica paralelo ao dente com posicionador: imagem mais fiel. Na **bissetriz**, deforma mais.',
      'Como fotografar alguém de frente (paralelismo) × de lado em ângulo (bissetriz): de lado a imagem estica.'],
    ['Regra **SLOB**: mexa o tubo. O que vai junto está para lingual; o que vai contra está para vestibular.',
      'Num carro andando, o poste longe "acompanha" você e o perto "vai para trás" — o mesmo princípio.'],
    ['Escuro no raio X = **radiolúcido** (cárie, cisto). Claro = **radiopaco** (metal, esmalte). Proteção com avental, colar de tireoide e a menor dose possível.',
      'A restauração de amálgama aparece **branquinha** no raio X; o buraco da cárie, **escuro**.'],
    ['Na panorâmica, cabeça muito **para frente** estreita os dentes da frente; muito para trás, alarga.',
      'Como chegar perto do espelho: muito perto deforma de um jeito, longe de outro.']],
    p: [['Na porta, um **filme de raio X paralelo** ao batente com um posicionador.', 'Paralelismo: menos distorção'],
      ['Na sala, um **SLOB** (palhaço) anda junto com o tubo para o lado da língua.', 'SLOB: mesmo lado = lingual'],
      ['Na cozinha, uma panela **escura (radiolúcida)** com cárie e uma tampa **branca de metal**.', 'Radiolúcido escuro; radiopaco claro'],
      ['No quarto, você dorme com **avental de chumbo** e colar de tireoide.', 'Proteção + ALARA'],
      ['No banheiro, um **espelho panorâmico** que estreita os dentes quando você se inclina para frente.', 'Cabeça para frente: anteriores estreitos']]
  };
  F.protese = {
    c: [['Kennedy classifica os desdentados: I = falta atrás dos dois lados, II = atrás de um lado, III = espaço com dente atrás, IV = na frente cruzando o meio.',
      'Paciente sem os molares de baixo dos dois lados = Classe **I** (extremo livre bilateral).'],
    ['Angle olha o encaixe dos primeiros molares. Classe II = queixo para trás; Classe III = queixo para frente.',
      'Pessoa com o "queixo pra frente", dentes de baixo na frente dos de cima = Classe **III**.'],
    ['Com a boca relaxada sobra um espacinho de **2 a 4 mm** entre os dentes (espaço funcional livre). O plano dos dentes segue a linha de Camper.',
      'Prótese muito "alta" tira esse espaço: o paciente fica com cansaço e os dentes batem ao falar.'],
    ['O alginato precisa ser **vazado logo**: perde ou ganha água e deforma. O silicone de adição é estável.',
      'Esquecer o molde de alginato na bancada durante o almoço = modelo errado.']],
    p: [['Na porta, uma **boca sem dentes atrás dos dois lados** (Kennedy I).', 'Kennedy I: extremo livre bilateral'],
      ['Na sala, um sofá com **espaço vazio no meio** e uma almofada atrás (Kennedy III).', 'Kennedy III: intercalado'],
      ['Na cozinha, um **buldogue de queixo pra frente** (Angle III).', 'Angle III: mesial'],
      ['No quarto, você dorme com **2 a 4 mm** entre os lábios.', 'Espaço funcional livre 2–4 mm'],
      ['No banheiro, um **alginato derretendo** porque ninguém vazou o gesso.', 'Alginato: vazar logo']]
  };
  F.especiais = {
    c: [['Hipertenso com pressão **≥ 180/110**: não faz procedimento eletivo, encaminha. Diabético: atender **de manhã**, depois de comer e tomar o remédio.',
      'Paciente chega com pressão 190/115 para limpeza: remarque e encaminhe ao médico.'],
    ['Quem toma varfarina pode extrair dente simples com **INR até 3,5** e cuidados locais. Bisfosfonato na veia = risco de necrose do osso.',
      'Paciente com câncer que toma **zoledronato** na veia: evite extração; prefira tratamentos sem cirurgia.'],
    ['Antes da radioterapia de cabeça e pescoço, extraia o que for preciso (2 a 3 semanas antes). Gestante: o melhor período é o **2º trimestre**.',
      'Grávida no fim da gestação: incline a cadeira para a **esquerda** para não comprimir a veia e baixar a pressão.'],
    ['Paciente em hemodiálise: atenda **no dia seguinte** à diálise. Hemofílico: precisa repor o fator com o hematologista antes.',
      'A heparina usada na diálise ainda está agindo no mesmo dia — por isso espera o dia seguinte.']],
    p: [['Na porta, um **medidor de pressão marcando 180/110** bloqueia a entrada.', 'PA ≥ 180/110: adiar'],
      ['Na sala, um diabético toma **café da manhã** antes da consulta.', 'Diabético: manhã, após comer'],
      ['Na cozinha, um **termômetro de INR 3,5** no forno.', 'Varfarina: INR até 3,5'],
      ['No quarto, uma **grávida virada para a esquerda** na cama.', 'Gestante: 2º trimestre; cadeira à esquerda'],
      ['No banheiro, uma **máquina de diálise** com bilhete "volte amanhã".', 'Renal: dia seguinte à diálise']]
  };
})();
