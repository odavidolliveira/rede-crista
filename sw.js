// Rede Cristã — service worker leve.
// Estratégia: rede primeiro para a página e os arquivos do site, para nunca
// prender ninguém numa versão velha; o cache só entra quando está offline.
const CACHE = 'rede-crista-v34';
const ESSENCIAL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icone.svg',
  './icone-maskable.svg',
  './devocionais.js',
  './jogo-jesus.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ESSENCIAL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(
        nomes.filter((nome) => nome !== CACHE).map((nome) => caches.delete(nome))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Motor 3D do jogo (Three.js na CDN): cache primeiro, para o jogo abrir
  // offline depois da primeira vez.
  if (url.href === 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js') {
    event.respondWith(
      caches.match(req).then((guardado) => guardado || fetch(req).then((resposta) => {
        if (resposta && resposta.status === 200) {
          const copia = resposta.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copia));
        }
        return resposta;
      }))
    );
    return;
  }
  // Fontes do Google (Poppins, Lora e Noto Color Emoji): cache primeiro,
  // para a letra bonita e os emojis coloridos funcionarem offline depois
  // da primeira abertura. Respostas opacas (no-cors) tambem sao guardadas.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.match(req).then((guardado) => guardado || fetch(req).then((resposta) => {
        if (resposta && (resposta.status === 200 || resposta.type === 'opaque')) {
          const copia = resposta.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copia));
        }
        return resposta;
      }))
    );
    return;
  }
  // Supabase, Bíblia, vídeos e qualquer coisa de fora: direto na rede,
  // sem cache, para nunca mostrar dado velho.
  if (url.origin !== self.location.origin) return;

  // Rede primeiro: sempre busca a versão nova; se estiver offline,
  // entrega a última versão guardada.
  event.respondWith(
    fetch(req)
      .then((resposta) => {
        if (resposta && resposta.ok) {
          const copia = resposta.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copia));
        }
        return resposta;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then((guardado) => guardado || caches.match('./index.html')))
  );
});
