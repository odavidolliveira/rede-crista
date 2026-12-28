// Rede Cristã — service worker leve.
// O cache 'rede-crista-jogos-baixados-v1' guarda os jogos que a
// pessoa baixou de proposito (botao Baixar jogo): nao apagar na
// troca de versao, senao o download some a cada atualizacao.
// Estratégia: rede primeiro para a página e os arquivos do site, para nunca
// prender ninguém numa versão velha; o cache só entra quando está offline.
const CACHE = 'rede-crista-v137';
// Jogos (jogo-*.js) NAO entram no essencial: eles carregam
// sob demanda (ver carregarJogoSobDemanda no
// index.html) e o fetch abaixo guarda cada um no cache depois
// da primeira abertura, entao o jogo aberto uma vez continua
// funcionando offline sem pesar a instalacao/abertura do app.
const ESSENCIAL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icone-192.png',
  './icone-512.png',
  './icone-maskable-512.png',
  './icone-192.svg',
  './icone-512.svg',
  './icone-maskable-512.svg',
  './tela-entrar.svg',
  './devocionais.js',
  './capas-jogos.js?v=107',
 './playerzinho.js?v=104',
  './notificacoes-push.js?v=97',
  './biblia-365.js?v=97',
  './enem-biblico.js',
  './igreja.js?v=97',
  './cursos-desafios.js?v=97',
  './tema-icones.js?v=97',
  './selos-igreja.js?v=97'
];

