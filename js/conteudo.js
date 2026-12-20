/* Escolhe o concurso e o conteúdo ANTES do motor carregar.
   Ordem: conteúdo baixado da planilha (cache) → pacote embutido no app. */
const Conteudo = (() => {
  const K_CACHE = 'conteudo-cache';
  const K_ATUAL = 'concurso-atual';
  const SEP = ' || ';

  const ler = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { console.warn('Cache ilegível', k, e); return null; } };
  const gravar = (k, v) => { try { localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) { console.error('Não foi possível salvar', k, e); } };

  let ultimaAssinatura = (ler(K_CACHE) || {}).assinatura;
  const cache = ler(K_CACHE);
  /* Junta a planilha (cache) com o pacote: concurso que ainda não está na planilha continua aparecendo. */
  const doPacote = window.PACOTE.concursos;
  const daPlanilha = (cache && cache.concursos) || [];
  const extras = p => (p ? { saudacao: p.saudacao, sobre: p.sobre } : {});
  const lista = [
    ...daPlanilha.map(c => ({ ...extras(doPacote.find(p => p.id === c.id)), ...c })),
    ...doPacote.filter(p => !daPlanilha.some(c => c.id === p.id))
  ];
  const idAtual = (() => { try { return localStorage.getItem(K_ATUAL); } catch (e) { return null; } })();
  window.CURSO = lista.find(c => c.id === idAtual) || lista[0];

  const lista_ = l => String(l || '').split(SEP).map(s => s.trim()).filter(Boolean);
  const json = (s, padrao) => { try { return s ? JSON.parse(s) : padrao; } catch (e) { console.warn('JSON inválido na planilha:', s); return padrao; } };
  const LETRAS = 'ABCDE';

  /* Converte as abas da planilha no formato que o motor usa. */
  const converter = abas => {
    const { Concursos = [], Disciplinas = [], Temas = [], Questoes = [], Flashcards = [] } = abas;
    return Concursos.map(c => ({
      id: c.concurso, cargo: c.cargo, orgao: c.orgao, banca: c.banca, edital: c.edital,
      dataProva: c.data_prova || null,
      simulado: { minutos: Number(c.simulado_minutos) || 120, questoes: json(c.simulado_questoes, {}) },
      rotina: json(c.rotina, []),
      disciplinas: Disciplinas.filter(d => d.concurso === c.concurso).map(d => ({
        id: d.disciplina, nome: d.nome, ic: d.icone, cor: d.cor, peso: Number(d.peso) || 25,
        temas: Temas.filter(t => t.concurso === c.concurso && t.disciplina === d.disciplina).map(t => ({
          id: t.tema, t: t.titulo, ic: t.icone, prio: Number(t.prioridade) || 1,
          resumo: lista_(t.resumo), macetes: lista_(t.macetes), pegas: lista_(t.pegadinhas),
          visual: json(t.visual, null),
          flash: Flashcards.filter(f => f.concurso === c.concurso && f.tema === t.tema).map(f => [f.frente, f.verso]),
          q: Questoes.filter(q => q.concurso === c.concurso && q.disciplina === d.disciplina && q.tema === t.tema).map(q => {
            const alts = ['A', 'B', 'C', 'D', 'E'].map(k => q[k]).filter(v => v !== undefined && v !== '');
            return [Number(q.nivel) || 1, q.enunciado, alts, Math.max(0, LETRAS.indexOf(String(q.certa).trim().toUpperCase())), q.explicacao];
          })
        })).filter(t => t.q.length)
      }))
    })).filter(c => c.disciplinas.some(d => d.temas.length));
  };

  /* Forma canônica: chaves em ordem, sem campos vazios, mesma marcação ([[x]]) do pacote e da planilha. */
  const canonico = v => {
    if (Array.isArray(v)) return v.map(canonico);
    if (v && typeof v === 'object') {
      return Object.keys(v).sort()
        .filter(k => v[k] !== undefined && v[k] !== null && !(Array.isArray(v[k]) && !v[k].length))
        .reduce((o, k) => ({ ...o, [k]: canonico(v[k]) }), {});
    }
    return typeof v === 'string' ? v.replace(/==(.+?)==/g, '[[$1]]') : v;
  };
  const assinatura = obj => {
    const s = JSON.stringify(canonico(obj));
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return String(h);
  };

  /* Guarda o conteúdo novo. Devolve true se mudou algo. */
  const atualizar = concursos => {
    if (!concursos.length) return false;
    const nova = assinatura(concursos);
    if (ultimaAssinatura === nova) return false;
    ultimaAssinatura = nova;
    gravar(K_CACHE, { assinatura: nova, concursos, em: new Date().toISOString() });
    const novo = concursos.find(c => c.id === window.CURSO.id);
    return !!novo && assinatura({ ...window.CURSO, saudacao: undefined, sobre: undefined }) !== assinatura(novo);
  };

  const trocar = id => { gravar(K_ATUAL, id); location.reload(); };

  return { lista, converter, atualizar, trocar };
})();
