/* Anti-sono: dicas para acordar o cérebro, mini-desafios de 30 s e um alerta a cada 25 min de estudo. */
const Sono = (() => {
  const { fmt } = Visual;
  const ALERTA_MIN = 25;
  const DESAFIO_SEG = 30;
  const CHECAR_MS = 60 * 1000;

  /* [emoji, dica, desafio de 30 s (ou vazio)] */
  const DICAS = [
    ['🤸', 'Levante e faça **15 polichinelos**. Sangue circulando = cérebro acordado.', 'Faça polichinelos até o tempo acabar!'],
    ['🧊', 'Beba um **copo de água gelada**. Desidratação leve já dá sono e dor de cabeça.', ''],
    ['💦', 'Lave o rosto com **água fria** e volte para mais uma parte da aula.', ''],
    ['🗣️', 'Explique **em voz alta**, como se fosse para um paciente, o último tema que você leu.', 'Fale sem parar sobre o último tema!'],
    ['🧍', 'Estude **em pé** por 5 minutos. Ficar de pé tira o corpo do modo "descanso".', ''],
    ['🪟', 'Abra a janela e **respire fundo 5 vezes**: 4 s puxando, 4 s segurando, 6 s soltando.', 'Respire: 4 s puxa, 4 s segura, 6 s solta.'],
    ['💡', 'Acenda uma **luz branca e forte**. Luz amarela e fraca avisa o cérebro que é hora de dormir.', ''],
    ['🙆', 'Alongue **pescoço e ombros**: gire os ombros para trás 10 vezes e incline a cabeça para cada lado.', 'Alongue pescoço e ombros até o tempo acabar.'],
    ['🎲', 'Troque de atividade: saia da leitura e faça o **🎲 Treino misturado** ou o **⚡ Relâmpago**.', ''],
    ['✍️', 'Escreva à mão, **sem olhar**, 3 coisas que você aprendeu hoje. Escrever acorda a memória.', 'Escreva 3 coisas que aprendeu, sem olhar!'],
    ['🍎', 'Coma algo leve: **fruta, castanhas ou iogurte**. Refeição pesada antes de estudar = sono garantido.', ''],
    ['☕', 'Um café ajuda, mas **só até umas 16 h**. Depois disso ele atrapalha o sono da noite e você rende menos amanhã.', ''],
    ['😴', 'Sono forte demais? Faça uma **soneca de 15 a 20 min** (alarme ligado!). Mais que isso deixa a cabeça pesada.', ''],
    ['🚶', 'Dê uma **volta pela casa** ou suba e desça um lance de escada 3 vezes.', 'Ande pela casa até o tempo acabar!'],
    ['🎵', 'Ouça **uma música animada** (uma só!) e volte. Cantar junto vale.', ''],
    ['👀', 'Regra **20-20-20**: a cada 20 min, olhe para algo a 6 metros por 20 segundos. Olho cansado dá sono.', 'Olhe para longe e pisque devagar.'],
    ['🪑', 'Ajuste a postura: **costas retas, pés no chão, tela na altura dos olhos**. Estudar deitado = cochilo.', ''],
    ['📵', 'Celular no **modo não perturbe** e longe das redes sociais. Notificação quebra o foco e dá cansaço.', ''],
    ['🧠', 'Faça perguntas em voz alta: **"Por que isso cai na prova?"**, **"Qual a pegadinha aqui?"**. Pergunta acorda.', ''],
    ['🎯', 'Divida em metas pequenas: **"só mais 1 parte da aula"**. Meta pequena é fácil de cumprir.', ''],
    ['👐', 'Esfregue as mãos até esquentar e coloque nos olhos fechados por 10 segundos.', 'Esfregue as mãos e descanse os olhos.'],
    ['🦵', 'Faça **10 agachamentos**. Músculos grandes trabalhando mandam sangue para a cabeça.', 'Agachamentos até o tempo acabar!'],
    ['🍬', 'Masque um **chiclete de menta**. Mastigar mantém o cérebro em alerta.', ''],
    ['🌡️', 'Ambiente **um pouco frio** ajuda a ficar acordado. Quarto quente e abafado dá sono.', ''],
    ['🕐', 'Estude nos horários em que você rende mais. Se depois do almoço é sempre sono, use esse horário para **questões**, não para leitura.', ''],
    ['🖍️', 'Pegue papel e desenhe o **mapa mental** do tema de cabeça. Depois compare com o do app.', 'Desenhe o mapa mental de cabeça!'],
    ['🔁', 'Mude o lugar de estudo: da mesa para a cozinha, da cozinha para a varanda. **Lugar novo acorda.**', ''],
    ['🗓️', 'Durma **7 a 8 horas** à noite. Nenhuma técnica vence noite mal dormida; o sono é quando a memória grava o que você estudou.', '']
  ];

  let ultimoAlerta = Date.now();
  let segundosDesafio = 0;
  let relogio = null;

  const sorteio = () => DICAS[Math.floor(Math.random() * DICAS.length)];

  const corpoDica = ([ic, dica, desafio]) => `<div class="sono-ic">${ic}</div><p>${fmt(dica)}</p>
    ${desafio ? `<button class="btn ac full" onclick="Sono.desafio('${encodeURIComponent(desafio)}','${ic}')">⏱️ Desafio de ${DESAFIO_SEG} s: ${fmt(desafio)}</button>` : ''}`;

  const cartao = () => `<div class="card sono" id="sonoc"><div class="sono-tit"><b>😴 Sono batendo?</b>
      <button class="mini" onclick="Sono.outra()" aria-label="Outra dica">🔄 Outra dica</button></div><div id="sonob">${corpoDica(sorteio())}</div></div>`;

  const outra = () => {
    const b = document.getElementById('sonob');
    if (!b) return;
    b.innerHTML = corpoDica(sorteio());
    b.classList.remove('entra'); void b.offsetWidth; b.classList.add('entra');
    UI.som('pop');
  };

  const pararDesafio = () => { clearInterval(relogio); relogio = null; };

  const desafio = (txt, ic) => {
    pararDesafio();
    segundosDesafio = DESAFIO_SEG;
    UI.modal(`<div class="desafio-sono"><div class="sono-ic grande">${ic}</div><h3>${fmt(decodeURIComponent(txt))}</h3>
      <div class="anel"><span id="dsseg">${DESAFIO_SEG}</span></div><button class="btn gh full" onclick="Sono.fechar()">Parar</button></div>`);
    UI.som('alerta');
    relogio = setInterval(() => {
      segundosDesafio -= 1;
      const el = document.getElementById('dsseg');
      if (!el) { pararDesafio(); return; }
      el.textContent = segundosDesafio;
      if (segundosDesafio <= 3 && segundosDesafio > 0) UI.som('tic');
      if (segundosDesafio > 0) return;
      pararDesafio();
      UI.som('fim');
      UI.confete(30);
      Estado.ganharXP(5);
      document.querySelector('.desafio-sono').innerHTML = '<div class="sono-ic grande">⚡</div><h3>Cérebro acordado! +5 XP</h3><button class="btn ac full" onclick="Sono.fechar()">Voltar a estudar</button>';
    }, 1000);
  };

  const fechar = () => { pararDesafio(); UI.fecharModal(); };

  /* Alerta automático: depois de 25 min seguidos com o app aberto na tela. */
  const alerta = () => {
    ultimoAlerta = Date.now();
    const d = sorteio();
    UI.som('alerta');
    UI.modal(`<div class="desafio-sono"><div class="sono-ic grande">⏰</div><h3>${ALERTA_MIN} min de estudo! Hora de acordar o cérebro</h3>
      <div class="card sono" style="margin-top:12px">${corpoDica(d)}</div>
      <button class="btn gh full" style="margin-top:10px" onclick="Sono.fechar()">Estou bem, continuar</button></div>`);
  };

  setInterval(() => {
    if (document.hidden) { ultimoAlerta += CHECAR_MS; return; }
    if (Date.now() - ultimoAlerta >= ALERTA_MIN * 60 * 1000 && !document.querySelector('.modal')) alerta();
  }, CHECAR_MS);

  return { cartao, outra, desafio, fechar, DICAS };
})();
