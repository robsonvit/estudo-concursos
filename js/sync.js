/* Sincronização com a planilha: baixa conteúdo novo e junta o progresso de todos os aparelhos.
   Sem internet, tudo continua salvo no aparelho e sobe quando a conexão voltar. */
const Sync = (() => {
  const ESPERA_ENVIO_MS = 4000;
  const K_ULTIMA = 'sync-ultima';
  let estado = 'parado'; // parado | sincronizando | ok | offline | erro | desligado
  let pendente = false;
  let timer = null;
  let ocupado = false;

  // Testes no computador (localhost) não mexem no progresso real da planilha.
  const TESTE_LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
  const ligado = () => !!(window.CONFIG && CONFIG.api) && !TESTE_LOCAL;
  const ultima = () => { try { return localStorage.getItem(K_ULTIMA); } catch (e) { return null; } };
  const marcar = (novo) => {
    estado = novo;
    if (novo === 'ok') { try { localStorage.setItem(K_ULTIMA, new Date().toISOString()); } catch (e) { /* sem espaço */ } }
    const el = document.getElementById('syncinfo');
    if (el) el.innerHTML = texto();
  };

  const texto = () => {
    if (!ligado()) return '⚪ Sincronização ainda não configurada';
    const u = ultima();
    const hora = u ? new Date(u).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'nunca';
    return {
      sincronizando: '🔄 Sincronizando…',
      offline: `📴 Sem internet. Tudo salvo no aparelho. Última: ${hora}`,
      erro: `⚠️ Não conectou à planilha. Tentarei de novo. Última: ${hora}`
    }[estado] || `☁️ Sincronizado com a planilha · ${hora}`;
  };

  const baixar = async () => {
    const r = await fetch(`${CONFIG.api}?chave=${encodeURIComponent(CONFIG.chave)}`, { cache: 'no-store' });
    const j = await r.json();
    if (!j.ok) throw new Error(j.erro || 'resposta inválida');
    return j;
  };

  const subirComo = async (concurso, dados) => {
    const r = await fetch(CONFIG.api, {
      method: 'POST',
      body: JSON.stringify({ chave: CONFIG.chave, concurso, dados })
    });
    const j = await r.json();
    if (!j.ok) throw new Error(j.erro || 'falha ao salvar');
  };
  const subir = () => subirComo(CURSO.id, Estado.paraNuvem());

  /* Matérias em comum: guarda aqui o progresso dos outros concursos que veio da planilha
     e envia os que mudaram neste aparelho (já juntos com a planilha, então nada se perde). */
  const outros = async progresso => {
    Object.entries(progresso || {}).forEach(([id, r]) => Comum.mesclarNuvem(id, r));
    for (const id of Comum.sujos()) {
      await subirComo(id, Comum.paraNuvem(id));
      Comum.limpar(id);
    }
  };

  const avisarConteudoNovo = () => UI.modal(`<h3>✨ Conteúdo novo chegou!</h3><p class="mut">Tem atualização de questões ou temas na planilha.</p><button class="btn ac full" style="margin-top:12px" onclick="location.reload()">Atualizar agora</button>`);

  /* Ciclo completo: baixa, junta e envia. */
  const sincronizar = async () => {
    if (!ligado() || ocupado) return;
    if (!navigator.onLine) { marcar('offline'); return; }
    ocupado = true;
    marcar('sincronizando');
    try {
      const j = await baixar();
      const mudou = Conteudo.atualizar(Conteudo.converter(j.conteudo || {}));
      Estado.mesclar((j.progresso || {})[CURSO.id]);
      await subir();
      await outros(j.progresso);
      pendente = false;
      marcar('ok');
      if (mudou) avisarConteudoNovo();
    } catch (e) {
      console.error('Sincronização falhou:', e);
      marcar(navigator.onLine ? 'erro' : 'offline');
    } finally {
      ocupado = false;
    }
  };

  /* Chamado a cada mudança no progresso: espera um pouco e envia. */
  const agendar = () => {
    if (!ligado()) return;
    pendente = true;
    clearTimeout(timer);
    timer = setTimeout(async () => {
      if (!navigator.onLine) { marcar('offline'); return; }
      if (Comum.sujos().length) { sincronizar(); return; } // outro concurso mudou: precisa baixar e juntar antes
      try { await subir(); pendente = false; marcar('ok'); }
      catch (e) { console.error('Envio falhou:', e); marcar('erro'); }
    }, ESPERA_ENVIO_MS);
  };

  const iniciar = () => {
    Estado.aoSalvar(agendar);
    window.addEventListener('online', sincronizar);
    window.addEventListener('offline', () => marcar('offline'));
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') sincronizar();
      else if (pendente && navigator.onLine) subir().then(() => { pendente = false; marcar('ok'); }).catch(e => console.error(e));
    });
    sincronizar();
  };

  return { iniciar, sincronizar, texto, ligado };
})();