self.addEventListener('install', (event) => {
  // Um arquivo essencial falhando (rede lenta no A12, icone
  // ainda gerando no deploy) nao pode derrubar o service
  // worker inteiro: cache.addAll e tudo-ou-nada e, sem SW
  // ativo, o Chrome nao libera o convite de instalar nem o
  // offline. Cada arquivo entra por si; o que faltar a rede
  // busca depois e o fetch guarda.
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(
        ESSENCIAL.map((arquivo) => cache.add(arquivo).catch(() => {}))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(
        nomes.filter((nome) => nome !== CACHE &&
          nome !== 'rede-crista-jogos-baixados-v1').map((nome) => caches.delete(nome))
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
          caches.open(CACHE)
            .then((cache) => cache.put(req, copia))
            .catch(() => {});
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
          caches.open(CACHE)
            .then((cache) => cache.put(req, copia))
            .catch(() => {});
        }
        return resposta;
      }))
    );
    return;
  }
  // Supabase, Bíblia, vídeos e qualquer coisa de fora: direto na rede,
  // sem cache, para nunca mostrar dado velho.
  if (url.origin !== self.location.origin) return;

  // Arquivo de jogo: copia guardada primeiro (abre na hora,
  // mesmo com rede lenta no A12) e atualiza em segundo plano.
  // Rede primeiro aqui fazia Desenho/Stop/Uno/Salve esperarem
  // baixar 220-600 KB de novo a cada abertura (tela branca).
  // A troca de versao apaga o cache velho no activate, entao
  // nao mistura jogo antigo com app novo.
  if (/\/jogo-[a-z]+\.js$/.test(url.pathname)) {
    // So o cache da versao atual manda. caches.match() em todos
    // os caches entregava o jogo BAIXADO antigo (cache proprio
    // que sobrevive a troca de versao) pra sempre: correcao
    // publicada nunca chegava em quem baixou o jogo (Stop
    // congelado na v1.91/v1.92, David 28/12/2026). Baixado so
    // entra offline sem copia atual, e a rede atualiza tambem
    // a copia baixada pra ela nao ficar velha.
    event.respondWith((async () => {
      const cacheAtual = await caches.open(CACHE);
      // Match EXATO (sem ignoreSearch): o loader pede
      // jogo-*.js?v=<versao do cache>; com ignoreSearch a
      // copia velha guardada sem query respondia na primeira
      // abertura depois de atualizar e o David via o HUD
      // antigo do Jesus com botoes espalhados (28/12/2026).
      const guardado = await cacheAtual.match(req);
      const daRede = fetch(req).then(async (resposta) => {
        if (resposta && resposta.ok) {
          try {
            await cacheAtual.put(req, resposta.clone());
            const baixados = await caches.open(
              'rede-crista-jogos-baixados-v1');
            if (await baixados.match(req, { ignoreSearch: true }))
              await baixados.put(req, resposta.clone());
          } catch (e) {}
        }
        return resposta;
      });
      if (guardado) {
        daRede.catch(() => {});
        return guardado;
      }
      try {
        return await daRede;
      } catch (e) {
        const baixados = await caches.open(
          'rede-crista-jogos-baixados-v1');
        const offline = await baixados.match(req,
          { ignoreSearch: true });
        if (offline) return offline;
        return new Response(
          'Sem internet e sem copia guardada.', {
            status: 504,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
      }
    })());
    return;
  }

  // Rede primeiro: sempre busca a versão nova; se estiver offline,
  // entrega a última versão guardada.
  // Rede pendurada nao trava a tela (A12, 27/12/2026):
  // 8s sem resposta cai na copia guardada ou no erro claro.
  const controle=(typeof AbortController!=='undefined')
    ?new AbortController():null;
  const relogio=controle
    ?setTimeout(()=>controle.abort(),8000):null;
  const opcoesFetch={};
  if(controle) opcoesFetch.signal=controle.signal;
  // Abrir o app sempre confere a versao nova (sem cache HTTP
  // velho misturando index antigo com arte/icone novos).
  if(req.mode==='navigate'||req.destination==='document')
    opcoesFetch.cache='no-cache';
  event.respondWith(
    fetch(req,opcoesFetch)
      .then((resposta)=>{ if(relogio) clearTimeout(relogio);
        return resposta; })
      .then((resposta) => {
        if (resposta && resposta.ok) {
          const copia = resposta.clone();
          caches.open(CACHE)
            .then((cache) => cache.put(req, copia))
            .catch(() => {});
        }
        return resposta;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then((guardado) => {
          if (guardado) return guardado;
          // So a navegacao (abrir o app) cai na tela inicial.
          // Arquivo de jogo/script que nao esta guardado nao
          // pode virar a tela do app: isso fazia o Baixar jogo
          // guardar HTML achando que era o jogo (PC, 27/12/2026).
          if (req.mode === 'navigate' || req.destination === 'document') {
            return caches.match('./index.html');
          }
          return new Response('Sem internet e sem copia guardada.', {
            status: 504,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        }))
  );
});

// Push de verdade: chega com o app fechado, enviado pela função
// "enviar-push" do Supabase (devocional 6h, versículo 12h e
// mensagem nova do chat estilo WhatsApp). Sem isto, notificação
// só aparecia quando a pessoa abria o app.
self.addEventListener('push', (event) => {
  let dados = {};
  try { dados = event.data ? event.data.json() : {}; } catch (e) {
    dados = { corpo: event.data ? event.data.text() : '' };
  }
  const titulo = dados.titulo || 'Rede Cristã';
  const opcoes = {
    body: dados.corpo || '',
    icon: './icone-192.png',
    badge: './icone-192.png',
    tag: dados.tag || 'rede-crista',
    renotify: true,
    vibrate: [120, 60, 120],
    data: { url: dados.url || './#notificacoes' }
  };
  event.waitUntil(self.registration.showNotification(titulo, opcoes));
});

// Se o navegador trocar a inscrição sozinho, reinscreve com a
// mesma chave e avisa a página para guardar a nova no Supabase.
self.addEventListener('pushsubscriptionchange', (event) => {
  event.waitUntil((async () => {
    try {
      const chave = event.oldSubscription && event.oldSubscription.options
        ? event.oldSubscription.options.applicationServerKey : null;
      if (chave) {
        await self.registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: chave
        });
      }
      const janelas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      janelas.forEach((janela) => janela.postMessage({ tipo: 'push-inscricao-trocou' }));
    } catch (e) { /* a próxima abertura do app reinscreve */ }
  })());
});

// Toque nas notificações (devocional das 6h, versículo do meio-dia,
// comunicados das datas e avisos novos como mensagem do chat): foca o app se
// já estiver aberto (e pede para abrir o destino certo) ou abre
// direto no destino da notificação.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const urlDestino = (event.notification.data && event.notification.data.url) || './#devocional';
  const destino = new URL(urlDestino, self.location.href).href;
  const tipo = urlDestino.includes('#versiculo') ? 'abrir-versiculo'
    : (urlDestino.includes('#natal')||urlDestino.includes('#comunicado')||urlDestino.includes('#sistema')) ? 'abrir-comunicado'
    : urlDestino.includes('#conversas') ? 'abrir-conversas'
    : urlDestino.includes('#notificacoes') ? 'abrir-notificacoes' : 'abrir-devocional';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((janelas) => {
      for (const janela of janelas) {
        if (janela.url.startsWith(self.location.origin)) {
          janela.postMessage({ tipo: tipo });
          return janela.focus();
        }
      }
      return self.clients.openWindow(destino);
    })
  );
});
