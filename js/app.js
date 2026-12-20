/* Início do app: tema, tela inicial, modo offline (service worker), instalação e sincronização. */
const App = (() => {
  let pedidoInstalar = null;

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); pedidoInstalar = e; });
  window.addEventListener('appinstalled', () => UI.toast('App instalado ✅'));

  const instalar = async () => {
    const jaInstalado = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    if (jaInstalado) { UI.toast('O app já está instalado neste aparelho'); return; }
    if (!pedidoInstalar) {
      UI.modal('<h3>📲 Como instalar</h3><p class="mut"><b>iPhone:</b> abra este link no Safari → botão Compartilhar (quadrado com seta) → "Adicionar à Tela de Início".</p><p class="mut" style="margin-top:8px"><b>Android/PC:</b> menu do Chrome (⋮) → "Instalar app" ou "Adicionar à tela inicial".</p>');
      return;
    }
    pedidoInstalar.prompt();
    await pedidoInstalar.userChoice;
    pedidoInstalar = null;
  };

  const registrarOffline = () => {
    if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
    const havia = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (havia) location.reload(); });
    navigator.serviceWorker.register('sw.js').catch(e => console.error('Modo offline indisponível:', e));
  };

  Telas.aplicarTema();
  Nav.raizAba('hoje');
  registrarOffline();
  Sync.iniciar();

  return { instalar };
})();
