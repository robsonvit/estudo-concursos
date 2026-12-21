/* Junta as questões extras das aulas completas (dados/aula-*.js, window.AULA) a um concurso,
   antes do catálogo (CAT) ser montado. As novas entram DEPOIS das antigas, então o progresso salvo
   (que usa a posição da questão) continua valendo. Também usado para os concursos irmãos (comum.js). */
window.comAula = curso => {
  const extras = (window.AULA || {})[curso?.id];
  if (!extras) return curso;
  const comExtras = t => {
    const novas = extras[t.id]?.q || [];
    const vistas = new Set(t.q.map(q => q[1]));
    return novas.length ? { ...t, q: [...t.q, ...novas.filter(q => !vistas.has(q[1]))] } : t;
  };
  return { ...curso, disciplinas: curso.disciplinas.map(d => ({ ...d, temas: d.temas.map(comExtras) })) };
};
window.CURSO = window.comAula(window.CURSO);
