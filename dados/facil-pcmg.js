/* Linguagem simples, exemplos do dia a dia e palácio da memória — PCMG Investigador (parte 1:
   Português, Informática, Raciocínio lógico, Lei Orgânica e Direito Administrativo). Formato igual a facil-odonto.js. */
window.FACIL = window.FACIL || {};
(() => {
  const F = (window.FACIL['pcmg-investigador'] = window.FACIL['pcmg-investigador'] || {});

  /* ---------------- PORTUGUÊS ---------------- */
  F.interp = {
    c: [['A resposta está **dentro do texto**. Sua opinião não vale. A banca erra de 3 jeitos: inventa (extrapola), corta (reduz) ou inverte (contradiz).',
      'Texto: "O suspeito foi visto perto do banco". Concluir "ele roubou o banco" é **extrapolar** — o texto não disse isso.'],
    ['Texto **narrativo** conta uma história; **descritivo** pinta um retrato; **dissertativo** defende ou explica ideias.',
      'Boletim de ocorrência contando os fatos em ordem = narrativo. Descrição do suspeito (alto, tatuagem no braço) = descritivo.'],
    ['**Coesão** = as peças estão ligadas. **Coerência** = o todo faz sentido. Um texto pode ser bem "costurado" e mesmo assim não ter lógica.',
      '"O delegado chegou. **Ele** pediu o laudo": "ele" retoma o delegado (anáfora).'],
    ['Textos conversam com outros: citar, reescrever (paráfrase), imitar com humor (paródia). E a fala pode vir direta, indireta ou misturada.',
      'Direto: — Eu não estava lá! Indireto: Ele disse **que** não estava lá.']],
    p: [['Na porta, um **detetive com lupa** só procura pistas escritas no texto.', 'A resposta está no texto'],
      ['Na sala, três ladrões: um **inventa**, outro **corta**, outro **inverte** as frases.', 'Extrapolação, redução, contradição'],
      ['Na cozinha, um **boletim de ocorrência** narra os fatos em ordem enquanto frita ovos.', 'Narrativo = fatos no tempo'],
      ['No quarto, uma **colcha costurada** (coesão) que forma um desenho sem sentido.', 'Coesão ≠ coerência'],
      ['No banheiro, o espelho **repete o que você fala** com travessão.', 'Discurso direto']]
  };
  F.redof = {
    c: [['Redação oficial é a escrita do governo: **clara, curta, impessoal e padronizada**. Desde 2018, ofício, memorando e aviso têm a mesma forma: o **padrão ofício**.',
      'Um ofício da delegacia não usa gírias, nem "eu acho", nem enfeites: vai direto ao ponto.'],
    ['**Vossa Excelência** = altas autoridades; **Vossa Senhoria** = as demais. "Vossa" é falando **com** a pessoa; "Sua" é falando **dela**. O verbo vai para "ele".',
      'Ao juiz: "Vossa Excelência **sabe**" (não "sabeis"). Para contar a outro: "**Sua** Excelência, o Governador, chegou".'],
    ['Fecho: **Respeitosamente** para chefes acima; **Atenciosamente** para iguais ou abaixo. "DD" e "Ilmo." foram abolidos.',
      'Ofício do investigador ao Delegado-Geral: "Respeitosamente". Ao colega de outra delegacia: "Atenciosamente".']],
    p: [['Na porta, **três papéis (ofício, memorando, aviso)** se fundem num só.', 'Padrão ofício desde 2018'],
      ['Na sala, um **juiz de toga** é chamado de "Vossa Excelência" e responde na 3ª pessoa.', 'Vossa Excelência: altas autoridades'],
      ['Na cozinha, você fala **COM** o chef (Vossa) e depois **DELE** para o garçom (Sua).', 'Vossa = com; Sua = sobre'],
      ['No quarto, você se curva "**Respeitosamente**" para o chefe e acena "Atenciosamente" para o colega.', 'Fechos'],
      ['No banheiro, os títulos **"DD" e "Ilmo."** descem pela descarga.', 'Abolidos']]
  };
  F.sem = {
    c: [['**Sinônimo** = mesmo sentido. **Antônimo** = oposto. **Homônimo** = igual na escrita ou no som, sentido diferente. **Parônimo** = parecido, sentido diferente.',
      'O **mandado** de prisão (ordem do juiz) × o **mandato** do prefeito (período no cargo). **Ratificar** (confirmar) × **retificar** (corrigir).'],
    ['**Denotação** = sentido literal. **Conotação** = sentido figurado. **Polissemia** = uma palavra com vários sentidos parecidos.',
      '"O preso **quebrou** a janela" (literal). "O preso **quebrou** a cara" (figurado: se deu mal).'],
    ['Figuras de linguagem são "efeitos especiais" da língua: comparar, exagerar, suavizar, dar vida a coisas, repetir sons.',
      '"Ele **partiu**" (morreu) = eufemismo. "O vento **gemia**" = prosopopeia. "Pá, pá, pá" = onomatopeia.']],
    p: [['Na porta, um **mandado de prisão** briga com um **mandato** de prefeito.', 'Mandado × mandato'],
      ['Na sala, um perfume **fragrante** é preso em **flagrante**.', 'Flagrante × fragrante'],
      ['Na cozinha, um cozinheiro **ratifica** (confirma) a receita e outro **retifica** (corrige).', 'Ratificar × retificar'],
      ['No quarto, um meteoro **iminente** cai sobre um juiz **eminente**.', 'Iminente × eminente'],
      ['No banheiro, o chuveiro **geme** de frio (prosopopeia) e faz "pá, pá, pá".', 'Prosopopeia e onomatopeia']]
  };
  F.pont = {
    c: [['Nunca separe com vírgula quem faz (sujeito) e o que faz (verbo). Vírgula obrigatória: chamar alguém, explicação no meio e expressões como "isto é".',
      '"Senhor delegado**,** o laudo chegou" (vocativo). Errado: "O suspeito**,** fugiu".'],
    ['Com vírgulas = a informação vale para **todos**. Sem vírgulas = só para **alguns**.',
      '"Os policiais**,** que estavam cansados**,** saíram" = todos. "Os policiais que estavam cansados saíram" = só os cansados.'],
    ['Cada sinal tem função: ponto e vírgula separa listas longas; dois-pontos anunciam; travessão destaca. Trocar a pontuação muda o sentido.',
      '"Não, espere!" (fique) × "Não espere!" (vá embora). Uma vírgula muda a ordem.']],
    p: [['Na porta, um **suspeito algemado ao verbo**: a vírgula tenta soltar e é presa.', 'Sujeito e verbo juntos'],
      ['Na sala, você grita "**Senhor delegado,**" e uma vírgula gigante bate continência.', 'Vocativo: vírgula'],
      ['Na cozinha, uma **cerca sem vírgulas** separa só os policiais cansados.', 'Restritiva sem vírgula'],
      ['No quarto, um **ponto e vírgula** organiza uma lista enorme de compras.', 'Ponto e vírgula em listas'],
      ['No banheiro, alguém grita "**Não, espere!**" e outro "Não espere!" e sai correndo.', 'Pontuação muda o sentido']]
  };
  F.sint = {
    c: [['**Coordenação** = orações independentes, lado a lado. **Subordinação** = uma depende da outra.',
      '"Prendi o suspeito **e** fiz o boletim" (coordenadas). "Sei **que** ele mentiu" (a 2ª completa a 1ª = subordinada).'],
    ['Verbo concorda com o sujeito. **Haver** (existir) e **fazer** (tempo) ficam no singular. "Vendem-se casas" (plural); "Precisa-se de investigadores" (singular).',
      'Truque: "Vendem-se casas" = "casas **são vendidas**" (dá para virar passiva → plural). "Precisa-se **de**" tem preposição → singular.'],
    ['"É proibido entrada" × "É proibida **a** entrada": com artigo, concorda. Anexo, mesmo e obrigado concordam; menos e alerta não mudam.',
      '"Seguem **anexas** as fotos do local do crime." "Os policiais estão **alerta**."'],
    ['Regência é qual preposição o verbo pede. Crase = "a" + "a", só antes de feminino.',
      '"Assistiu **ao** depoimento" (viu). "Chegou **à** delegacia" (não "na"). "Prefiro investigar **a** ficar no escritório".']],
    p: [['Na porta, **duas orações de mãos dadas** (coordenação) e uma carregando a outra no colo (subordinação).', 'Coordenação × subordinação'],
      ['Na sala, o **fantasma HAVER** sempre sozinho: "Havia muitas provas".', 'Haver = existir → singular'],
      ['Na cozinha, uma placa "**Vendem-se casas**" e outra "**Precisa-se de** investigadores".', 'SE apassivador × indeterminação'],
      ['No quarto, fotos **anexas** grampeadas no travesseiro.', 'Anexo concorda'],
      ['No banheiro, um policial **chega À delegacia** usando chapéu de crase.', 'Chegar a; crase']]
  };

  /* ---------------- INFORMÁTICA ---------------- */
  F.so = {
    c: [['Atalhos são "botões secretos" do teclado. Win+E abre arquivos, Win+L tranca o PC, Ctrl+Shift+Esc abre o Gerenciador, Shift+Delete apaga sem lixeira.',
      'Saiu da mesa por um minuto? **Win+L** tranca o computador. Arrastar arquivo para o pendrive = **copia**; dentro do mesmo HD = **move**.'],
    ['No Linux você manda por comandos: ls lista, cd entra na pasta, cp copia, mv move, rm apaga, sudo = "como chefe". Permissões somam r=4, w=2, x=1.',
      '**chmod 755**: dono 7 (4+2+1 = tudo), grupo 5 (4+1 = ler e executar), outros 5.'],
    ['No Excel, fórmula começa com **=**. O **$** "trava" a célula ao copiar. Word em português: Ctrl+N negrito, Ctrl+B salvar. LibreOffice: Ctrl+B negrito.',
      'Pegadinha: no Word é **N**egrito (Ctrl+N); no LibreOffice é **B**old (Ctrl+B). Mala direta = um modelo de intimação para vários nomes.']],
    p: [['Na porta, uma **tecla Windows gigante + L** tranca a fechadura.', 'Win+L bloqueia'],
      ['Na sala, **Shift+Delete** joga o sofá direto no lixão, sem passar pela lixeira.', 'Shift+Delete: sem Lixeira'],
      ['Na cozinha, um **pinguim (Linux)** grita "sudo!" e manda em todo mundo.', 'sudo = administrador'],
      ['No quarto, o número **755** pintado na porta do guarda-roupa: dono tudo, resto lê.', 'chmod 755'],
      ['No banheiro, um **cifrão $** prende a célula A1 no espelho.', '$A$1 = referência absoluta']]
  };
  F.redes = {
    c: [['Cada aparelho tem um **IP** (endereço). O **DNS** é a "lista telefônica" que troca nomes por números. O **DHCP** distribui IPs sozinho.',
      'Você digita "policiacivil.mg.gov.br" e o DNS acha o número. Liga o celular no Wi-Fi e ganha um IP do DHCP.'],
    ['**Hub** grita para todos; **switch** entrega só ao destino certo; **roteador** liga redes diferentes; **repetidor** aumenta o alcance.',
      'O roteador da sua casa liga a rede de casa à internet. O repetidor leva o Wi-Fi até o quintal.'],
    ['Cada protocolo tem uma função: HTTPS = site com cadeado; SMTP **envia** e-mail; POP3 **baixa**; IMAP **sincroniza**. Cco = cópia escondida.',
      'Mandou e-mail com o chefe em **Cco**: os outros não sabem que ele recebeu.'],
    ['Aba anônima não salva histórico **no aparelho**, mas o site e o provedor ainda te veem. Cookies guardam login. Intranet = internet "da casa".',
      'Ctrl+Shift+T reabre a aba que você fechou sem querer.']],
    p: [['Na porta, um **número de casa 192.168.0.1** e um carteiro DNS lendo nomes.', 'IP e DNS'],
      ['Na sala, um **hub gritando** com todo mundo e um switch cochichando só com o certo.', 'Hub × switch'],
      ['Na cozinha, um **carteiro SMTP** sai com cartas; POP3 traz para casa; IMAP deixa na nuvem.', 'SMTP envia; POP3/IMAP recebem'],
      ['No quarto, um chefe **escondido debaixo da cama (Cco)** lendo o e-mail.', 'Cco: cópia oculta'],
      ['No banheiro, um **cadeado no chuveiro**: HTTPS porta 443.', 'HTTPS = criptografia']]
  };
  F.seg = {
    c: [['Pragas virtuais: **vírus** precisa de arquivo e de ser aberto; **worm** se espalha sozinho; **cavalo de Troia** finge ser útil; **ransomware** sequestra arquivos.',
      'E-mail "seu boleto atrasado, clique aqui" = **phishing** (isca). Arquivos da delegacia trancados pedindo bitcoin = **ransomware**.'],
    ['Backup **completo** copia tudo. **Incremental** copia só o que mudou desde o último backup. **Diferencial**, desde o último completo.',
      'Domingo: completo. Segunda a sábado incremental = cada dia salva só o novo daquele dia (rápido de fazer, demorado para restaurar).'],
    ['Criptografia **assimétrica** usa duas chaves: pública (todos têm) e privada (só você). Assinar = sua privada. Mandar segredo = pública do destinatário.',
      'Como um **cadeado aberto** que você distribui (pública): qualquer um tranca a caixa, mas só você tem a chave (privada) para abrir.'],
    ['A LGPD protege dados pessoais; dados **sensíveis** são religião, saúde, biometria, origem racial... Quem fiscaliza: **ANPD**. Software livre = 4 liberdades.',
      'A digital usada no ponto eletrônico é **dado biométrico** = sensível.']],
    p: [['Na porta, um **cavalo de madeira** cheio de soldados finge ser presente.', 'Cavalo de Troia'],
      ['Na sala, uma **minhoca (worm)** se multiplica sozinha pelo sofá.', 'Worm se espalha sozinho'],
      ['Na cozinha, um **sequestrador** acorrenta a geladeira e pede resgate.', 'Ransomware'],
      ['No quarto, você tem **dois cadeados**: um público que dá a todos, outro privado no pescoço.', 'Chave pública × privada'],
      ['No banheiro, um **pescador** joga isca pelo ralo (phishing).', 'Phishing = isca']]
  };

  /* ---------------- RACIOCÍNIO LÓGICO ---------------- */
  F.logica = {
    c: [['Proposição é frase que pode ser verdadeira ou falsa. **E** só é verdade se tudo for verdade. **OU** só é falso se tudo for falso. **Se...então** só falha no "Vera Fischer" (V → F).',
      'Promessa: "Se chover, levo guarda-chuva". Só é mentira se **choveu** e você **não levou** (V → F).'],
    ['Para negar "e", vira "ou" e nega tudo (e vice-versa). Negar "se A então B" = "**A e não B**".',
      'Negação de "Se estudo, passo" = "**Estudo e não passo**".'],
    ['Negar "Todo" = "**Algum não**". Negar "Nenhum" = "**Algum**". A tabela-verdade tem 2ⁿ linhas.',
      'Negação de "Todo policial é alto" = "**Algum policial não é alto**" (basta um baixinho).']],
    p: [['Na porta, a **Vera Fischer** (V → F) é a única que bloqueia a entrada.', 'Se-então só é F em V → F'],
      ['Na sala, um casal "**E**" só sorri se os dois estiverem felizes.', 'E: só V se ambas V'],
      ['Na cozinha, De Morgan troca o **"e" pelo "ou"** e coloca "não" em tudo.', 'Leis de De Morgan'],
      ['No quarto, você nega "Se estudo, passo": "**Estudo E não passo**".', '~(p → q) = p e ~q'],
      ['No banheiro, um **baixinho** derruba a placa "Todo policial é alto".', 'Negar "todo" = "algum não"']]
  };
  F.mat = {
    c: [['Aumento de 20% = **× 1,20**. Desconto de 20% = **× 0,80**. Aumentos seguidos se **multiplicam**, não somam.',
      'Salário sobe 10% e depois mais 10%: 1,1 × 1,1 = 1,21 → aumento total de **21%**, não 20%.'],
    ['Diretamente proporcional: crescem juntos. Inversamente: um cresce, o outro diminui.',
      'Mais investigadores no caso → **menos dias** para terminar (inversa). Mais horas de trabalho → **mais laudos** (direta).'],
    ['Contar possibilidades: multiplica as escolhas. Se a **ordem importa**, é permutação/arranjo; se não importa, **combinação**. Probabilidade = o que eu quero ÷ o total.',
      '3 camisas e 2 calças = **6** roupas. Escolher 2 policiais de 5 para uma equipe (ordem não importa) = combinação.'],
    ['**Média** = soma ÷ quantidade. **Mediana** = o do meio. **Moda** = o que mais aparece.',
      'Idades 20, 22, 22, 30, 51: média 29, mediana **22**, moda **22**. A média "puxa" pelo 51; a mediana não.']],
    p: [['Na porta, uma **etiqueta × 1,20** num presente e × 0,80 num de liquidação.', 'Aumento × 1,2; desconto × 0,8'],
      ['Na sala, dois aumentos de 10% **empilhados viram 21%**.', 'Aumentos sucessivos multiplicam'],
      ['Na cozinha, **mais cozinheiros = menos tempo** para o jantar ficar pronto.', 'Inversamente proporcional'],
      ['No quarto, **3 camisas × 2 calças** espalhadas formam 6 roupas.', 'Princípio multiplicativo'],
      ['No banheiro, 5 escovas em fila: a do **meio** é a mediana.', 'Mediana = valor do meio']]
  };

  /* ---------------- LEI ORGÂNICA PCMG ---------------- */
  F.lc129org = {
    c: [['A PCMG é **autônoma**, essencial à segurança e à justiça. É dirigida por **Delegado de carreira**, investiga crimes (menos os militares) e responde direto ao **Governador**.',
      'Um crime comum em BH é investigado pela PCMG; um crime militar, não.'],
    ['Além do LIMPE, a PCMG segue direitos humanos, uso **proporcional** da força, atendimento cortês, transparência. Na investigação: obrigatoriedade, sigilo, imparcialidade.',
      'O investigador não pode "escolher" não apurar um crime de ação pública: **indeclinabilidade** do dever de apurar.'],
    ['A cúpula tem Chefia, Chefia Adjunta, **Conselho Superior** e **Corregedoria**. Abaixo vêm Gabinete, Acadepol, Detran e as Superintendências.',
      'A **Acadepol** é onde você fará o curso de formação depois de aprovado.'],
    ['O Chefe da PCMG é Delegado do último nível, com **20 anos** de serviço, nomeado pelo Governador. O Conselho Superior tem Órgão Especial e Câmaras.',
      'Pense numa empresa: o Chefe é o presidente; o Conselho Superior é a diretoria que julga recursos.']],
    p: [['Na porta, uma **estrela da PCMG** com placa "autônoma" ligada por telefone direto ao Governador.', 'Subordinada ao Governador'],
      ['Na sala, um **Delegado de carreira** dirige o sofá como um carro.', 'Dirigida por Delegado de carreira'],
      ['Na cozinha, um chef serve **LIMPE + direitos humanos** e mede a força na balança.', 'Princípios; força proporcional'],
      ['No quarto, uma **escada com Chefia, Conselho e Corregedoria** no topo.', 'Administração superior'],
      ['No banheiro, um Chefe com **bolo de 20 velas** de serviço.', 'Chefe: 20 anos, nível final']]
  };
  F.lc129est = {
    c: [['As carreiras: Delegado, Escrivão, **Investigador**, Médico-Legista e Perito. Ingresso por concurso de provas e títulos, com psicotécnico, físicos e investigação social.',
      'Depois da prova escrita ainda vêm exames médicos, teste físico e a **investigação social** (sua vida é checada).'],
    ['O estágio probatório dura **3 anos** a partir da posse. Uma comissão avalia e o Chefe da PCMG declara a estabilidade.',
      'Como um "período de experiência" longo: 3 anos sendo observado antes de ficar estável.'],
    ['Prerrogativas: identidade válida no país todo, **porte de arma**, acesso a locais de intervenção, busca pessoal com fundada suspeita, prisão especial.',
      'Com a funcional, o investigador entra no local do crime isolado — **livre acesso**.'],
    ['Jornada de **40 h** semanais, plantão de até 12 h com 12 h de descanso. Mesmo de folga, deve agir se vir um crime. Progressão = grau; promoção = nível.',
      'Investigador de folga no mercado vê um assalto: tem o **dever de atuar** (art. 58).']],
    p: [['Na porta, **5 carreiras** fazem fila: delegado, escrivão, investigador, legista, perito.', 'Carreiras policiais civis'],
      ['Na sala, um **detetive vasculha sua vida** (investigação social) no sofá.', 'Etapas do concurso'],
      ['Na cozinha, uma **ampulheta de 3 anos** cozinha o estágio probatório.', 'Estágio: 3 anos'],
      ['No quarto, uma **arma e uma identidade** que valem no Brasil todo sobre a cama.', 'Prerrogativas: porte e identidade'],
      ['No banheiro, um **relógio de 40 h** e um plantão de 12 h seguido de 12 h de sono.', 'Jornada 40 h; plantão 12 h']]
  };
  F.disc5406 = {
    c: [['A Lei 5.406/1969 é o estatuto antigo do policial civil. O edital cobra só a **parte disciplinar**: faltas, penas e como se apura.',
      'É o "regulamento interno" que diz o que acontece se o policial errar.'],
    ['As transgressões são **leves, médias ou graves**, conforme a intenção (dolo) ou o descuido (culpa). Atenuantes e agravantes pesam.',
      'Chegar atrasado uma vez ≠ desviar uma arma apreendida: a gravidade muda a punição.'],
    ['Penas: repreensão, multa, suspensão (até 90 dias), demissão, demissão a bem do serviço público e cassação de aposentadoria. **Não** precisam seguir a ordem.',
      'Falta muito grave pode ir **direto para demissão**, sem passar por repreensão antes.'],
    ['Quem pune depende do tamanho da pena. Falta que pode levar à demissão exige **processo administrativo**, com defesa.',
      'Sindicância é como uma "investigação interna"; o PAD é o "julgamento" com direito a advogado.']],
    p: [['Na porta, um **livro velho de 1969** com o título XVII marcado.', 'Lei 5.406/69: regime disciplinar'],
      ['Na sala, três **semáforos**: leve, média, grave.', 'Transgressões leves, médias, graves'],
      ['Na cozinha, um cardápio de penas: **repreensão, multa, suspensão, demissão**.', 'Penas do art. 154'],
      ['No quarto, uma **suspensão de 90 dias** pendurada no calendário.', 'Suspensão até 90 dias'],
      ['No banheiro, um **juiz de PAD** com advogado ao lado do chuveiro.', 'Demissão exige processo']]
  };

  /* ---------------- DIREITO ADMINISTRATIVO ---------------- */
  F.admprinc = {
    c: [['**LIMPE**: Legalidade (só faz o que a lei manda), Impessoalidade (sem favor), Moralidade, Publicidade e Eficiência.',
      'O cidadão pode fazer tudo que a lei não proíbe; o **servidor** só pode o que a lei **permite**.'],
    ['Administração **direta** = os próprios entes (União, Estado...). **Indireta** = autarquias, fundações, empresas públicas, sociedades de economia mista.',
      '**Desconcentrar** = dividir dentro da mesma casa (setores). **Descentralizar** = passar para outra pessoa (ex.: criar uma autarquia).'],
    ['Poderes: **hierárquico** (mandar), **disciplinar** (punir), **regulamentar** (detalhar a lei) e **de polícia** (limitar liberdade pelo bem comum).',
      'Vigilância sanitária fechando um bar irregular = **poder de polícia**, sem precisar de juiz (autoexecutoriedade).'],
    ['Agentes públicos vão do político ao mesário. As responsabilidades administrativa, civil e penal são **independentes**.',
      'Policial absolvido no penal porque **o fato não existiu** também se livra no administrativo.']],
    p: [['Na porta, uma **vassoura LIMPE** varrendo a entrada.', 'Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência'],
      ['Na sala, um servidor só senta no sofá **com a lei autorizando**.', 'Legalidade estrita'],
      ['Na cozinha, uma mãe (direta) e filhos **autarquia e empresa pública** (indireta).', 'Direta × indireta'],
      ['No quarto, um **fiscal interdita** a cama por risco à saúde.', 'Poder de polícia'],
      ['No banheiro, **três torneiras** independentes: administrativa, civil e penal.', 'Responsabilidades independentes']]
  };
  F.atos = {
    c: [['Todo ato tem 5 elementos: **COM-FI-FOR-M-OB**. Competência, finalidade e forma são fixos; motivo e objeto podem ter escolha (mérito).',
      'Multa de trânsito: quem pode aplicar (competência), para quê (finalidade), como (forma), por quê (motivo), o quê (objeto).'],
    ['Atributos **PATI**: presume-se legal, executa sozinho, está previsto em lei e se impõe ao particular.',
      'O guincho leva o carro estacionado irregularmente sem ordem do juiz = **autoexecutoriedade**.'],
    ['**Anular** = ato ilegal, apaga desde o início (ex tunc). **Revogar** = ato legal, mas não convém mais; vale daqui pra frente (ex nunc).',
      'Concurso com fraude → **anula**. Prefeitura desiste de uma feira autorizada porque mudou de ideia → **revoga**.'],
    ['O Estado paga pelos danos que causa **sem precisar provar culpa** (responsabilidade objetiva). Depois cobra do servidor culpado.',
      'Viatura bate no seu carro: você processa **o Estado**; o Estado depois cobra do motorista se ele agiu com culpa.']],
    p: [['Na porta, um **COMFIFORMOB** (monstro de 5 cabeças) guarda a entrada.', 'Competência, Finalidade, Forma, Motivo, Objeto'],
      ['Na sala, o **PATI** (pato) se impõe e bica todo mundo sem pedir licença ao juiz.', 'Presunção, Autoexecutoriedade, Tipicidade, Imperatividade'],
      ['Na cozinha, uma **borracha apaga o passado** (anular) e uma tesoura corta só o futuro (revogar).', 'Anulação ex tunc; revogação ex nunc'],
      ['No quarto, uma **viatura bate na cama**: o Estado paga sem discussão.', 'Responsabilidade objetiva'],
      ['No banheiro, o Estado **cobra de volta** do motorista culpado (ação regressiva).', 'Regresso contra o agente']]
  };
  F.improb = {
    c: [['Desde 2021, improbidade só existe com **dolo** (intenção). Errar sem querer não é improbidade.',
      'Servidor que interpretou a lei de um jeito diferente, de boa-fé, **não** comete improbidade.'],
    ['Três tipos: **enriquecer** ilicitamente (art. 9º), **causar prejuízo** ao erário (art. 10) e **violar princípios** (art. 11).',
      'Receber propina = art. 9º. Dispensar licitação indevidamente = art. 10. Vazar segredo = art. 11.'],
    ['Penas: perder bens, devolver o dinheiro, perder a função, suspender direitos políticos, multa. É uma ação **civil**, que prescreve em **8 anos**.',
      'No art. 11 não há perda da função nem suspensão de direitos políticos: só multa e proibição de contratar.']],
    p: [['Na porta, uma **intenção (dolo) com chifres** é a única que passa.', 'Só improbidade dolosa'],
      ['Na sala, um servidor **engorda de propina** (enriquecimento).', 'Art. 9º: enriquecimento ilícito'],
      ['Na cozinha, um **cofre furado** vazando dinheiro público.', 'Art. 10: lesão ao erário'],
      ['No quarto, alguém **rasga os princípios** e espalha segredos.', 'Art. 11: violar princípios'],
      ['No banheiro, um **relógio de 8 anos** marca a prescrição.', 'Prescrição: 8 anos']]
  };
})();
