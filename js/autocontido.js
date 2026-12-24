/* Liga ao app os concursos que trazem tudo dentro da própria matéria (aula, jogos, explicação fácil e palácio)
   e os que reaproveitam temas de outro concurso.
   - Tema com `s`, `jogo` e `facil` no pacote: vira window.AULA, window.JOGOS e window.FACIL.
   - Concurso com `reuso: { de, temas }`: usa a aula, os jogos e o palácio que já existem no outro.
   Carrega depois de todos os dados e antes de juntar-aula.js. */
(() => {
  const FONTES = ['AULA', 'JOGOS', 'FACIL'];
  const somar = (fonte, curso, tema, valor) => {
    if (!valor) return;
    const tudo = window[fonte] || {};
    window[fonte] = { ...tudo, [curso]: { [tema]: valor, ...tudo[curso] } };
  };
  /* A aula de origem cita a banca de lá; aqui a banca é outra. */
  const semBanca = v => JSON.parse(JSON.stringify(v).replaceAll('O Instituto Ação', 'A banca').replaceAll('Conceição de Ipanema', 'sua cidade'));

  window.PACOTE.concursos.forEach(c => {
    c.disciplinas.flatMap(d => d.temas).filter(t => t.s).forEach(t => {
      somar('AULA', c.id, t.id, { s: t.s });
      somar('JOGOS', c.id, t.id, { cor: t.cor, dg: t.dg, ...t.jogo });
      somar('FACIL', c.id, t.id, t.facil);
    });
    (c.reuso?.temas || []).forEach(id => FONTES.forEach(f => {
      const valor = window[f]?.[c.reuso.de]?.[id];
      if (valor) somar(f, c.id, id, semBanca(valor));
      else console.error('Tema reaproveitado sem conteúdo:', f, c.reuso.de, id);
    }));
  });
})();
