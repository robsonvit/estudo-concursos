/* Guarda o app no aparelho para abrir sem internet.
   Ao publicar uma nova versão, mudar VERSAO para o app se atualizar. */
const VERSAO = 'estudo-v14';
const ARQUIVOS = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'js/config.js', 'dados/pacote.js', 'js/conteudo.js', 'js/visuais.js', 'js/compacto.js', 'js/estado.js', 'js/base.js',
  'css/metodo.css', 'dados/provas-reais.js', 'js/metodo.js', 'js/metodo-telas.js',
  'css/guia.css', 'dados/editais.js', 'js/editais.js', 'dados/tutorial.js', 'js/tutorial.js',
  'js/telas.js', 'js/quiz.js', 'js/extras.js', 'js/sync.js', 'js/app.js',
  'dados/jogos-port.js', 'dados/jogos-sus.js', 'dados/jogos-odonto.js', 'dados/jogos-pcmg.js', 'js/desenhos-base.js', 'js/desenhos-port-sus.js', 'js/desenhos-odonto.js', 'js/desenhos-pcmg.js',
  'js/jogos.js', 'js/jogos-modos.js', 'js/aula.js', 'js/mapa.js', 'js/licao.js', 'js/oficina.js', 'js/palacio.js', 'dados/facil-odonto.js', 'dados/facil-pcmg.js', 'dados/facil-pcmg2.js', 'js/sono.js', 'js/autocontido.js', 'js/juntar-aula.js', 'js/desenhos-caparao1.js', 'js/desenhos-caparao2.js', 'js/comum.js',
  'dados/aula-odonto-port.js', 'dados/aula-odonto-port2.js', 'dados/aula-odonto-sus.js', 'dados/aula-odonto-od1.js', 'dados/aula-odonto-od2.js', 'dados/aula-odonto-od3.js',
  'dados/aula-pcmg-port.js', 'dados/aula-pcmg-info.js', 'dados/aula-pcmg-lop.js', 'dados/aula-pcmg-dir.js', 'dados/aula-pcmg-ml.js', 'dados/aula-pcmg-crim.js',
  'icones/icone-192.png', 'icones/icone-512.png', 'icones/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(chaves => Promise.all(chaves.filter(k => k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* Só cuida dos arquivos do próprio app e das fontes: rede primeiro (pega atualizações), cache se estiver offline.
   Todo o resto (a planilha, por exemplo) passa direto, sem cache. */
const FONTES = ['fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const doApp = url.origin === location.origin;
  if (e.request.method !== 'GET' || !(doApp || FONTES.includes(url.hostname))) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => {
        if (r.ok || r.type === 'opaque') {
          const copia = r.clone();
          caches.open(VERSAO).then(c => c.put(e.request, copia));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
