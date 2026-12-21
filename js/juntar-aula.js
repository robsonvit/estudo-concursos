/* Junta as questões extras das aulas completas (dados/aula-*.js, window.AULA) ao concurso atual,
   antes do catálogo (CAT) ser montado. As novas entram DEPOIS das antigas, então o progresso salvo
   (que usa a posição da questão) continua valendo. */
(() => {
  const extras = (window.AULA || {})[window.CURSO?.id];
  if (!extras) return;
  const comExtras = t => {
    const novas = extras[t.id]?.q || [];
    const vistas = new Set(t.q.map(q => q[1]));
    return novas.length ? { ...t, q: [...t.q, ...novas.filter(q => !vistas.has(q[1]))] } : t;
  };
  window.CURSO = { ...window.CURSO, disciplinas: window.CURSO.disciplinas.map(d => ({ ...d, temas: d.temas.map(comExtras) })) };
})();
